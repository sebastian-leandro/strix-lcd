#include <gtest/gtest.h>

#include <chrono>
#include <filesystem>
#include <fstream>
#include <stdexcept>
#include <iterator>
#include <optional>
#include <string>

#include <nlohmann/json.hpp>

#include "config.hh"
#include "schemas/parse.hh"

import StrixLcd.Config;

using StrixLcd::Config;
using StrixLcd::EMode;
using StrixLcd::ESource;
using StrixLcd::SConfig;

namespace {
  class ConfigFile : public testing::Test {
    protected: std::filesystem::path root = std::filesystem::path(testing::TempDir()) / "strix-lcd-config";
    protected: std::filesystem::path file = root / "config.json";

    protected: void SetUp () override {
      std::filesystem::remove_all(root);
      std::filesystem::create_directories(root);
    }

    protected: void TearDown () override {
      std::filesystem::remove_all(root);
    }

    protected: void Save (const std::string& json, std::chrono::seconds age) {
      std::ofstream(file) << json;
      std::filesystem::last_write_time(file, std::filesystem::file_time_type::clock::now() - age);
    }

    protected: std::string Content () const {
      std::ifstream stream(file);
      return { std::istreambuf_iterator<char>(stream), {} };
    }
  };
}

TEST(Config, ParsesEveryField) {
  const auto config = Config::Parse(R"({
    "mode": "clock", "clockFace": 2, "background": 1, "brightness": 80, "rotation": 270,
    "sensors": [{ "label": "CPU", "source": "cpu" }, { "label": "GPU", "source": "gpu" }],
    "style": { "titleColor": "#ff0000", "titleFont": 0, "valueColor": "#00FF00", "valueFont": 1 }
  })");

  EXPECT_EQ(config.mode, EMode::Clock);
  EXPECT_EQ(config.clockFace, 2);
  EXPECT_EQ(config.background, 1);
  EXPECT_EQ(config.brightness, 80);
  EXPECT_EQ(config.rotation, 270);
  ASSERT_EQ(config.sensors.size(), 2U);
  EXPECT_EQ(config.sensors[1].label, "GPU");
  EXPECT_EQ(config.sensors[1].source, ESource::Gpu);
  EXPECT_EQ(config.style.titleColor, "#ff0000");
  EXPECT_EQ(config.style.valueFont, 1);
}

TEST(Config, EmptyObjectUsesDefaults) {
  const auto config = Config::Parse("{}");
  EXPECT_EQ(config.mode, EMode::Monitor);
  EXPECT_EQ(config.background, 2);
  ASSERT_EQ(config.sensors.size(), 1U);
  EXPECT_EQ(config.sensors[0].source, ESource::Cpu);
  EXPECT_TRUE(config.cooling.empty());
  EXPECT_FALSE(config.lighting.has_value());
}

TEST(Config, ParsesLighting) {
  const auto config = Config::Parse(R"({ "lighting": { "effect": "breathing", "color": "#e50007", "speed": 80 } })");
  ASSERT_TRUE(config.lighting.has_value());
  EXPECT_EQ(config.lighting->effect, StrixLcd::EEffect::Breathing);
  EXPECT_EQ(config.lighting->color, "#e50007");
  EXPECT_EQ(config.lighting->speed, 80);
  EXPECT_EQ(Config::Parse(R"({ "lighting": {} })").lighting->effect, StrixLcd::EEffect::Static);
}

TEST(Config, RejectsInvalidLighting) {
  EXPECT_THROW(Config::Parse(R"({ "lighting": { "color": "red" } })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "lighting": { "speed": 101 } })"), std::invalid_argument);
}

TEST(Config, ParsesCooling) {
  const auto config = Config::Parse(R"({ "cooling": [
    { "channel": 2, "label": "Pump", "pump": true, "source": "cpu", "curve": [[40, 60], [70, 100]] },
    { "channel": 1, "source": "gpu" }
  ] })");

  ASSERT_EQ(config.cooling.size(), 2U);
  EXPECT_EQ(config.cooling[0].channel, 2);
  EXPECT_TRUE(config.cooling[0].pump);
  ASSERT_EQ(config.cooling[0].curve.size(), 2U);
  EXPECT_EQ(config.cooling[0].curve[1].celsius, 70);
  EXPECT_EQ(config.cooling[0].curve[1].percent, 100);
  EXPECT_EQ(config.cooling[1].source, ESource::Gpu);
  EXPECT_EQ(config.cooling[1].curve.size(), 2U);
}

TEST(Config, RejectsUnsafeCooling) {
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "channel": 0 }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "channel": 8 }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "channel": 1 }, { "channel": 1 }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "curve": [[40, 50]] }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "curve": [[60, 50], [40, 80]] }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "curve": [[40, 50], [60, 120]] }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "curve": [[40, 50, 1], [60, 80]] }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "cooling": [{ "pump": true, "curve": [[40, 30], [60, 80]] }] })"), std::invalid_argument);
}

