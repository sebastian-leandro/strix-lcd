#include <gtest/gtest.h>

#include <filesystem>
#include <fstream>
#include <optional>
#include <stdexcept>
#include <string>
#include <vector>

#include "hardware/cpu.hh"

import StrixLcd.Hardware.Cpu;

using StrixLcd::Hardware::Cpu;
using StrixLcd::Hardware::SCpuTelemetry;

namespace {
  class FakeCpu : public testing::Test {
    protected: std::filesystem::path root = std::filesystem::path(testing::TempDir()) / "strix-lcd-cpu";
    protected: std::filesystem::path info = root / "cpuinfo";

    protected: void SetUp () override {
      std::filesystem::remove_all(root);
      std::filesystem::create_directories(root);
      std::ofstream(info) << "processor\t: 0\nmodel name\t: AMD Ryzen 5 3600 6-Core Processor\n";
      Write("cpu0/cpufreq/scaling_driver", "acpi-cpufreq");
      Write("cpu0/cpufreq/scaling_governor", "schedutil");
      Write("cpu0/cpufreq/scaling_available_governors", "conservative ondemand userspace powersave performance schedutil ");
      Write("cpu0/cpufreq/scaling_available_frequencies", "3600000 2800000 2200000 ");
      Write("cpu0/cpufreq/scaling_max_freq", "3600000");
      Write("cpufreq/boost", "1");
      Core(0, "4193038");
      Core(2, "2200000");
      Core(10, "3600000");
      std::filesystem::create_directories(root / "cpuidle");
    }

    protected: void TearDown () override {
      std::filesystem::remove_all(root);
    }

    protected: void Write (const std::string& relative, const std::string& value) {
      std::filesystem::create_directories((root / relative).parent_path());
      std::ofstream(root / relative) << value << '\n';
    }

    protected: void Core (int index, const std::string& khz) {
      Write("cpu" + std::to_string(index) + "/cpufreq/scaling_cur_freq", khz);
    }
  };
}

TEST_F(FakeCpu, ReadsPolicyAndEveryCore) {
  const SCpuTelemetry cpu = Cpu::ReadTelemetry(root, info);
  EXPECT_EQ(cpu.model, "AMD Ryzen 5 3600 6-Core Processor");
  EXPECT_EQ(cpu.driver, "acpi-cpufreq");
  EXPECT_EQ(cpu.governor, "schedutil");
  EXPECT_EQ(cpu.governors.size(), 6U);
  EXPECT_EQ(cpu.frequencies, (std::vector<int> { 2200, 2800, 3600 }));
  EXPECT_EQ(cpu.maxFrequency, 3600);
  EXPECT_EQ(cpu.boost, std::optional<bool>(true));
  EXPECT_EQ(cpu.cores, (std::vector<int> { 4193, 2200, 3600 }));
}

TEST_F(FakeCpu, BoostAndStepsAreOptional) {
  std::filesystem::remove(root / "cpufreq" / "boost");
  std::filesystem::remove(root / "cpu0" / "cpufreq" / "scaling_available_frequencies");

  const SCpuTelemetry cpu = Cpu::ReadTelemetry(root, info);
  EXPECT_FALSE(cpu.boost.has_value());
  EXPECT_TRUE(cpu.frequencies.empty());
}

TEST_F(FakeCpu, FailsWithoutCpufreq) {
  std::filesystem::remove_all(root / "cpu0" / "cpufreq");
  EXPECT_THROW(Cpu::ReadTelemetry(root, info), std::runtime_error);
}

TEST(Cpu, ReadsRealCpufreq) {
  SCpuTelemetry cpu;
  try {
    cpu = Cpu::ReadTelemetry();
  } catch (const std::runtime_error& error) {
    GTEST_SKIP() << error.what();
  }

  EXPECT_FALSE(cpu.driver.empty());
  EXPECT_FALSE(cpu.cores.empty());
  EXPECT_GT(cpu.maxFrequency, 0);
}
