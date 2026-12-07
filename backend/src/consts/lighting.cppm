module;

#include <array>
#include <cstdint>
#include <string_view>

#include "hardware/polychrome.hh"

export module StrixLcd.Consts.Lighting;

export namespace StrixLcd::Consts {
  class Lighting {
    public: static constexpr std::string_view ADAPTER_PREFIX = "SMBus PIIX4 adapter port 1";
    public: static constexpr uint8_t ADDRESS = 0x6A;
    public: static constexpr uint8_t FIRMWARE_MAJOR = 0x02;
    public: static constexpr uint8_t REG_FIRMWARE = 0x00;
    public: static constexpr uint8_t REG_MODE = 0x30;
    public: static constexpr uint8_t REG_ZONE = 0x31;
    public: static constexpr uint8_t REG_SET_ALL = 0x32;
    public: static constexpr uint8_t ZONE_ADDRESSABLE = 0x05;
    public: static constexpr int MAX_SPEED = 100;
    public: static constexpr std::array<Hardware::SEffectCode, 14> EFFECTS {{
      { 0x10, Hardware::EPayload::None, 0x00, 0x00 },
      { 0x11, Hardware::EPayload::Color, 0x00, 0x00 },
      { 0x12, Hardware::EPayload::ColorSpeed, 0x0A, 0x02 },
      { 0x13, Hardware::EPayload::ColorSpeed, 0xA0, 0x05 },
      { 0x14, Hardware::EPayload::ColorSpeed, 0xA0, 0x0A },
      { 0x15, Hardware::EPayload::Speed, 0xA0, 0x05 },
      { 0x18, Hardware::EPayload::Speed, 0x06, 0x01 },
      { 0x19, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x1B, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x1C, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x1D, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x1E, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x1F, Hardware::EPayload::ColorSpeed, 0x20, 0x02 },
      { 0x20, Hardware::EPayload::Speed, 0x12, 0x01 }
    }};
  };
}
