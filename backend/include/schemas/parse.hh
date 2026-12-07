#pragma once

#include <optional>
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

  NLOHMANN_JSON_SERIALIZE_ENUM(EEffect, {
    { EEffect::Off, "off" },
    { EEffect::Static, "static" },
    { EEffect::Breathing, "breathing" },
    { EEffect::Strobe, "strobe" },
    { EEffect::Spectrum, "spectrum" },
    { EEffect::Random, "random" },
    { EEffect::Wave, "wave" },
    { EEffect::Spring, "spring" },
    { EEffect::Stack, "stack" },
    { EEffect::Cram, "cram" },
    { EEffect::Scan, "scan" },
    { EEffect::Neon, "neon" },
    { EEffect::Water, "water" },
    { EEffect::Rainbow, "rainbow" }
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
  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SLighting, effect, color, speed)

  inline void to_json (nlohmann::json& json, const std::optional<SLighting>& lighting) {
    json = lighting ? nlohmann::json(*lighting) : nlohmann::json(nullptr);
  }

  inline void from_json (const nlohmann::json& json, std::optional<SLighting>& lighting) {
    lighting = json.is_null() ? std::nullopt : std::optional(json.get<SLighting>());
  }

  NLOHMANN_DEFINE_TYPE_NON_INTRUSIVE_WITH_DEFAULT(SConfig, mode, clockFace, background, brightness, rotation, sensors, style, cooling, lighting)
}
