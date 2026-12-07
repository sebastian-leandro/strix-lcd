#pragma once

#include <cstdint>
#include <optional>
#include <string>
#include <vector>

namespace StrixLcd {
  enum class EMode   : uint8_t { Monitor, Clock, Animation };
  enum class ESource : uint8_t { Cpu, Gpu, Nvme };
  enum class EEffect : uint8_t { Off, Static, Breathing, Strobe, Spectrum, Random, Wave, Spring, Stack, Cram, Scan, Neon, Water, Rainbow };

  struct SStyle {
    std::string titleColor = "#ffffff";
    int titleFont = 1;
    std::string valueColor = "#ffffff";
    int valueFont = 0;
  };

  struct SSensorSlot {
    std::string label = "CPU";
    ESource source = ESource::Cpu;
  };

  struct SCurvePoint {
    int celsius = 0;
    int percent = 0;
  };

  struct SFanChannel {
    int channel = 1;
    std::string label = "Fan";
    bool pump = false;
    ESource source = ESource::Cpu;
    std::vector<SCurvePoint> curve = { { 30, 50 }, { 80, 100 } };
  };

  struct SLighting {
    EEffect effect = EEffect::Static;
    std::string color = "#ff0000";
    int speed = 50;

    bool operator== (const SLighting&) const = default;
  };

  struct SConfig {
    EMode mode = EMode::Monitor;
    int clockFace = 0;
    int background = 2;
    int brightness = 30;
    int rotation = 0;
    std::vector<SSensorSlot> sensors = { SSensorSlot {} };
    SStyle style {};
    std::vector<SFanChannel> cooling {};
    std::optional<SLighting> lighting {};
  };
}
