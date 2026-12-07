#include <gtest/gtest.h>

#include <cstdint>
#include <string>
#include <system_error>
#include <vector>

#include "config.hh"
#include "hardware/polychrome.hh"

import StrixLcd.Consts.Lighting;
import StrixLcd.Hardware.Polychrome;
import StrixLcd.Utils.Effects;

using StrixLcd::EEffect;
using StrixLcd::SLighting;
using StrixLcd::Hardware::Polychrome;
using StrixLcd::Hardware::SBlockWrite;
using StrixLcd::Utils::Effects;

namespace {
  std::vector<SBlockWrite> Select (uint8_t mode) {
    return { { 0x32, { 0x00 } }, { 0x31, { 0x05 } }, { 0x30, { mode } } };
  }

  std::vector<SBlockWrite> With (std::vector<SBlockWrite> writes, const SBlockWrite& payload) {
    writes.push_back(payload);
    return writes;
  }

  const StrixLcd::Hardware::SEffectCode& Code (EEffect effect) {
    return StrixLcd::Consts::Lighting::EFFECTS[static_cast<size_t>(effect)];
  }
}

TEST(Effects, StaticMatchesTheSequenceTestedOnTheBoard) {
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Static, .color = "#ff0000", .speed = 50 }), With(Select(0x11), { 0x11, { 0xFF, 0x00, 0x00 } }));
}

TEST(Effects, ColorEffectsSendColorAndSpeed) {
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Breathing, .color = "#E50007", .speed = 100 }), With(Select(0x12), { 0x12, { 0xE5, 0x00, 0x07, 0x02 } }));
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Water, .color = "#00ff00", .speed = 0 }), With(Select(0x1F), { 0x1F, { 0x00, 0xFF, 0x00, 0x20 } }));
}

TEST(Effects, SpeedOnlyEffectsSendOneByte) {
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Rainbow, .color = "#ffffff", .speed = 0 }), With(Select(0x20), { 0x20, { 0x12 } }));
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Wave, .color = "#ffffff", .speed = 100 }), With(Select(0x18), { 0x18, { 0x01 } }));
}

TEST(Effects, OffOnlySelectsTheMode) {
  EXPECT_EQ(Effects::Writes({ .effect = EEffect::Off }), Select(0x10));
}

TEST(Effects, SpeedMapsFromSlowestToFastest) {
  EXPECT_EQ(Effects::Speed(Code(EEffect::Strobe), 0), 0xA0);
  EXPECT_EQ(Effects::Speed(Code(EEffect::Strobe), 100), 0x05);
  EXPECT_EQ(Effects::Speed(Code(EEffect::Rainbow), 50), 0x09);
}

TEST(Polychrome, ReadsRealFirmwareVersion) {
  std::string version;
  try {
    version = Polychrome::Firmware();
  } catch (const std::system_error& error) {
    GTEST_SKIP() << error.what();
  }

  EXPECT_TRUE(version.starts_with("2."));
}
