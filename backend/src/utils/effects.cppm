module;

#include <array>
#include <cmath>
#include <cstddef>
#include <cstdint>
#include <vector>

#include "config.hh"
#include "hardware/polychrome.hh"

export module StrixLcd.Utils.Effects;

import StrixLcd.Consts.Lighting;
import StrixLcd.Utils.Color;

export namespace StrixLcd::Utils {
  class Effects {
    public: static std::vector<Hardware::SBlockWrite> Writes (const SLighting& lighting) {
      const Hardware::SEffectCode& code = Consts::Lighting::EFFECTS[static_cast<size_t>(lighting.effect)];
      std::vector<Hardware::SBlockWrite> writes {
        { Consts::Lighting::REG_SET_ALL, { 0x00 } },
        { Consts::Lighting::REG_ZONE, { Consts::Lighting::ZONE_ADDRESSABLE } },
        { Consts::Lighting::REG_MODE, { code.mode } }
      };

      const std::array<uint8_t, 3> rgb = Color::Parse(lighting.color);
      const uint8_t speed = Speed(code, lighting.speed);
      switch (code.payload) {
        case Hardware::EPayload::None:       break;
        case Hardware::EPayload::Color:      writes.push_back({ code.mode, { rgb[0], rgb[1], rgb[2] } }); break;
        case Hardware::EPayload::ColorSpeed: writes.push_back({ code.mode, { rgb[0], rgb[1], rgb[2], speed } }); break;
        case Hardware::EPayload::Speed:      writes.push_back({ code.mode, { speed } }); break;
      }

      return writes;
    }

    public: static uint8_t Speed (const Hardware::SEffectCode& code, int percent) {
      const double span = code.slowest - code.fastest;
      return static_cast<uint8_t>(code.slowest - std::lround(span * percent / Consts::Lighting::MAX_SPEED));
    }
  };
}
