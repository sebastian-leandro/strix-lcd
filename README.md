# strix-lcd

Linux support for the LCD of the **ASUS ROG Strix LC III LCD** AIO cooler (USB `0b05:1b4f`). Shows CPU, GPU and NVMe temperatures on the pump screen, runs fan and pump curves and sets the motherboard ARGB effect, without Armoury Crate or a Windows VM.

> Status: early. A background daemon drives the cooler and the fans; a desktop app edits its JSON config and controls the service.

## Requirements

- Linux with `hidraw`
- Sensors: AMD CPU (`k10temp`), NVMe (`nvme`), NVIDIA GPU through NVML (`libnvidia-ml.so.1`, shipped with the driver, loaded only when a GPU sensor is configured)
- Fan curves: a Nuvoton `nct67xx` Super I/O (`nct6775` driver)
- Lighting: an ASRock board with a Polychrome v1 controller (firmware 2.x) on `SMBus PIIX4 adapter port 1` (AMD), `i2c-dev` module
- CMake ≥ 3.28, Ninja, Clang with C++26 modules support (tested: Clang 23, CMake 4.5)
- nlohmann_json ≥ 3.11 (downloaded at configure time when not installed)
- GoogleTest, only for tests (`-DSTRIX_BUILD_TESTS=OFF` skips them)
- Desktop app only: WebKitGTK 4.1 (`webkit2gtk-4.1`), Node.js and pnpm at build time (webview is downloaded at configure time)

## Install from source

```bash
cd backend
cmake --preset release -DCMAKE_INSTALL_PREFIX="$HOME/.local"
cmake --build --preset release
cmake --install build/release

sudo cp sysusers/strix-lcd.conf /etc/sysusers.d/ && sudo systemd-sysusers
sudo cp modules-load/strix-lcd.conf /etc/modules-load.d/ && sudo modprobe i2c-dev
sudo usermod -aG strix-lcd "$USER"
sudo cp udev/70-strix-lcd.rules /etc/udev/rules.d/
sudo udevadm control --reload && sudo udevadm trigger

systemctl --user enable --now ~/.local/lib/systemd/user/strix-lcd.service
```

Desktop app (optional):

```bash
cd app
cmake --preset release -DCMAKE_INSTALL_PREFIX="$HOME/.local"
cmake --build --preset release
cmake --install build/release
```

- The udev rule gives the logged-in user access to the cooler and to the SMBus port of the RGB controller (`uaccess`), and lets the `strix-lcd` group set fan speeds, so the daemon runs without root. Log out and back in after joining the group.
- Logs: `journalctl --user -u strix-lcd -f`

## Desktop app

`strix-lcd` (menu entry "Strix LCD") edits every config key and starts, stops or enables the service at login. A 64 px icon rail switches sections; hovering an icon shows its name.

| Section | Shows / edits |
|---|---|
| Overview (start page) | Tiles with the pump screen, CPU/GPU/NVMe temperatures, lights, fan RPM and the service. A tile opens its section |
| Display | Mode, sensors, style, brightness, rotation, with a live preview of the screen |
| Lighting | `lighting`: effect, color, speed, with an animated preview |
| Cooling | `cooling`: one curve per channel. Profiles (Silent, Balanced, Performance, Full speed), draggable points, arrow keys for 1 °C / 1 % steps, and a sentence that describes the curve |
| Performance | Read-only for now. GPU (NVML): clocks, power against its limit, temperature, load, VRAM, fans, clock offsets and what is limiting the clocks. CPU (cpufreq): clock per thread, boost, governor, max base clock. Charts of the last minute |
| Appearance (rail) | Dark or light theme, accent color, comfortable or compact density |
| Service (rail) | Start or stop the daemon, start it at login |

- Changes are written only on **Apply**; the daemon picks them up within 2 s.
- An invalid config file opens with defaults and shows the error; Apply overwrites it.
- The previews approximate what the firmware and the RGB controller draw.
- Appearance applies at once and is saved in `strix-lcd/appearance.json`, next to the config. The daemon never reads it.

## Configuration

`$XDG_CONFIG_HOME/strix-lcd/config.json` (default `~/.config/strix-lcd/config.json`). Every key is optional; changes apply within 2 s, no restart needed.

