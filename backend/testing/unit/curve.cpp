#include <gtest/gtest.h>

#include <optional>
#include <vector>

#include "config.hh"

import StrixLcd.Utils.Curve;

using StrixLcd::SCurvePoint;
using StrixLcd::Utils::Curve;

namespace {
  const std::vector<SCurvePoint> Radiator { { 40, 30 }, { 60, 50 }, { 80, 100 } };
}

TEST(Curve, ClampsOutsideTheCurve) {
  EXPECT_EQ(Curve::Percent(Radiator, 20.0), 30);
  EXPECT_EQ(Curve::Percent(Radiator, 95.0), 100);
}

TEST(Curve, InterpolatesBetweenPoints) {
  EXPECT_EQ(Curve::Percent(Radiator, 40.0), 30);
  EXPECT_EQ(Curve::Percent(Radiator, 50.0), 40);
  EXPECT_EQ(Curve::Percent(Radiator, 60.0), 50);
  EXPECT_EQ(Curve::Percent(Radiator, 70.0), 75);
  EXPECT_EQ(Curve::Percent(Radiator, 52.5), 43);
}

TEST(Curve, RampRisesAtOnceAndFallsSlowly) {
  EXPECT_EQ(Curve::Ramp(std::nullopt, 40), 40);
  EXPECT_EQ(Curve::Ramp(40, 90), 90);
  EXPECT_EQ(Curve::Ramp(90, 40), 87);
  EXPECT_EQ(Curve::Ramp(42, 40), 40);
}
