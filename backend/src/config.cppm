module;

#include <algorithm>
#include <cctype>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <iterator>
#include <optional>
#include <set>
#include <stdexcept>
#include <string>
#include <string_view>
#include <system_error>
#include <vector>

#include <nlohmann/json.hpp>

#include "config.hh"
#include "global/logger.hh"
#include "schemas/parse.hh"

export module StrixLcd.Config;

import StrixLcd.Consts.Cooling;
import StrixLcd.Consts.Lighting;
import StrixLcd.Consts.Protocol;

export namespace StrixLcd {
  class Config {
    public: static inline SConfig Current {};

    private: static constexpr std::string_view Relative_Path = "strix-lcd/config.json";
    private: static constexpr size_t Color_Length = 7;
    private: static constexpr int Full_Turn = 360;
    private: static constexpr int Rotation_Step = 90;
    private: static constexpr int Json_Indent = 2;

    private: static inline std::filesystem::path file;
    private: static inline std::filesystem::file_time_type loadedAt {};

    public: static void Initialize (const std::filesystem::path& path = DefaultPath()) {
      if (const std::optional<std::string> error = Open(path)) {
        Logger::Error(ELogDomain::Config, "invalid {}: {}", file.string(), *error);
        std::exit(1);
      }
    }

    public: static std::optional<std::string> Open (const std::filesystem::path& path = DefaultPath()) {
      file = path;
      loadedAt = {};
      Current = {};
      if (!std::filesystem::exists(file)) {
        Logger::Info(ELogDomain::Config, "{} not found, using defaults", file.string());
        return std::nullopt;
      }

      try {
        Load();
        return std::nullopt;
      } catch (const std::invalid_argument& error) {
        return error.what();
      }
    }

    public: static void Save (const SConfig& config) {
      Validate(config);
      const std::filesystem::path temporary = std::filesystem::path(file).concat(".tmp");
      std::filesystem::create_directories(file.parent_path());

      std::ofstream stream(temporary);
      stream << nlohmann::json(config).dump(Json_Indent) << '\n';
      stream.close();
      if (!stream) throw std::runtime_error(std::format("cannot write {}", temporary.string()));

      std::filesystem::rename(temporary, file);
      loadedAt = std::filesystem::last_write_time(file);
      Current = config;
      Logger::Info(ELogDomain::Config, "saved {}", file.string());
    }

    public: static bool Refresh () {
      std::error_code missing;
      const auto modified = std::filesystem::last_write_time(file, missing);
      if (missing) return Reset();
      if (modified == loadedAt) return false;

      try {
        Load();
        return true;
      } catch (const std::invalid_argument& error) {
        Logger::Warn(ELogDomain::Config, "keeping previous config, invalid {}: {}", file.string(), error.what());
        return false;
      }
    }

    public: static SConfig Parse (std::string_view raw) {
      SConfig config;
      try {
        config = nlohmann::json::parse(raw).get<SConfig>();
      } catch (const nlohmann::json::exception& error) {
        throw std::invalid_argument(error.what());
      }

      Validate(config);
      return config;
    }

    private: static std::filesystem::path DefaultPath () {
      if (const char* xdg = std::getenv("XDG_CONFIG_HOME"); xdg && *xdg) return std::filesystem::path(xdg) / Relative_Path;

      const char* home = std::getenv("HOME");
      if (!home) throw std::runtime_error("HOME is not set");
      return std::filesystem::path(home) / ".config" / Relative_Path;
    }

    private: static void Load () {
      loadedAt = std::filesystem::last_write_time(file);
      Current = Parse(Read());
      Logger::Info(ELogDomain::Config, "loaded {}", file.string());
    }

    private: static bool Reset () {
      if (loadedAt == std::filesystem::file_time_type {}) return false;

      loadedAt = {};
      Current = {};
      Logger::Info(ELogDomain::Config, "{} removed, using defaults", file.string());
      return true;
    }

