module;

#include <dlfcn.h>

#include <array>
#include <format>
#include <stdexcept>
#include <string>
#include <string_view>
#include <unordered_map>
#include <utility>

#include "hardware/nvidia.hh"

export module StrixLcd.Hardware.Nvidia;

export namespace StrixLcd::Hardware {
  class Nvidia {
    private: static constexpr std::string_view Library = "libnvidia-ml.so.1";
    private: static constexpr int Success = 0;
    private: static constexpr int Gpu_Sensor = 0;
    private: static constexpr unsigned int First_Gpu = 0;
    private: static constexpr int Graphics_Clock = 0;
    private: static constexpr int Memory_Clock = 2;
    private: static constexpr int Top_Pstate = 0;
    private: static constexpr unsigned int Name_Size = 96;
    private: static constexpr unsigned int Struct_Version_Shift = 24;
    private: static constexpr double Milliwatts_Per_Watt = 1000.0;
    private: static constexpr unsigned long long Bytes_Per_Mebibyte = 1024ULL * 1024ULL;
    private: static constexpr std::array<std::pair<unsigned long long, std::string_view>, 5> Limit_Reasons {{
      { 0x1, "idle" },
      { 0x2, "applications" },
      { 0x4, "power" },
      { 0x20 | 0x40, "thermal" },
      { 0x8 | 0x80, "hardware" }
    }};

    private: static inline void* library = nullptr;
    private: static inline TNvmlDevice device = nullptr;
    private: static inline std::unordered_map<std::string_view, void*> symbols;

    public: static double ReadCelsius () {
      Open();
      unsigned int celsius = 0;
      Check(Call("nvmlDeviceGetTemperature", Gpu_Sensor, &celsius), "nvmlDeviceGetTemperature");
      return celsius;
    }

    public: static SGpuTelemetry ReadTelemetry () {
      Open();
      SGpuTelemetry gpu;

      std::array<char, Name_Size> name {};
      Check(Call("nvmlDeviceGetName", name.data(), Name_Size), "nvmlDeviceGetName");
      gpu.name = name.data();

      gpu.temperature = static_cast<unsigned int>(ReadCelsius());
      gpu.coreClock = Clock("nvmlDeviceGetClockInfo", Graphics_Clock);
      gpu.memoryClock = Clock("nvmlDeviceGetClockInfo", Memory_Clock);
      gpu.maxCoreClock = Clock("nvmlDeviceGetMaxClockInfo", Graphics_Clock);
      gpu.maxMemoryClock = Clock("nvmlDeviceGetMaxClockInfo", Memory_Clock);
      gpu.power = Watts("nvmlDeviceGetPowerUsage");
      gpu.powerLimit = Watts("nvmlDeviceGetEnforcedPowerLimit");
      gpu.defaultPowerLimit = Watts("nvmlDeviceGetPowerManagementDefaultLimit");

      unsigned int minimum = 0;
      unsigned int maximum = 0;
      Check(Call("nvmlDeviceGetPowerManagementLimitConstraints", &minimum, &maximum), "nvmlDeviceGetPowerManagementLimitConstraints");
      gpu.minPowerLimit = minimum / Milliwatts_Per_Watt;
      gpu.maxPowerLimit = maximum / Milliwatts_Per_Watt;

      SNvmlUtilization utilization;
      Check(Call("nvmlDeviceGetUtilizationRates", &utilization), "nvmlDeviceGetUtilizationRates");
      gpu.utilization = utilization.gpu;
      gpu.memoryUtilization = utilization.memory;

      SNvmlMemory memory;
      Check(Call("nvmlDeviceGetMemoryInfo", &memory), "nvmlDeviceGetMemoryInfo");
      gpu.memoryUsed = memory.used / Bytes_Per_Mebibyte;
      gpu.memoryTotal = memory.total / Bytes_Per_Mebibyte;

      Check(Call("nvmlDeviceGetPerformanceState", &gpu.pstate), "nvmlDeviceGetPerformanceState");
      gpu.fans = Fans();
      gpu.coreOffset = Offset(Graphics_Clock);
      gpu.memoryOffset = Offset(Memory_Clock);

      unsigned long long reasons = 0;
      Check(Call("nvmlDeviceGetCurrentClocksEventReasons", &reasons), "nvmlDeviceGetCurrentClocksEventReasons");
      for (const auto& [mask, reason] : Limit_Reasons) {
        if ((reasons & mask) != 0) gpu.limits.emplace_back(reason);
      }

      return gpu;
    }

    private: static std::vector<SGpuFan> Fans () {
      unsigned int count = 0;
      if (Call("nvmlDeviceGetNumFans", &count) != Success) return {};

      std::vector<SGpuFan> fans(count);
      for (unsigned int fan = 0; fan < count; ++fan) {
        Check(Call("nvmlDeviceGetFanSpeed_v2", fan, &fans[fan].speed), "nvmlDeviceGetFanSpeed_v2");
        SNvmlFanRpm rpm { .version = Version<SNvmlFanRpm>(), .fan = fan };
        if (Call("nvmlDeviceGetFanSpeedRPM", &rpm) == Success) fans[fan].rpm = rpm.speed;
      }

      return fans;
    }

    private: static std::optional<int> Offset (int clock) {
      SNvmlClockOffset offset { .version = Version<SNvmlClockOffset>(), .type = clock, .pstate = Top_Pstate };
      if (Call("nvmlDeviceGetClockOffsets", &offset) != Success) return std::nullopt;
      return offset.offset;
    }

    private: static unsigned int Clock (const char* symbol, int clock) {
      unsigned int megahertz = 0;
      Check(Call(symbol, clock, &megahertz), symbol);
      return megahertz;
    }

    private: static double Watts (const char* symbol) {
      unsigned int milliwatts = 0;
      Check(Call(symbol, &milliwatts), symbol);
      return milliwatts / Milliwatts_Per_Watt;
    }

    private: template <typename T> static constexpr unsigned int Version () {
      return static_cast<unsigned int>(sizeof(T)) | (1U << Struct_Version_Shift);
    }

    private: static void Open () {
      if (device) return;

      library = ::dlopen(Library.data(), RTLD_LAZY | RTLD_LOCAL);
      if (!library) throw std::runtime_error(std::format("{} not available", Library));

      Check(reinterpret_cast<TNvmlInit>(Symbol("nvmlInit_v2"))(), "nvmlInit_v2");
      Check(reinterpret_cast<TNvmlDeviceByIndex>(Symbol("nvmlDeviceGetHandleByIndex_v2"))(First_Gpu, &device), "nvmlDeviceGetHandleByIndex_v2");
    }

    private: template <typename ... Args> static int Call (const char* symbol, Args ... args) {
      using TFunction = int (*) (TNvmlDevice, Args ...);
      return reinterpret_cast<TFunction>(Symbol(symbol))(device, args ...);
    }

    private: static void* Symbol (const char* symbol) {
      if (const auto found = symbols.find(symbol); found != symbols.end()) return found->second;

      void* address = ::dlsym(library, symbol);
      if (!address) throw std::runtime_error(std::format("{} missing in {}", symbol, Library));
      return symbols.emplace(symbol, address).first->second;
    }

    private: static void Check (int status, std::string_view call) {
      if (status != Success) throw std::runtime_error(std::format("{} failed with NVML error {}", call, status));
    }
  };
}
