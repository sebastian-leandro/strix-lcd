#pragma once

#include <cstdint>
#include <vector>

namespace StrixLcd::Hardware {
  enum class EPayload : uint8_t { None, Color, ColorSpeed, Speed };

  struct SEffectCode {
    uint8_t mode = 0;
    EPayload payload = EPayload::None;
    uint8_t slowest = 0;
    uint8_t fastest = 0;
  };

  struct SBlockWrite {
    uint8_t reg = 0;
    std::vector<uint8_t> data;

    bool operator== (const SBlockWrite&) const = default;
  };
}