    private: static std::string Read () {
      std::ifstream stream(file);
      return { std::istreambuf_iterator<char>(stream), {} };
    }

    private: static void Validate (const SConfig& config) {
      Require(config.clockFace >= 0 && config.clockFace < std::ssize(Consts::Protocol::CLOCK_FACES), "clockFace must be between 0 and 3");
      Require(config.background >= 0 && config.background < Consts::Protocol::BACKGROUNDS, "background must be between 0 and 2");
      Require(config.brightness >= 0 && config.brightness <= Consts::Protocol::MAX_BRIGHTNESS, "brightness must be between 0 and 100");
      Require(config.rotation >= 0 && config.rotation < Full_Turn && config.rotation % Rotation_Step == 0, "rotation must be 0, 90, 180 or 270");
      Require(!config.sensors.empty() && config.sensors.size() <= Consts::Protocol::MAX_SENSORS, "sensors must have 1 or 2 entries");
      Require(std::ranges::all_of(config.sensors, [](const SSensorSlot& sensor) { return sensor.label.size() <= Consts::Protocol::SENSOR_NAME_SIZE; }), "sensor labels must be at most 18 bytes");
      Require(IsColor(config.style.titleColor) && IsColor(config.style.valueColor), "colors must be #rrggbb");
      Require(IsFont(config.style.titleFont) && IsFont(config.style.valueFont), "fonts must be 0 or 1");
      Require(std::ranges::all_of(config.cooling, [](const SFanChannel& fan) { return fan.channel >= 1 && fan.channel <= Consts::Cooling::MAX_CHANNELS; }), "cooling channels must be between 1 and 7");
      Require(HasUniqueChannels(config.cooling), "cooling channels must be unique");
      Require(std::ranges::all_of(config.cooling, [](const SFanChannel& fan) { return IsCurve(fan.curve); }), "curves need 2 to 8 points with rising temperatures from 0 to 110 and speeds from 0 to 100");
      Require(std::ranges::all_of(config.cooling, IsSafePump), "pump curves must stay at or above 50");
      Require(!config.lighting || (IsColor(config.lighting->color) && config.lighting->speed >= 0 && config.lighting->speed <= Consts::Lighting::MAX_SPEED), "lighting needs a #rrggbb color and a speed from 0 to 100");
    }

    private: static bool HasUniqueChannels (const std::vector<SFanChannel>& cooling) {
      std::set<int> channels;
      return std::ranges::all_of(cooling, [&](const SFanChannel& fan) { return channels.insert(fan.channel).second; });
    }

    private: static bool IsCurve (const std::vector<SCurvePoint>& curve) {
      if (curve.size() < Consts::Cooling::MIN_CURVE_POINTS || curve.size() > Consts::Cooling::MAX_CURVE_POINTS) return false;

      const bool inRange = std::ranges::all_of(curve, [](const SCurvePoint& point) {
        return point.celsius >= 0 && point.celsius <= Consts::Cooling::MAX_CELSIUS && point.percent >= 0 && point.percent <= Consts::Cooling::MAX_PERCENT;
      });
      return inRange && std::ranges::adjacent_find(curve, [](const SCurvePoint& low, const SCurvePoint& high) { return high.celsius <= low.celsius; }) == curve.end();
    }

    private: static bool IsSafePump (const SFanChannel& fan) {
      return !fan.pump || std::ranges::all_of(fan.curve, [](const SCurvePoint& point) { return point.percent >= Consts::Cooling::PUMP_MIN_PERCENT; });
    }

    private: static bool IsColor (std::string_view color) {
      return color.size() == Color_Length && color.front() == '#'
        && std::ranges::all_of(color.substr(1), [](unsigned char digit) { return std::isxdigit(digit) != 0; });
    }

    private: static bool IsFont (int font) {
      return font >= 0 && font < Consts::Protocol::FONTS;
    }

    private: static void Require (bool valid, const char* message) {
      if (!valid) throw std::invalid_argument(message);
    }
  };
}
