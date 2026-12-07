#pragma once

#include <functional>

#include <nlohmann/json.hpp>

namespace StrixLcd::App {
  using TBinding = std::function<nlohmann::json (const nlohmann::json& args)>;
}
