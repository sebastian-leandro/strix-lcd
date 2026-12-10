module;

#include <cerrno>
#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <set>
#include <stdexcept>
#include <string_view>
#include <system_error>
#include <vector>

#include <nlohmann/json.hpp>

export module StrixLcd.Hardware.Fans;

import StrixLcd.Consts.Cooling;

export namespace StrixLcd::Hardware {
  class Fans {
    private: static constexpr std::string_view State_File = "strix-lcd/fans.json";

    private: static inline std::set<std::filesystem::path> owned;

    public: static std::vector<int> Channels (const std::filesystem::path& chip) {
      std::vector<int> channels;
      for (int channel = 1; channel <= Consts::Cooling::MAX_CHANNELS; ++channel) {
        if (std::filesystem::exists(Duty(chip, channel))) channels.push_back(channel);
      }

      return channels;
    }

    public: static int ReadRpm (const std::filesystem::path& chip, int channel) {
      return Read(chip / std::format("fan{}_input", channel));
    }

    public: static void Drive (const std::filesystem::path& chip, int channel, int percent) {
      const std::filesystem::path duty = Duty(chip, channel);
      if (!owned.contains(duty)) Take(duty);
      Write(duty, (percent * Consts::Cooling::MAX_DUTY + Consts::Cooling::MAX_PERCENT / 2) / Consts::Cooling::MAX_PERCENT);
    }

    public: static void Release (const std::filesystem::path& chip, int channel) {
      const std::filesystem::path duty = Duty(chip, channel);
      nlohmann::json state = Load();
      if (state.contains(duty.string())) {
        Restore(duty, state[duty.string()]);
        state.erase(duty.string());
        Store(state);
      }

      owned.erase(duty);
    }

    public: static void ReleaseAll () {
      const nlohmann::json state = Load();
      for (const auto& [duty, saved] : state.items()) Restore(duty, saved);
      std::filesystem::remove(StatePath());
      owned.clear();
    }

    private: static void Take (const std::filesystem::path& duty) {
      nlohmann::json state = Load();
      if (!state.contains(duty.string())) {
        state[duty.string()] = { { "mode", Read(Enable(duty)) }, { "duty", Read(duty) } };
        Store(state);
      }

      Write(Enable(duty), Consts::Cooling::MANUAL_MODE);
      owned.insert(duty);
    }

    private: static void Restore (const std::filesystem::path& duty, const nlohmann::json& saved) {
      Write(duty, saved.at("duty").get<int>());
      Write(Enable(duty), saved.at("mode").get<int>());
    }

    private: static std::filesystem::path Duty (const std::filesystem::path& chip, int channel) {
      return chip / std::format("pwm{}", channel);
    }

    private: static std::filesystem::path Enable (const std::filesystem::path& duty) {
      return std::filesystem::path(duty).concat("_enable");
    }

    private: static std::filesystem::path StatePath () {
      const char* runtime = std::getenv("XDG_RUNTIME_DIR");
      return (runtime && *runtime ? std::filesystem::path(runtime) : std::filesystem::temp_directory_path()) / State_File;
    }

    private: static nlohmann::json Load () {
      std::ifstream stream(StatePath());
      if (!stream) return nlohmann::json::object();

      nlohmann::json state = nlohmann::json::parse(stream, nullptr, false);
      return state.is_object() ? state : nlohmann::json::object();
    }

    private: static void Store (const nlohmann::json& state) {
      const std::filesystem::path path = StatePath();
      std::filesystem::create_directories(path.parent_path());
      std::ofstream stream(path);
      stream << state.dump();
      stream.close();
      if (!stream) throw std::system_error(errno, std::generic_category(), "write " + path.string());
    }

    private: static int Read (const std::filesystem::path& path) {
      std::ifstream stream(path);
      if (!stream) throw std::system_error(errno, std::generic_category(), "open " + path.string());

      int value = 0;
      if (!(stream >> value)) throw std::runtime_error(std::format("{} is not a number", path.string()));
      return value;
    }

    private: static void Write (const std::filesystem::path& path, int value) {
      std::ofstream stream(path);
      if (!stream) throw std::system_error(errno, std::generic_category(), "open " + path.string());

      stream << value;
      stream.close();
      if (!stream) throw std::system_error(errno, std::generic_category(), "write " + path.string());
    }
  };
}
