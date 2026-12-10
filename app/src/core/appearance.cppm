module;

#include <filesystem>
#include <fstream>
#include <string_view>

#include <nlohmann/json.hpp>

#include "appearance.hh"
#include "global/logger.hh"
#include "schemas/appearance.hh"

export module StrixLcd.App.Core.Appearance;

import StrixLcd.Utils.Files;

export namespace StrixLcd::App::Core {
  class Appearance {
    private: static constexpr std::string_view Relative_Path = "strix-lcd/appearance.json";
    private: static constexpr int Json_Indent = 2;

    public: static SAppearance Load () {
      const std::filesystem::path file = Utils::Files::ConfigPath(Relative_Path);
      if (!std::filesystem::exists(file)) return {};

      try {
        return nlohmann::json::parse(std::ifstream(file)).get<SAppearance>();
      } catch (const nlohmann::json::exception& error) {
        Logger::Warn(ELogDomain::Config, "invalid {}, using the default appearance: {}", file.string(), error.what());
        return {};
      }
    }

    public: static void Save (const SAppearance& appearance) {
      Utils::Files::WriteAtomic(Utils::Files::ConfigPath(Relative_Path), nlohmann::json(appearance).dump(Json_Indent) + '\n');
    }
  };
}
