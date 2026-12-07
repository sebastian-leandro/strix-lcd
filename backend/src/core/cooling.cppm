module;

#include <algorithm>
#include <filesystem>
#include <map>
#include <optional>
#include <stdexcept>
#include <string>

#include "config.hh"
#include "global/logger.hh"

export module StrixLcd.Core.Cooling;

import StrixLcd.Consts.Cooling;
import StrixLcd.Core.Sensors;
import StrixLcd.Hardware.Fans;
import StrixLcd.Hardware.Hwmon;
import StrixLcd.Utils.Curve;

export namespace StrixLcd::Core {
  class Cooling {
    private: static inline std::map<int, int> percents;
    private: static inline std::string lastError;

    public: static void Update (const SConfig& config) {
      if (config.cooling.empty() && percents.empty()) return;

      try {
        const std::filesystem::path chip = Hardware::Hwmon::FindChip(Consts::Cooling::DRIVER_PREFIX);
        ReleaseRemoved(config, chip);
        for (const SFanChannel& fan : config.cooling) Drive(chip, fan);
      } catch (const std::runtime_error& error) {
        Warn(error.what());
      }
    }

    public: static void Release () {
      try {
        Hardware::Fans::ReleaseAll();
      } catch (const std::runtime_error& error) {
        Logger::Error(ELogDomain::Hardware, "cannot return the fans to the BIOS: {}", error.what());
      }
    }

    private: static void Drive (const std::filesystem::path& chip, const SFanChannel& fan) {
      const auto previous = percents.find(fan.channel);
      const bool first = previous == percents.end();
      const int percent = Utils::Curve::Ramp(first ? std::nullopt : std::optional(previous->second), Target(fan));

      Hardware::Fans::Drive(chip, fan.channel, percent);
      percents[fan.channel] = percent;
      if (first) Logger::Info(ELogDomain::Hardware, "fan curve active on channel {} ({})", fan.channel, fan.label);
    }

    private: static int Target (const SFanChannel& fan) {
      try {
        return Utils::Curve::Percent(fan.curve, Sensors::ReadCelsius(fan.source));
      } catch (const std::runtime_error& error) {
        Warn(error.what());
        return Consts::Cooling::FAILSAFE_PERCENT;
      }
    }

    private: static void ReleaseRemoved (const SConfig& config, const std::filesystem::path& chip) {
      std::erase_if(percents, [&](const auto& entry) {
        if (std::ranges::any_of(config.cooling, [&](const SFanChannel& fan) { return fan.channel == entry.first; })) return false;

        Hardware::Fans::Release(chip, entry.first);
        Logger::Info(ELogDomain::Hardware, "channel {} returned to the BIOS", entry.first);
        return true;
      });
    }

    private: static void Warn (const std::string& message) {
      if (lastError != message) Logger::Warn(ELogDomain::Hardware, "fan control: {}", message);
      lastError = message;
    }
  };
}
