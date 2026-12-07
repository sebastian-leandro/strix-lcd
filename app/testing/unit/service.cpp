#include <gtest/gtest.h>

#include <cstdlib>

import StrixLcd.App.System.Service;

using StrixLcd::App::System::Service;

TEST(Service, StatusMatchesSystemctl) {
  EXPECT_EQ(Service::IsActive(), std::system("systemctl --user --quiet is-active strix-lcd.service") == 0);
  EXPECT_EQ(Service::IsEnabled(), std::system("systemctl --user --quiet is-enabled strix-lcd.service") == 0);
}
