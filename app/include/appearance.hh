#pragma once

#include <cstdint>

namespace StrixLcd::App {
  enum class ETheme   : uint8_t { Dark, Light };
  enum class EAccent  : uint8_t { Blue, Purple, Pink, Orange, Green, Graphite };
  enum class EDensity : uint8_t { Comfortable, Compact };

  struct SAppearance {
    ETheme theme = ETheme::Dark;
    EAccent accent = EAccent::Blue;
    EDensity density = EDensity::Comfortable;

    bool operator== (const SAppearance&) const = default;
  };
}
