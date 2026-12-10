cmake_minimum_required(VERSION 3.28)
project(StrixLcdApp VERSION 0.1.0 LANGUAGES C CXX)

# ==========================================================
# Standard / basic settings
# ==========================================================
set(CMAKE_CXX_STANDARD 26)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)
set(CMAKE_EXPORT_COMPILE_COMMANDS ON)

include(GNUInstallDirs)
include(FetchContent)

# ==========================================================
# Backend library (config, sensors)
# ==========================================================
add_subdirectory(../backend backend)

# ==========================================================
# webview (WebKitGTK): C++17 static library used through its C API
# ==========================================================
set(WEBVIEW_BUILD_SHARED_LIBRARY OFF)
FetchContent_Declare(
  webview
  URL https://github.com/webview/webview/archive/refs/tags/0.12.0.tar.gz
  SYSTEM
)
FetchContent_MakeAvailable(webview)
set_target_properties(webview_core_static PROPERTIES CXX_STANDARD 17)

# ==========================================================
# App library (modules shared by the app and its tests)
# ==========================================================
file(GLOB_RECURSE STRIX_APP_MODULES CONFIGURE_DEPENDS src/*.cppm)
add_library(StrixLcd_AppLib STATIC)
target_sources(StrixLcd_AppLib PUBLIC
  FILE_SET CXX_MODULES FILES ${STRIX_APP_MODULES}
)
target_include_directories(StrixLcd_AppLib PUBLIC include)
target_compile_definitions(StrixLcd_AppLib PUBLIC WEBVIEW_HEADER)
target_link_libraries(StrixLcd_AppLib PUBLIC StrixLcd_Lib webview::core_static)

# ==========================================================
# Client: Vite dev server in Debug, embedded single-file build otherwise
# ==========================================================
set(STRIX_CLIENT_DIR ${CMAKE_CURRENT_SOURCE_DIR}/../client)
if(CMAKE_BUILD_TYPE STREQUAL "Debug")
  target_compile_definitions(StrixLcd_AppLib PRIVATE STRIX_DEV_SERVER="http://localhost:5173")
else()
  set(STRIX_CLIENT_HTML ${STRIX_CLIENT_DIR}/dist/index.html)
  file(GLOB_RECURSE STRIX_CLIENT_SOURCES CONFIGURE_DEPENDS ${STRIX_CLIENT_DIR}/src/*)
  add_custom_command(
    OUTPUT ${STRIX_CLIENT_HTML}
    COMMAND pnpm install --frozen-lockfile
    COMMAND pnpm build
    WORKING_DIRECTORY ${STRIX_CLIENT_DIR}
    DEPENDS ${STRIX_CLIENT_SOURCES} ${STRIX_CLIENT_DIR}/index.html ${STRIX_CLIENT_DIR}/package.json ${STRIX_CLIENT_DIR}/vite.config.ts
    VERBATIM
  )
  add_custom_target(StrixLcd_Client DEPENDS ${STRIX_CLIENT_HTML})
  add_dependencies(StrixLcd_AppLib StrixLcd_Client)
  target_compile_options(StrixLcd_AppLib PRIVATE --embed-dir=${STRIX_CLIENT_DIR}/dist -Wno-c23-extensions)
  set_source_files_properties(src/ui/window.cppm PROPERTIES OBJECT_DEPENDS ${STRIX_CLIENT_HTML})
endif()

# ==========================================================
# App executable
# ==========================================================
add_executable(strix-lcd src/main.cpp)
target_link_libraries(strix-lcd PRIVATE StrixLcd_AppLib)

# ==========================================================
# Unit tests (GoogleTest)
# ==========================================================
option(STRIX_BUILD_TESTS "Build unit tests" ON)
if(STRIX_BUILD_TESTS)
  enable_testing()
  find_package(GTest REQUIRED)
  include(GoogleTest)
  file(GLOB_RECURSE TEST_SOURCES CONFIGURE_DEPENDS testing/*.cpp)
  add_executable(StrixLcd_AppTests ${TEST_SOURCES})
  target_link_libraries(StrixLcd_AppTests PRIVATE StrixLcd_AppLib GTest::gtest_main)
  gtest_discover_tests(StrixLcd_AppTests)
endif()

# ==========================================================
# Install
# ==========================================================
install(TARGETS strix-lcd RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR})
install(FILES desktop/strix-lcd.desktop DESTINATION ${CMAKE_INSTALL_DATADIR}/applications)
install(FILES ${STRIX_CLIENT_DIR}/src/assets/icon.svg DESTINATION ${CMAKE_INSTALL_DATADIR}/icons/hicolor/scalable/apps RENAME strix-lcd.svg)
