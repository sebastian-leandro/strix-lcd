module;

#include <array>
#include <charconv>
#include <cstddef>
#include <cstdint>
#include <string_view>

export module StrixLcd.Utils.Color;

export namespace StrixLcd::Utils {
  class Color {
    public: static std::array<uint8_t, 3> Parse (std::string_view hex) {
      std::array<uint8_t, 3> rgb {};
      for (size_t channel = 0; channel < rgb.size(); ++channel) {
        const char* digits = hex.data() + 1 + channel * 2;
        std::from_chars(digits, digits + 2, rgb[channel], 16);
      }

      return rgb;
    }
  };
}
