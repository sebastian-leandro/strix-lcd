module;

#include <cstddef>
#include <string_view>

export module StrixLcd.Consts.Cooling;

export namespace StrixLcd::Consts {
  class Cooling {
    public: static constexpr std::string_view DRIVER_PREFIX = "nct67";
    public: static constexpr int MANUAL_MODE = 1;
    public: static constexpr int MAX_DUTY = 255;
    public: static constexpr int MAX_PERCENT = 100;
    public: static constexpr int PUMP_MIN_PERCENT = 50;
    public: static constexpr int FAILSAFE_PERCENT = 100;
    public: static constexpr int RAMP_DOWN_PERCENT = 3;
    public: static constexpr int MAX_CHANNELS = 7;
    public: static constexpr int MAX_CELSIUS = 110;
    public: static constexpr size_t MIN_CURVE_POINTS = 2;
    public: static constexpr size_t MAX_CURVE_POINTS = 8;
  };
}
