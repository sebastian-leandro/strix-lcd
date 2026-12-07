module;

#include <optional>
#include <system_error>

#include "config.hh"
#include "global/logger.hh"

export module StrixLcd.Core.Lighting;

import StrixLcd.Hardware.Polychrome;
import StrixLcd.Utils.Effects;

export namespace StrixLcd::Core {
  class Lighting {
    private: static inline std::optional<SLighting> attempted;

    public: static void Update (const SConfig& config) {
      if (!config.lighting || config.lighting == attempted) return;

      attempted = config.lighting;
      try {
        Hardware::Polychrome::Apply(Utils::Effects::Writes(*config.lighting));
        Logger::Info(ELogDomain::Hardware, "lighting applied");
      } catch (const std::system_error& error) {
        Logger::Warn(ELogDomain::Hardware, "lighting unavailable: {}", error.what());
      }
    }
  };
}