```json
{
  "mode": "monitor",
  "sensors": [{ "label": "CPU", "source": "cpu" }, { "label": "GPU", "source": "gpu" }],
  "style": { "titleColor": "#ffffff", "titleFont": 1, "valueColor": "#ffffff", "valueFont": 0 },
  "background": 2,
  "clockFace": 0,
  "brightness": 30,
  "rotation": 0
}
```

| Key | Values | Default |
|---|---|---|
| `mode` | `monitor`, `clock`, `animation` | `monitor` |
| `sensors` | 1 or 2 entries; two split the screen. `label` ≤ 18 bytes, `source`: `cpu`, `gpu`, `nvme` | `[{ "label": "CPU", "source": "cpu" }]` |
| `style` | Colors `#rrggbb`, fonts `0`/`1` (monitor mode) | white, `1`, white, `0` |
| `background` | Built-in background `0`–`2` (monitor mode) | `2` |
| `clockFace` | `0`–`3` (clock mode) | `0` |
| `brightness` | `0`–`100` | `30` |
| `rotation` | `0`, `90`, `180`, `270` | `0` |
| `cooling` | Fan curves, see below | `[]`: the BIOS keeps control |
| `lighting` | Motherboard ARGB effect, see below | absent: lights untouched |

- Missing file: defaults. Invalid file at startup: the daemon logs the error and exits. Invalid file while running: the previous config stays and a warning is logged.
- An unreadable sensor shows `--`.

### Fan curves

```json
"cooling": [
  { "channel": 2, "label": "Pump", "pump": true, "source": "cpu", "curve": [[40, 60], [70, 100]] },
  { "channel": 1, "label": "Radiator", "source": "cpu", "curve": [[40, 30], [60, 55], [80, 100]] }
]
```

| Key | Values | Default |
|---|---|---|
| `channel` | Super I/O `pwm` channel, `1`–`7`, unique. Match it to a header by its RPM in `/sys/class/hwmon/hwmon*/fan<channel>_input` | `1` |
| `label` | Display name | `Fan` |
| `pump` | `true` keeps every point at 50 % or more | `false` |
| `source` | `cpu`, `gpu`, `nvme` | `cpu` |
| `curve` | 2–8 `[°C, %]` points with rising temperatures; linear between points, flat outside | `[[30, 50], [80, 100]]` |

- Speed rises at once and falls 3 % per update (2 s), so short CPU spikes do not pulse the fans.
- An unreadable sensor runs its channels at 100 %.
- A channel removed from `cooling`, and every channel when the daemon stops or crashes (`ExecStopPost=strix-lcd-daemon --release`), goes back to the mode and speed the BIOS set.

### Lighting

```json
"lighting": { "effect": "breathing", "color": "#e50007", "speed": 50 }
```

| Key | Values | Default |
|---|---|---|
| `effect` | `off`, `static`, `breathing`, `strobe`, `spectrum`, `random`, `wave`, `spring`, `stack`, `cram`, `scan`, `neon`, `water`, `rainbow` | `static` |
| `color` | `#rrggbb`, used by `static`, `breathing`, `strobe`, `spring`, `stack`, `cram`, `scan`, `neon`, `water` | `#ff0000` |
| `speed` | `0` (slowest) to `100` (fastest); ignored by `off` and `static` | `50` |

- Drives the addressable header (`ADDR_LED`). The controller runs the effect and keeps it after a reboot.
- Written only when `lighting` changes, because the controller saves every change to its flash. Removing the key leaves the last effect on.

## Development

| Command | Does |
|---|---|
| `scripts/dev.sh` | Debug builds (ASan/UBSan) and tests, then runs the daemon, the Vite dev server and the app (hot reload) |
| `scripts/build.sh` | Release builds; the app embeds the client build |
| `--backend-only`, `--app-only`, `--clean` | Flags for both scripts |
| `ctest --preset dev` (in `backend/` or `app/`), `pnpm test` (in `client/`) | Tests only |

Stop the service before `scripts/dev.sh`: both would write to the cooler.

## Layout

