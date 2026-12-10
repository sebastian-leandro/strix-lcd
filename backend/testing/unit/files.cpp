#include <gtest/gtest.h>

#include <cstdlib>
#include <filesystem>
#include <fstream>
#include <iterator>
#include <string>

import StrixLcd.Utils.Files;

using StrixLcd::Utils::Files;

namespace {
  class TempHome : public testing::Test {
    protected: std::filesystem::path root = std::filesystem::path(testing::TempDir()) / "strix-lcd-files";
    protected: std::string home = std::getenv("HOME") ? std::getenv("HOME") : "";
    protected: std::string xdg = std::getenv("XDG_CONFIG_HOME") ? std::getenv("XDG_CONFIG_HOME") : "";

    protected: void SetUp () override {
      std::filesystem::remove_all(root);
    }

    protected: void TearDown () override {
      std::filesystem::remove_all(root);
      setenv("HOME", home.c_str(), 1);
      if (xdg.empty()) unsetenv("XDG_CONFIG_HOME");
      else setenv("XDG_CONFIG_HOME", xdg.c_str(), 1);
    }

    protected: std::string Read (const std::filesystem::path& file) {
      std::ifstream stream(file);
      return { std::istreambuf_iterator<char>(stream), {} };
    }
  };
}

TEST_F(TempHome, ConfigPathFollowsXdgConfigHome) {
  setenv("XDG_CONFIG_HOME", root.c_str(), 1);
  EXPECT_EQ(Files::ConfigPath("strix-lcd/appearance.json"), root / "strix-lcd/appearance.json");
}

TEST_F(TempHome, ConfigPathFallsBackToDotConfig) {
  unsetenv("XDG_CONFIG_HOME");
  setenv("HOME", root.c_str(), 1);
  EXPECT_EQ(Files::ConfigPath("strix-lcd/config.json"), root / ".config/strix-lcd/config.json");
}

TEST_F(TempHome, WriteAtomicCreatesTheFolderAndReplacesTheFile) {
  const std::filesystem::path file = root / "nested" / "file.json";
  Files::WriteAtomic(file, "first");
  Files::WriteAtomic(file, "second");

  EXPECT_EQ(Read(file), "second");
  EXPECT_FALSE(std::filesystem::exists(std::filesystem::path(file).concat(".tmp")));
}
