#include <gtest/gtest.h>

#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <stdexcept>

#include <nlohmann/json.hpp>

import StrixLcd.App.Core.Bridge;

using StrixLcd::App::Core::Bridge;

namespace {
  class BridgeConfig : public testing::Test {
    protected: std::filesystem::path root = std::filesystem::path(testing::TempDir()) / "strix-lcd-bridge";
    protected: std::filesystem::path file = root / "strix-lcd" / "config.json";

    protected: void SetUp () override {
      std::filesystem::remove_all(root);
      setenv("XDG_CONFIG_HOME", root.c_str(), 1);
    }

    protected: void TearDown () override {
      std::filesystem::remove_all(root);
    }
  };
}

TEST_F(BridgeConfig, MissingFileLoadsDefaults) {
  const nlohmann::json loaded = Bridge::LoadConfig(nlohmann::json::array());
  EXPECT_EQ(loaded["config"], loaded["defaults"]);
  EXPECT_TRUE(loaded["error"].is_null());
}

TEST_F(BridgeConfig, SavedConfigLoadsBack) {
  nlohmann::json config = Bridge::LoadConfig(nlohmann::json::array())["defaults"];
  config["brightness"] = 70;
  config["sensors"].push_back({ { "label", "GPU" }, { "source", "gpu" } });
  Bridge::SaveConfig(nlohmann::json::array({ config }));

  EXPECT_TRUE(std::filesystem::exists(file));
  EXPECT_EQ(Bridge::LoadConfig(nlohmann::json::array())["config"], config);
}

TEST_F(BridgeConfig, InvalidConfigIsRejected) {
  nlohmann::json config = Bridge::LoadConfig(nlohmann::json::array())["defaults"];
  config["rotation"] = 45;
  EXPECT_THROW(Bridge::SaveConfig(nlohmann::json::array({ config })), std::invalid_argument);
  EXPECT_FALSE(std::filesystem::exists(file));
}

TEST_F(BridgeConfig, InvalidFileLoadsDefaultsWithError) {
  std::filesystem::create_directories(file.parent_path());
  std::ofstream(file) << R"({ "mode": )";

  const nlohmann::json loaded = Bridge::LoadConfig(nlohmann::json::array());
  EXPECT_EQ(loaded["config"], loaded["defaults"]);
  EXPECT_TRUE(loaded["error"].is_string());
}

TEST_F(BridgeConfig, MissingAppearanceLoadsDefaults) {
  EXPECT_EQ(Bridge::LoadAppearance({}), nlohmann::json({ { "theme", "dark" }, { "accent", "blue" }, { "density", "comfortable" } }));
}

TEST_F(BridgeConfig, SavedAppearanceLoadsBackInItsOwnFile) {
  const nlohmann::json appearance = { { "theme", "light" }, { "accent", "orange" }, { "density", "compact" } };
  Bridge::SaveAppearance(nlohmann::json::array({ appearance }));

  EXPECT_EQ(Bridge::LoadAppearance({}), appearance);
  EXPECT_TRUE(std::filesystem::exists(root / "strix-lcd" / "appearance.json"));
  EXPECT_FALSE(std::filesystem::exists(file));
}

TEST_F(BridgeConfig, InvalidAppearanceFileLoadsDefaults) {
  std::filesystem::create_directories(file.parent_path());
  std::ofstream(root / "strix-lcd" / "appearance.json") << R"({ "theme": )";
  EXPECT_EQ(Bridge::LoadAppearance({})["theme"], "dark");
}

TEST(Bridge, ReadsOneValuePerSource) {
  const nlohmann::json values = Bridge::ReadSensors(nlohmann::json::array({ { "cpu", "nvme", "gpu" } }));
  ASSERT_EQ(values.size(), 3U);
  for (const nlohmann::json& value : values) EXPECT_TRUE(value.is_number() || value.is_null());
}

TEST(Bridge, ReadsEveryFanChannel) {
  const nlohmann::json fans = Bridge::ReadFans({});
  ASSERT_TRUE(fans.is_array());
  for (const nlohmann::json& fan : fans) {
    EXPECT_GE(fan.at("channel").get<int>(), 1);
    EXPECT_TRUE(fan.at("rpm").is_number() || fan.at("rpm").is_null());
  }
}

TEST(Bridge, ReadsPerformanceTelemetry) {
  const nlohmann::json performance = Bridge::ReadPerformance({});
  ASSERT_TRUE(performance.contains("gpu") && performance.contains("cpu"));
  if (performance["gpu"].is_object()) {
    EXPECT_TRUE(performance["gpu"].at("name").is_string());
    EXPECT_TRUE(performance["gpu"].at("fans").is_array());
  }
  if (performance["cpu"].is_object()) {
    EXPECT_FALSE(performance["cpu"].at("cores").empty());
    EXPECT_TRUE(performance["cpu"].at("temperature").is_number() || performance["cpu"].at("temperature").is_null());
  }
}

TEST(Bridge, ReportsTheLightingController) {
  const nlohmann::json firmware = Bridge::LightingController({});
  EXPECT_TRUE(firmware.is_string() || firmware.is_null());
}