| Path | Responsibility |
|---|---|
| `backend/src/main.cpp` | Daemon entry point |
| `backend/src/config.cppm` | Loads and validates the config file, reloads it when it changes |
| `backend/src/core/daemon.cppm` | Loop: applies the config on start, reconnect or change; sends the sensors every 2 s |
| `backend/src/core/sensors.cppm` | Reads the temperature of a configured `source` |
| `backend/src/core/cooling.cppm` | Applies the fan curves every update; returns channels to the BIOS |
| `backend/src/core/lighting.cppm` | Applies `lighting` when it changes |
| `backend/src/hardware/cooler.cppm` | Finds the cooler's `hidraw` node and sends report sequences |
| `backend/src/hardware/hwmon.cppm` | Finds `hwmon` chips and reads their temperatures (`k10temp`, `nvme`) |
| `backend/src/hardware/polychrome.cppm` | Finds the ASRock RGB controller on the SMBus and sends block writes |
| `backend/src/hardware/fans.cppm` | Reads RPM and sets `pwm` speeds; saves the BIOS mode in `$XDG_RUNTIME_DIR/strix-lcd/fans.json` to restore it |
| `backend/src/hardware/nvidia.cppm` | Reads the GPU temperature and telemetry through NVML, loaded with `dlopen` |
| `backend/src/hardware/cpu.cppm` | Reads cpufreq (driver, governor, boost, frequency steps, clock per thread) and the CPU model |
| `backend/src/utils/packets.cppm` | Builds HID reports (pure) |
| `backend/src/utils/curve.cppm` | Curve interpolation and speed ramp (pure) |
| `backend/src/utils/effects.cppm`, `backend/src/utils/color.cppm` | Builds Polychrome writes; parses `#rrggbb` (pure) |
| `backend/src/utils/files.cppm` | `$XDG_CONFIG_HOME` paths and atomic writes (temporary file + rename), shared with the app |
| `backend/src/consts/` | Protocol constants and display settings |
| `backend/include/` | Types, JSON mapping (`schemas/`) and logger, mirroring `src/` |
| `backend/testing/unit/` | GoogleTest. Reports are checked byte for byte against Armoury Crate captures. Hardware tests read the real sensors and cooler and skip what is absent |
| `backend/systemd/`, `backend/udev/`, `backend/sysusers/`, `backend/modules-load/` | User service unit, device access rule, the `strix-lcd` group and `i2c-dev` loading |
| `app/src/main.cpp` | App entry point |
| `app/src/ui/window.cppm` | webview window; loads the client and dispatches JS calls to C++ |
| `app/src/core/bridge.cppm` | Functions exposed to JS: config, appearance, sensors, fan RPM, GPU/CPU telemetry, RGB controller, service |
| `app/src/core/appearance.cppm` | Loads and saves `appearance.json`; an invalid file falls back to the defaults |
| `app/src/system/service.cppm` | `systemctl --user` for the daemon unit |
| `app/desktop/` | Menu entry. The icon is `client/src/assets/icon.svg`, installed as `hicolor/scalable/apps/strix-lcd.svg` |
| `app/testing/unit/` | GoogleTest for the bridge and service control |
| `client/src/` | React UI: `api/` (bridge calls), `hooks/`, `components/`, `types/`, `constants/`, `utils/` |
| `client/src/components/` | `rail.tsx`, `page.tsx`, `group.tsx`/`row.tsx` (grouped settings lists), `pages/`, `tiles/` (Overview), `sections/`, `controls/` |
| `client/src/index.css` | Color and spacing tokens; `data-theme` and `data-density` on `<html>` switch them |
| `client/testing/unit/` | Vitest |
| `scripts/vm.sh`, `scripts/capture.sh` | Windows VM with USB passthrough and `usbmon` capture, to reverse more features |

## Protocol

HID interface 1, report ID `0xEC`, 64-byte reports. Reverse-engineered from Armoury Crate USB captures. `ec XX` writes register `XX`; `ec XX|0x80` reads it and the device answers `ec XX …`.

