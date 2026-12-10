#pragma once

#include <nlohmann/json.hpp>

#include "appearance.hh"

namespace StrixLcd::App {
  NLOHMANN_JSON_SERIALIZE_ENUM(ETheme, {
    { ETheme::Dark, "dark" },
    { ETheme::Light, "light" }
  })

  NLOHMANN_JSON_SERIALIZE_ENUM(EAccent, {
    { EAccent::Blue, "blue" },
    { EAccent::Purple, "purple" },
    { EAccent::Pink, "pink" },
    { EAccent::Orange, "orange" },
    { EAccent::Green, "green" },
    { EAccent::Graphite, "graphite" }
  })

  NLOHMANN_JSON_SERIALIZE_ENUM(EDensity, {
    { EDensity::Comfortable, "comfortable" },
    { EDensity::Compact, "compact" }
  })

  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SAppearance, theme, accent, density)
}
