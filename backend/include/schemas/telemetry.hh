#pragma once

#include <optional>

#include <nlohmann/json.hpp>

#include "hardware/cpu.hh"
#include "hardware/nvidia.hh"

namespace StrixLcd::Hardware {
  template <typename T> nlohmann::json Nullable (const std::optional<T>& value) {
    return value ? nlohmann::json(*value) : nlohmann::json(nullptr);
  }

  inline void to_json (nlohmann::json& json, const SGpuFan& fan) {
    json = { { "speed", fan.speed }, { "rpm", Nullable(fan.rpm) } };
  }

  inline void to_json (nlohmann::json& json, const SGpuTelemetry& gpu) {
    json = {
      { "name", gpu.name },
      { "temperature", gpu.temperature },
      { "coreClock", gpu.coreClock },
      { "memoryClock", gpu.memoryClock },
      { "maxCoreClock", gpu.maxCoreClock },
      { "maxMemoryClock", gpu.maxMemoryClock },
      { "power", gpu.power },
      { "powerLimit", gpu.powerLimit },
      { "defaultPowerLimit", gpu.defaultPowerLimit },
      { "minPowerLimit", gpu.minPowerLimit },
      { "maxPowerLimit", gpu.maxPowerLimit },
      { "utilization", gpu.utilization },
      { "memoryUtilization", gpu.memoryUtilization },
      { "memoryUsed", gpu.memoryUsed },
      { "memoryTotal", gpu.memoryTotal },
      { "pstate", gpu.pstate },
      { "fans", gpu.fans },
      { "coreOffset", Nullable(gpu.coreOffset) },
      { "memoryOffset", Nullable(gpu.memoryOffset) },
      { "limits", gpu.limits }
    };
  }

  inline void to_json (nlohmann::json& json, const SCpuTelemetry& cpu) {
    json = {
      { "model", cpu.model },
      { "driver", cpu.driver },
      { "governor", cpu.governor },
      { "governors", cpu.governors },
      { "frequencies", cpu.frequencies },
      { "maxFrequency", cpu.maxFrequency },
      { "boost", Nullable(cpu.boost) },
      { "cores", cpu.cores }
    };
  }
}
