module;

#include <filesystem>
#include <optional>
#include <stdexcept>
#include <string>
#include <system_error>
#include <vector>

#include <nlohmann/json.hpp>

#include "appearance.hh"
#include "config.hh"
#include "schemas/appearance.hh"
#include "schemas/parse.hh"
#include "schemas/telemetry.hh"

export module StrixLcd.App.Core.Bridge;

import StrixLcd.Config;
import StrixLcd.Consts.Cooling;
import StrixLcd.Core.Sensors;
import StrixLcd.Hardware.Cpu;
import StrixLcd.Hardware.Fans;
import StrixLcd.Hardware.Hwmon;
import StrixLcd.Hardware.Nvidia;
import StrixLcd.Hardware.Polychrome;
import StrixLcd.App.Core.Appearance;
import StrixLcd.App.System.Service;
import StrixLcd.App.Ui.Window;

export namespace StrixLcd::App::Core {
  class Bridge {
    public: static void Register () {
      Ui::Window::Bind("loadConfig", LoadConfig);
      Ui::Window::Bind("saveConfig", SaveConfig);
      Ui::Window::Bind("readSensors", ReadSensors);
      Ui::Window::Bind("readFans", ReadFans);
      Ui::Window::Bind("readPerformance", ReadPerformance);
      Ui::Window::Bind("lightingController", LightingController);
      Ui::Window::Bind("serviceStatus", ServiceStatus);
      Ui::Window::Bind("setServiceRunning", SetServiceRunning);
      Ui::Window::Bind("setServiceEnabled", SetServiceEnabled);
      Ui::Window::Bind("loadAppearance", LoadAppearance);
      Ui::Window::Bind("saveAppearance", SaveAppearance);
    }

    public: static nlohmann::json LoadConfig (const nlohmann::json&) {
      const std::optional<std::string> error = Config::Open();
      return {
        { "config", Config::Current },
        { "defaults", SConfig {} },
        { "error", error ? nlohmann::json(*error) : nlohmann::json(nullptr) }
      };
    }

    public: static nlohmann::json SaveConfig (const nlohmann::json& args) {
      Config::Save(Config::Parse(args.at(0).dump()));
      return nullptr;
    }

    public: static nlohmann::json ReadSensors (const nlohmann::json& args) {
      nlohmann::json values = nlohmann::json::array();
      for (const ESource source : args.at(0).get<std::vector<ESource>>()) values.push_back(Celsius(source));
      return values;
    }

    public: static nlohmann::json ReadFans (const nlohmann::json&) {
      nlohmann::json fans = nlohmann::json::array();
      std::filesystem::path chip;
      try {
        chip = Hardware::Hwmon::FindChip(Consts::Cooling::DRIVER_PREFIX);
      } catch (const std::runtime_error&) {
        return fans;
      }

      for (const int channel : Hardware::Fans::Channels(chip)) fans.push_back({ { "channel", channel }, { "rpm", Rpm(chip, channel) } });
      return fans;
    }

    public: static nlohmann::json ReadPerformance (const nlohmann::json&) {
      return { { "gpu", GpuTelemetry() }, { "cpu", CpuTelemetry() } };
    }

    public: static nlohmann::json LightingController (const nlohmann::json&) {
      try {
        return Hardware::Polychrome::Firmware();
      } catch (const std::system_error&) {
        return nullptr;
      }
    }

    public: static nlohmann::json ServiceStatus (const nlohmann::json&) {
      return { { "active", System::Service::IsActive() }, { "enabled", System::Service::IsEnabled() } };
    }

    public: static nlohmann::json SetServiceRunning (const nlohmann::json& args) {
      System::Service::SetRunning(args.at(0).get<bool>());
      return nullptr;
    }

    public: static nlohmann::json SetServiceEnabled (const nlohmann::json& args) {
      System::Service::SetEnabled(args.at(0).get<bool>());
      return nullptr;
    }

    public: static nlohmann::json LoadAppearance (const nlohmann::json&) {
      return Appearance::Load();
    }

    public: static nlohmann::json SaveAppearance (const nlohmann::json& args) {
      Appearance::Save(args.at(0).get<SAppearance>());
      return nullptr;
    }

    private: static nlohmann::json GpuTelemetry () {
      try {
        return Hardware::Nvidia::ReadTelemetry();
      } catch (const std::runtime_error&) {
        return nullptr;
      }
    }

    private: static nlohmann::json CpuTelemetry () {
      try {
        nlohmann::json cpu = Hardware::Cpu::ReadTelemetry();
        cpu["temperature"] = Celsius(ESource::Cpu);
        return cpu;
      } catch (const std::runtime_error&) {
        return nullptr;
      }
    }

    private: static nlohmann::json Rpm (const std::filesystem::path& chip, int channel) {
      try {
        return Hardware::Fans::ReadRpm(chip, channel);
      } catch (const std::runtime_error&) {
        return nullptr;
      }
    }

    private: static nlohmann::json Celsius (ESource source) {
      try {
        return StrixLcd::Core::Sensors::ReadCelsius(source);
      } catch (const std::runtime_error&) {
        return nullptr;
      }
    }
  };
}
