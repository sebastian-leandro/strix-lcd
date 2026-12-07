module;

#include <fcntl.h>
#include <linux/i2c-dev.h>
#include <linux/i2c.h>
#include <sys/ioctl.h>
#include <unistd.h>

#include <algorithm>
#include <cerrno>
#include <chrono>
#include <cstddef>
#include <cstdint>
#include <filesystem>
#include <format>
#include <fstream>
#include <string>
#include <string_view>
#include <system_error>
#include <thread>
#include <vector>

#include "hardware/polychrome.hh"

export module StrixLcd.Hardware.Polychrome;

import StrixLcd.Consts.Lighting;

export namespace StrixLcd::Hardware {
  class Polychrome {
    private: static constexpr std::string_view Adapter_Root = "/sys/class/i2c-dev";
    private: static constexpr std::chrono::milliseconds Write_Delay { 1 };

    public: static void Apply (const std::vector<SBlockWrite>& writes) {
      Session([&](int fd) {
        for (const SBlockWrite& write : writes) {
          Write(fd, write);
          std::this_thread::sleep_for(Write_Delay);
        }
      });
    }

    public: static std::string Firmware () {
      std::vector<uint8_t> version;
      Session([&](int fd) { version = Read(fd, Consts::Lighting::REG_FIRMWARE); });
      return std::format("{}.{}", version[0], version[1]);
    }

    private: template <typename F> static void Session (F&& use) {
      const int fd = Open();
      try {
        use(fd);
      } catch (const std::system_error&) {
        ::close(fd);
        throw;
      }

      ::close(fd);
    }

    private: static int Open () {
      for (const auto& entry : std::filesystem::directory_iterator(Adapter_Root)) {
        std::string name;
        std::getline(std::ifstream(entry.path() / "name"), name);
        if (!name.starts_with(Consts::Lighting::ADAPTER_PREFIX)) continue;

        const std::filesystem::path device = std::filesystem::path("/dev") / entry.path().filename();
        const int fd = ::open(device.c_str(), O_RDWR | O_CLOEXEC);
        if (fd < 0) throw std::system_error(errno, std::generic_category(), "open " + device.string());
        if (::ioctl(fd, I2C_SLAVE, Consts::Lighting::ADDRESS) == 0 && IsSupported(fd)) return fd;
        ::close(fd);
      }

      throw std::system_error(std::make_error_code(std::errc::no_such_device), "ASRock Polychrome v1 controller not found");
    }

    private: static bool IsSupported (int fd) {
      try {
        const std::vector<uint8_t> version = Read(fd, Consts::Lighting::REG_FIRMWARE);
        return version.size() == 2 && version[0] == Consts::Lighting::FIRMWARE_MAJOR;
      } catch (const std::system_error&) {
        return false;
      }
    }

    private: static std::vector<uint8_t> Read (int fd, uint8_t reg) {
      i2c_smbus_data data {};
      Transfer(fd, I2C_SMBUS_READ, reg, data);
      const size_t length = std::min<size_t>(data.block[0], I2C_SMBUS_BLOCK_MAX);
      return { data.block + 1, data.block + 1 + length };
    }

    private: static void Write (int fd, const SBlockWrite& write) {
      i2c_smbus_data data {};
      data.block[0] = static_cast<uint8_t>(write.data.size());
      std::ranges::copy(write.data, data.block + 1);
      Transfer(fd, I2C_SMBUS_WRITE, write.reg, data);
    }

    private: static void Transfer (int fd, uint8_t direction, uint8_t reg, i2c_smbus_data& data) {
      i2c_smbus_ioctl_data request { .read_write = direction, .command = reg, .size = I2C_SMBUS_BLOCK_DATA, .data = &data };
      if (::ioctl(fd, I2C_SMBUS, &request) < 0) throw std::system_error(errno, std::generic_category(), std::format("SMBus register 0x{:02x}", reg));
    }
  };
}
