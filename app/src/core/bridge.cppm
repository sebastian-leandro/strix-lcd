module;

#include <optional>
#include <stdexcept>
#include <string>
#include <vector>

#include <nlohmann/json.hpp>

#include "config.hh"
#include "schemas/parse.hh"

export module StrixLcd.App.Core.Bridge;

import StrixLcd.Config;
import StrixLcd.Core.Sensors;
import StrixLcd.App.System.Service;
import StrixLcd.App.Ui.Window;

export namespace StrixLcd::App::Core {
  class Bridge {
    public: static void Register () {
      Ui::Window::Bind("loadConfig", LoadConfig);
      Ui::Window::Bind("saveConfig", SaveConfig);
      Ui::Window::Bind("readSensors", ReadSensors);
      Ui::Window::Bind("serviceStatus", ServiceStatus);
      Ui::Window::Bind("setServiceRunning", SetServiceRunning);
      Ui::Window::Bind("setServiceEnabled", SetServiceEnabled);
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

    private: static nlohmann::json Celsius (ESource source) {
      try {
        return StrixLcd::Core::Sensors::ReadCelsius(source);
      } catch (const std::runtime_error&) {
        return nullptr;
      }
    }
  };
}