TEST(Config, RejectsMalformedJson) {
  EXPECT_THROW(Config::Parse("{ \"mode\": "), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "brightness": "high" })"), std::invalid_argument);
}

TEST(Config, RejectsOutOfRangeValues) {
  EXPECT_THROW(Config::Parse(R"({ "brightness": 101 })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "rotation": 45 })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "clockFace": 4 })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "background": 3 })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "sensors": [] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "sensors": [{}, {}, {}] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "sensors": [{ "label": "A label that is too long" }] })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "style": { "titleColor": "red" } })"), std::invalid_argument);
  EXPECT_THROW(Config::Parse(R"({ "style": { "valueFont": 2 } })"), std::invalid_argument);
}

TEST_F(ConfigFile, MissingFileUsesDefaults) {
  Config::Initialize(file);
  EXPECT_EQ(Config::Current.mode, EMode::Monitor);
  EXPECT_FALSE(Config::Refresh());
}

TEST_F(ConfigFile, LoadsFileOnInitialize) {
  Save(R"({ "brightness": 80 })", std::chrono::seconds(20));
  Config::Initialize(file);
  EXPECT_EQ(Config::Current.brightness, 80);
  EXPECT_FALSE(Config::Refresh());
}

TEST_F(ConfigFile, InvalidFileOnInitializeExits) {
  Save(R"({ "brightness": 500 })", std::chrono::seconds(20));
  EXPECT_EXIT(Config::Initialize(file), testing::ExitedWithCode(1), "brightness must be between 0 and 100");
}

TEST_F(ConfigFile, RefreshesOnlyWhenFileChanges) {
  Config::Initialize(file);
  Save(R"({ "brightness": 80 })", std::chrono::seconds(20));
  EXPECT_TRUE(Config::Refresh());
  EXPECT_EQ(Config::Current.brightness, 80);
  EXPECT_FALSE(Config::Refresh());

  Save(R"({ "brightness": 10 })", std::chrono::seconds(10));
  EXPECT_TRUE(Config::Refresh());
  EXPECT_EQ(Config::Current.brightness, 10);
}

TEST_F(ConfigFile, InvalidFileOnRefreshKeepsPreviousConfig) {
  Save(R"({ "brightness": 80 })", std::chrono::seconds(20));
  Config::Initialize(file);

  Save(R"({ "brightness": 500 })", std::chrono::seconds(10));
  EXPECT_FALSE(Config::Refresh());
  EXPECT_EQ(Config::Current.brightness, 80);
  EXPECT_FALSE(Config::Refresh());
}

TEST_F(ConfigFile, DeletedFileRestoresDefaults) {
  Save(R"({ "brightness": 80 })", std::chrono::seconds(20));
  Config::Initialize(file);

  std::filesystem::remove(file);
  EXPECT_TRUE(Config::Refresh());
  EXPECT_EQ(Config::Current.brightness, 30);
}

TEST_F(ConfigFile, InvalidFileOnOpenKeepsDefaults) {
  Save(R"({ "brightness": 500 })", std::chrono::seconds(20));
  const std::optional<std::string> error = Config::Open(file);
  ASSERT_TRUE(error.has_value());
  EXPECT_EQ(*error, "brightness must be between 0 and 100");
  EXPECT_EQ(Config::Current.brightness, 30);
}

TEST_F(ConfigFile, SavedConfigLoadsBack) {
  EXPECT_FALSE(Config::Open(file).has_value());
  SConfig config;
  config.mode = EMode::Clock;
  config.clockFace = 3;
  config.sensors.push_back({ .label = "GPU", .source = ESource::Gpu });
  config.style.valueColor = "#57c2fe";
  Config::Save(config);

  Config::Initialize(file);
  EXPECT_EQ(nlohmann::json(Config::Current), nlohmann::json(config));
  EXPECT_FALSE(Config::Refresh());
}

TEST_F(ConfigFile, SaveCreatesConfigDirectory) {
  file = root / "nested" / "config.json";
  Config::Open(file);
  Config::Save({});
  EXPECT_TRUE(std::filesystem::exists(file));
}

TEST_F(ConfigFile, SaveRejectsInvalidConfigAndKeepsFile) {
  Save(R"({ "brightness": 80 })", std::chrono::seconds(20));
  Config::Open(file);

  SConfig config;
  config.brightness = 500;
  EXPECT_THROW(Config::Save(config), std::invalid_argument);
  EXPECT_EQ(Content(), R"({ "brightness": 80 })");
  EXPECT_EQ(Config::Current.brightness, 80);
}
