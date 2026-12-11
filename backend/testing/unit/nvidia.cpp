#include <gtest/gtest.h>

#include <stdexcept>

#include "hardware/nvidia.hh"

import StrixLcd.Hardware.Nvidia;

using StrixLcd::Hardware::Nvidia;
using StrixLcd::Hardware::SGpuFan;
using StrixLcd::Hardware::SGpuTelemetry;

TEST(Nvidia, ReadsRealTelemetry) {
  SGpuTelemetry gpu;
  try {
    gpu = Nvidia::ReadTelemetry();
  } catch (const std::runtime_error& error) {
    GTEST_SKIP() << error.what();
  }

  EXPECT_FALSE(gpu.name.empty());
  EXPECT_GT(gpu.temperature, 0U);
  EXPECT_GT(gpu.maxCoreClock, 0U);
  EXPECT_GE(gpu.powerLimit, gpu.minPowerLimit);
  EXPECT_LE(gpu.powerLimit, gpu.maxPowerLimit);
  EXPECT_GT(gpu.defaultPowerLimit, 0.0);
  EXPECT_LE(gpu.memoryUsed, gpu.memoryTotal);
  EXPECT_LE(gpu.utilization, 100U);
  for (const SGpuFan& fan : gpu.fans) EXPECT_LE(fan.speed, 100U);
}
