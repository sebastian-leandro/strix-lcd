#pragma once

#include <optional>
#include <string>
#include <vector>

namespace StrixLcd::Hardware {
  struct SCpuTelemetry {
    std::string model;
    std::string driver;
    std::string governor;
    std::vector<std::string> governors;
    std::vector<int> frequencies;
    int maxFrequency = 0;
    std::optional<bool> boost;
    std::vector<int> cores;
  };
}