| Report | Meaning |
|---|---|
| `ec 99` → `ec 19 01` | Status. Armoury Crate sends it before every `5f` |
| `ec 5f 00 SS` + name (18 bytes, zero-padded) + value + unit (UTF-8) | Sensor text in slot `SS` (`00` first, `01` second), rendered by the firmware. Armoury Crate sends it every 5 s |
| `ec 11 c6 MM DD WD 00 hh mm ss` | Clock, decimal digits written as hex. `WD`: ISO weekday |
| `ec 5e 00 00 LL 00 BG` + 3 × `[title font, title RGB, value font, value RGB]` | Hardware monitor style. `LL`: `00` single, `01` dual. `BG`: built-in background (0–2). Fonts: `00`/`01`. The three blocks are identical in every capture |
| `ec 5d 00 01 MM XX BG 00 00 DD` | Display mode. `MM`: `21` hardware monitor, `22`/`08` clock faces, `14` animation. `BG`: built-in background. `DD`: carousel duration (s) |
| `ec 51 XX` | Sent after `5d`: `1f` for hardware monitor and clocks, `14` for animation |
| `ec dc` → `ec 5c 00 …` / `ec 5c 01 …` | Read / write settings. Bytes 3–4: rotation in degrees (LE16). Bytes 5, 9, 15: brightness (0–100) |
| `ec 71 01 01`, `ec 72 01 01`, `ec 73 01`, `ec 7f 02 <size LE16>`, bulk, `ec 73 ff` | Custom background upload: a 480×480 JPEG sent raw over the bulk endpoint `0x02` in 4096-byte chunks, zero-padded |
| `ec 82` → `ec 02` + string | Firmware version (`AXLC2-S5F9-0104`) |
| `ec d0` → `ec 50 …` | Unknown info (`0103`) |

- A display change only takes effect after the full sequence Armoury Crate sends on Apply: `dc`, `11`, `5e`, `5d`, `51`. A lone `5e` is ignored.
- The firmware draws text, clocks and built-in backgrounds itself; the bulk interface (interface 0) is only used to upload custom images.

### Motherboard lighting (ASRock Polychrome v1)

SMBus address `0x6A`, block reads and writes. Register map from OpenRGB's Polychrome v1 driver (GPL-2.0-or-later); verified on a B450M with firmware 2.11.

| Register | Meaning |
|---|---|
| `0x00` | Firmware version, major and minor |
| `0x32` ← `00` | Written before every effect change |
| `0x31` ← `ZZ` | Selects a zone; `05` is the addressable header |
| `0x30` ← `EE` | Effect of the selected zone, `10`–`20` |
| `EE` ← params | Effect parameters: `R G B`, `R G B speed` or `speed` (lower is faster) |
| `0x33`, `0x35` | LED count per zone (addressable: 80), ARGB color order (`1` = GRB) |

## Design decisions

- The firmware renders the text, so the daemon only sends two 65-byte reports per sensor every 2 s: ~0 % CPU, 4.6 MB RSS with CPU/NVMe sensors.
- GPU temperature through NVML instead of spawning `nvidia-smi` every 2 s; NVML adds ~22 MB of private memory, so it is loaded only when a GPU sensor is configured.
- The config is applied as Armoury Crate does on Apply (full sequence), because the firmware ignores partial updates.
- User service: starts at login and runs without root thanks to the `uaccess` udev rule.
- Lighting uses the controller's own effects, set once per change instead of animated in software: the controller stores every change in flash.
- Fan curves run in software every 2 s, so any sensor (GPU included) can drive them. The BIOS curve in the Super I/O is left untouched and comes back whenever the daemon stops. `pwm` files are writable through a udev rule and the `strix-lcd` group instead of a root service.
- C++26 modules, static classes with `static inline` state, types in `include/`.
- Desktop app: React in a system WebKitGTK webview, not Electron or Qt WebEngine. The native side stays in C++ and reuses the backend's config validation; JS calls C++ through webview bindings, so there is no HTTP server or open port. ~360 MB PSS while open, nothing when closed.
- The client builds into a single HTML file embedded in the binary with `#embed`: one executable, no asset paths to install.
- webview 0.12 is built as a C++17 static library and used through its C API: its header-only C++ API does not compile under C++26, and the C API keeps GTK headers out of the modules.

## License

GPL-3.0. Not affiliated with ASUS.
