module;

#include <filesystem>
#include <format>
#include <fstream>
#include <stdexcept>
#include <string>
#include <string_view>

export module StrixLcd.Hardware.Hwmon;

export namespace StrixLcd::Hardware {
  class Hwmon {
    private: static constexpr std::string_view Root_Path = "/sys/class/hwmon";
    private: static constexpr std::string_view Temperature_Input = "temp1_input";

    public: static std::filesystem::path Find (std::string_view driver, const std::filesystem::path& root = Root_Path) {
      return Search(driver, root, [&](std::string_view name) { return name == driver; }) / Temperature_Input;
    }

    public: static std::filesystem::path FindChip (std::string_view prefix, const std::filesystem::path& root = Root_Path) {
      return Search(prefix, root, [&](std::string_view name) { return name.starts_with(prefix); });
    }

    public: static double ReadCelsius (const std::filesystem::path& sensor) {
      return std::stod(ReadLine(sensor)) / 1000.0;
    }

    private: template <typename F> static std::filesystem::path Search (std::string_view driver, const std::filesystem::path& root, F&& matches) {
      for (const auto& entry : std::filesystem::directory_iterator(root)) {
        if (matches(ReadLine(entry.path() / "name"))) return entry.path();
      }

      throw std::runtime_error(std::format("{} sensor not found in {}", driver, root.string()));
    }

    private: static std::string ReadLine (const std::filesystem::path& path) {
      std::ifstream file(path);
      std::string line;
      std::getline(file, line);
      return line;
    }
  };
}
