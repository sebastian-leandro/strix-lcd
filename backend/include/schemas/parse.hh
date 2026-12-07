#pragma once

#include <stdexcept>

#include <nlohmann/json.hpp>

#include "config.hh"

namespace StrixLcd {
  NLOHMANN_JSON_SERIALIZE_ENUM(EMode, {
    { EMode::Monitor, "monitor" },
    { EMode::Clock, "clock" },
    { EMode::Animation, "animation" }
  })

  NLOHMANN_JSON_SERIALIZE_ENUM(ESource, {
    { ESource::Cpu, "cpu" },
    { ESource::Gpu, "gpu" },
    { ESource::Nvme, "nvme" }
  })

  inline void to_json (nlohmann::json& json, const SCurvePoint& point) {
    json = nlohmann::json::array({ point.celsius, point.percent });
  }

  inline void from_json (const nlohmann::json& json, SCurvePoint& point) {
    if (!json.is_array() || json.size() != 2) throw std::invalid_argument("curve points must be [celsius, percent]");
    json[0].get_to(point.celsius);
    json[1].get_to(point.percent);
  }

  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SStyle, titleColor, titleFont, valueColor, valueFont)
  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SSensorSlot, label, source)
  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SFanChannel, channel, label, pump, source, curve)
  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SConfig, mode, clockFace, background, brightness, rotation, sensors, style, cooling)
}
