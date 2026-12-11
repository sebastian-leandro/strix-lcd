#pragma once

#include <optional>
#include <string>
#include <vector>

namespace StrixLcd::Hardware {
  using TNvmlDevice = void*;
  using TNvmlInit = int (*) ();
  using TNvmlDeviceByIndex = int (*) (unsigned int, TNvmlDevice*);

  struct SNvmlUtilization {
    unsigned int gpu = 0;
    unsigned int memory = 0;
  };

  struct SNvmlMemory {
    unsigned long long total = 0;
    unsigned long long free = 0;
    unsigned long long used = 0;
  };

  struct SNvmlFanRpm {
    unsigned int version = 0;
    unsigned int fan = 0;
    unsigned int speed = 0;
  };

  struct SNvmlClockOffset {
    unsigned int version = 0;
    int type = 0;
    int pstate = 0;
    int offset = 0;
    int min = 0;
    int max = 0;
  };

  struct SGpuFan {
    unsigned int speed = 0;
    std::optional<unsigned int> rpm;
  };

  struct SGpuTelemetry {
    std::string name;
    unsigned int temperature = 0;
    unsigned int coreClock = 0;
    unsigned int memoryClock = 0;
    unsigned int maxCoreClock = 0;
    unsigned int maxMemoryClock = 0;
    double power = 0.0;
    double powerLimit = 0.0;
    double defaultPowerLimit = 0.0;
    double minPowerLimit = 0.0;
    double maxPowerLimit = 0.0;
    unsigned int utilization = 0;
    unsigned int memoryUtilization = 0;
    unsigned long long memoryUsed = 0;
    unsigned long long memoryTotal = 0;
    int pstate = 0;
    std::vector<SGpuFan> fans;
    std::optional<int> coreOffset;
    std::optional<int> memoryOffset;
    std::vector<std::string> limits;
  };
}
