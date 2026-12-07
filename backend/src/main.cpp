#include <cstddef>
#include <span>
#include <string_view>

import StrixLcd.Config;
import StrixLcd.Core.Cooling;
import StrixLcd.Core.Daemon;

int main (int argc, char** argv) {
  const std::span arguments(argv, static_cast<size_t>(argc));
  if (arguments.size() > 1 && std::string_view(arguments[1]) == "--release") {
    StrixLcd::Core::Cooling::Release();
    return 0;
  }

  StrixLcd::Config::Initialize();
  StrixLcd::Core::Daemon::Run();
  return 0;
}
