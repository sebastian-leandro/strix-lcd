module;

#include <cstdlib>
#include <filesystem>
#include <format>
#include <fstream>
#include <stdexcept>
#include <string_view>

export module StrixLcd.Utils.Files;

export namespace StrixLcd::Utils {
  class Files {
    public: static std::filesystem::path ConfigPath (std::string_view relative) {
      if (const char* xdg = std::getenv("XDG_CONFIG_HOME"); xdg && *xdg) return std::filesystem::path(xdg) / relative;

      const char* home = std::getenv("HOME");
      if (!home) throw std::runtime_error("HOME is not set");
      return std::filesystem::path(home) / ".config" / relative;
    }

    public: static void WriteAtomic (const std::filesystem::path& file, std::string_view text) {
      const std::filesystem::path temporary = std::filesystem::path(file).concat(".tmp");
      std::filesystem::create_directories(file.parent_path());

      std::ofstream stream(temporary);
      stream << text;
      stream.close();
      if (!stream) throw std::runtime_error(std::format("cannot write {}", temporary.string()));

      std::filesystem::rename(temporary, file);
    }
  };
}
