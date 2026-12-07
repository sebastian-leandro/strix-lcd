module;

#include <map>
#include <stdexcept>
#include <string>
#include <utility>

#include <nlohmann/json.hpp>
#include <webview/webview.h>

#include "ui/window.hh"

export module StrixLcd.App.Ui.Window;

import StrixLcd.App.Consts.Window;

export namespace StrixLcd::App::Ui {
  class Window {
#ifdef STRIX_DEV_SERVER
    private: static constexpr int Devtools = 1;
#else
    private: static constexpr int Devtools = 0;
    private: static constexpr char Html[] = {
      #embed <index.html>
      , '\0'
    };
#endif

    private: static inline webview_t handle = nullptr;
    private: static inline std::map<std::string, TBinding> bindings;

    public: static void Open () {
      handle = webview_create(Devtools, nullptr);
      webview_set_title(handle, Consts::Window::TITLE);
      webview_set_size(handle, Consts::Window::MIN_WIDTH, Consts::Window::MIN_HEIGHT, WEBVIEW_HINT_MIN);
      webview_set_size(handle, Consts::Window::WIDTH, Consts::Window::HEIGHT, WEBVIEW_HINT_NONE);
    }

    public: static void Bind (const std::string& name, TBinding binding) {
      TBinding& stored = bindings.insert_or_assign(name, std::move(binding)).first->second;
      webview_bind(handle, name.c_str(), Dispatch, &stored);
    }

    public: static void Run () {
#ifdef STRIX_DEV_SERVER
      webview_navigate(handle, STRIX_DEV_SERVER);
#else
      webview_set_html(handle, Html);
#endif
      webview_run(handle);
      webview_destroy(handle);
    }

    private: static void Dispatch (const char* id, const char* request, void* binding) {
      try {
        Resolve(id, 0, (*static_cast<TBinding*>(binding))(nlohmann::json::parse(request)));
      } catch (const std::invalid_argument& error) {
        Resolve(id, 1, error.what());
      } catch (const std::runtime_error& error) {
        Resolve(id, 1, error.what());
      } catch (const nlohmann::json::exception& error) {
        Resolve(id, 1, error.what());
      }
    }

    private: static void Resolve (const char* id, int status, const nlohmann::json& result) {
      webview_return(handle, id, status, result.dump().c_str());
    }
  };
}
