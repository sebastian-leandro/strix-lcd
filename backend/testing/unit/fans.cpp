#include <gtest/gtest.h>

#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <stdexcept>
#include <string>
#include <system_error>
#include <vector>

import StrixLcd.Consts.Cooling;
import StrixLcd.Hardware.Fans;
import StrixLcd.Hardware.Hwmon;

using StrixLcd::Hardware::Fans;
using StrixLcd::Hardware::Hwmon;

namespace {
  class FakeChip : public testing::Test {
    protected: std::filesystem::path root = std::filesystem::path(testing::TempDir()) / "strix-lcd-fans";
    protected: std::filesystem::path chip = root / "hwmon3";
    protected: std::filesystem::path state = root / "runtime" / "strix-lcd" / "fans.json";

    protected: void SetUp () override {
      std::filesystem::remove_all(root);
      std::filesystem::create_directories(chip);
      ::setenv("XDG_RUNTIME_DIR", (root / "runtime").c_str(), 1);
      Set("fan1_input", 1454);
      Set("fan2_input", 2224);
      for (const char* channel : { "1", "2" }) {
        Set(std::string("pwm") + channel, 153);
        Set(std::string("pwm") + channel + "_enable", 5);
      }
    }

    protected: void TearDown () override {
      Fans::ReleaseAll();
      std::filesystem::remove_all(root);
    }

    protected: void Set (const std::string& file, int value) {
      std::ofstream(chip / file) << value << '\n';
    }

    protected: int Get (const std::string& file) const {
      int value = -1;
      std::ifstream(chip / file) >> value;
      return value;
    }
  };
}

TEST_F(FakeChip, ListsChannelsWithSpeedControl) {
  EXPECT_EQ(Fans::Channels(chip), (std::vector<int> { 1, 2 }));
}

TEST_F(FakeChip, ReadsRpm) {
  EXPECT_EQ(Fans::ReadRpm(chip, 1), 1454);
  EXPECT_EQ(Fans::ReadRpm(chip, 2), 2224);
}

TEST_F(FakeChip, DriveTakesManualControl) {
  Fans::Drive(chip, 2, 100);
  EXPECT_EQ(Get("pwm2_enable"), 1);
  EXPECT_EQ(Get("pwm2"), 255);

  Fans::Drive(chip, 2, 50);
  EXPECT_EQ(Get("pwm2"), 128);
  EXPECT_EQ(Get("pwm1_enable"), 5);
}

TEST_F(FakeChip, ReleaseRestoresBiosModeAndDuty) {
  Fans::Drive(chip, 2, 100);
  Fans::Release(chip, 2);
  EXPECT_EQ(Get("pwm2_enable"), 5);
  EXPECT_EQ(Get("pwm2"), 153);
}

TEST_F(FakeChip, ReleaseAllRestoresEveryChannelAndClearsState) {
  Fans::Drive(chip, 1, 30);
  Fans::Drive(chip, 2, 80);
  EXPECT_TRUE(std::filesystem::exists(state));

  Fans::ReleaseAll();
  EXPECT_EQ(Get("pwm1_enable"), 5);
  EXPECT_EQ(Get("pwm2_enable"), 5);
  EXPECT_FALSE(std::filesystem::exists(state));
}

TEST_F(FakeChip, KeepsModeSavedBeforeACrash) {
  Set("pwm2_enable", 1);
  Set("pwm2", 255);
  std::filesystem::create_directories(state.parent_path());
  std::ofstream(state) << R"({")" << (chip / "pwm2").string() << R"(": { "mode": 5, "duty": 153 } })";

  Fans::Drive(chip, 2, 60);
  Fans::ReleaseAll();
  EXPECT_EQ(Get("pwm2_enable"), 5);
  EXPECT_EQ(Get("pwm2"), 153);
}

TEST_F(FakeChip, MissingChannelFails) {
  EXPECT_THROW(Fans::Drive(chip, 5, 50), std::system_error);
  EXPECT_THROW(Fans::ReadRpm(chip, 5), std::system_error);
}

TEST(Fans, ReadsRealChip) {
  std::filesystem::path chip;
  try {
    chip = Hwmon::FindChip(StrixLcd::Consts::Cooling::DRIVER_PREFIX);
  } catch (const std::runtime_error& error) {
    GTEST_SKIP() << error.what();
  }

  EXPECT_GE(Fans::ReadRpm(chip, 1), 0);
}
