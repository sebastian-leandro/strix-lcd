module;

#include <algorithm>
#include <charconv>
#include <filesystem>
#include <format>
#include <fstream>
#include <map>
#include <sstream>
#include <stdexcept>
#include <string>
#include <string_view>
#include <vector>

#include "hardware/cpu.hh"

export module StrixLcd.Hardware.Cpu;

export namespace StrixLcd::Hardware {
  class Cpu {
    private: static constexpr std::string_view Root_Path = "/sys/devices/system/cpu";
    private: static constexpr std::string_view Info_Path = "/proc/cpuinfo";
    private: static constexpr std::string_view Model_Key = "model name";
    private: static constexpr std::string_view Core_Prefix = "cpu";
    private: static constexpr int Khz_Per_Mhz = 1000;

    public: static SCpuTelemetry ReadTelemetry (const std::filesystem::path& root = Root_Path, const std::filesystem::path& info = Info_Path) {
      const std::filesystem::path policy = root / "cpu0" / "cpufreq";
      if (!std::filesystem::exists(policy)) throw std::runtime_error(std::format("cpufreq not available in {}", root.string()));

      SCpuTelemetry cpu;
      cpu.model = Model(info);
      cpu.driver = ReadLine(policy / "scaling_driver");
      cpu.governor = ReadLine(policy / "scaling_governor");
      cpu.governors = Words(policy / "scaling_available_governors");
      for (const std::string& khz : Words(policy / "scaling_available_frequencies")) cpu.frequencies.push_back(Megahertz(khz));
      std::ranges::sort(cpu.frequencies);
      cpu.maxFrequency = Megahertz(ReadLine(policy / "scaling_max_freq"));
      if (const std::filesystem::path boost = root / "cpufreq" / "boost"; std::filesystem::exists(boost)) cpu.boost = ReadLine(boost) == "1";
      cpu.cores = Cores(root);
      return cpu;
    }

    private: static std::vector<int> Cores (const std::filesystem::path& root) {
      std::map<int, int> cores;
      for (const auto& entry : std::filesystem::directory_iterator(root)) {
        const std::string name = entry.path().filename().string();
        if (!name.starts_with(Core_Prefix)) continue;

        int index = 0;
        const char* digits = name.data() + Core_Prefix.size();
        const auto [end, error] = std::from_chars(digits, name.data() + name.size(), index);
        if (error != std::errc {} || end != name.data() + name.size() || digits == end) continue;

        const std::filesystem::path current = entry.path() / "cpufreq" / "scaling_cur_freq";
        if (std::filesystem::exists(current)) cores.emplace(index, Megahertz(ReadLine(current)));
      }

      std::vector<int> frequencies;
      for (const auto& [index, megahertz] : cores) frequencies.push_back(megahertz);
      return frequencies;
    }

    private: static std::string Model (const std::filesystem::path& info) {
      std::ifstream file(info);
      for (std::string line; std::getline(file, line);) {
        if (!line.starts_with(Model_Key)) continue;
        const size_t value = line.find_first_not_of(' ', line.find(':') + 1);
        if (line.find(':') != std::string::npos && value != std::string::npos) return line.substr(value);
      }

      return {};
    }

    private: static int Megahertz (std::string_view khz) {
      int value = 0;
      const auto [end, error] = std::from_chars(khz.data(), khz.data() + khz.size(), value);
      if (error != std::errc {} || end == khz.data()) throw std::runtime_error(std::format("invalid frequency '{}'", khz));
      return value / Khz_Per_Mhz;
    }

    private: static std::vector<std::string> Words (const std::filesystem::path& path) {
      std::istringstream line(ReadLine(path));
      std::vector<std::string> words;
      for (std::string word; line >> word;) words.push_back(word);
      return words;
    }

    private: static std::string ReadLine (const std::filesystem::path& path) {
      std::ifstream file(path);
      std::string line;
      std::getline(file, line);
      return line;
    }
  };
}
