module;

#include <algorithm>
#include <cmath>
#include <optional>
#include <vector>

#include "config.hh"

export module StrixLcd.Utils.Curve;

import StrixLcd.Consts.Cooling;

export namespace StrixLcd::Utils {
  class Curve {
    public: static int Percent (const std::vector<SCurvePoint>& curve, double celsius) {
      if (celsius <= curve.front().celsius) return curve.front().percent;
      if (celsius >= curve.back().celsius) return curve.back().percent;

      const auto upper = std::ranges::find_if(curve, [&](const SCurvePoint& point) { return point.celsius >= celsius; });
      const SCurvePoint& low = *(upper - 1);
      const double ratio = (celsius - low.celsius) / (upper->celsius - low.celsius);
      return static_cast<int>(std::lround(low.percent + ratio * (upper->percent - low.percent)));
    }

    public: static int Ramp (std::optional<int> previous, int target) {
      if (!previous || target >= *previous) return target;
      return std::max(target, *previous - Consts::Cooling::RAMP_DOWN_PERCENT);
    }
  };
}
