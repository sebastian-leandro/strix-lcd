module;

#include <array>
#include <format>
#include <stdexcept>

#include <spawn.h>
#include <sys/wait.h>
#include <unistd.h>

export module StrixLcd.App.System.Service;

import StrixLcd.App.Consts.Service;

export namespace StrixLcd::App::System {
  class Service {
    public: static bool IsActive () {
      return Systemctl("is-active") == 0;
    }

    public: static bool IsEnabled () {
      return Systemctl("is-enabled") == 0;
    }

    public: static void SetRunning (bool running) {
      Require(running ? "start" : "stop");
    }

    public: static void SetEnabled (bool enabled) {
      Require(enabled ? "enable" : "disable");
    }

    private: static void Require (const char* verb) {
      if (Systemctl(verb) != 0) throw std::runtime_error(std::format("systemctl --user {} {} failed", verb, Consts::Service::UNIT));
    }

    private: static int Systemctl (const char* verb) {
      const std::array<const char*, 6> argv { "systemctl", "--user", "--quiet", verb, Consts::Service::UNIT, nullptr };
      pid_t pid = 0;
      if (posix_spawnp(&pid, argv[0], nullptr, nullptr, const_cast<char* const*>(argv.data()), environ) != 0) throw std::runtime_error("cannot run systemctl");

      int status = 0;
      waitpid(pid, &status, 0);
      return WIFEXITED(status) ? WEXITSTATUS(status) : -1;
    }
  };
}
