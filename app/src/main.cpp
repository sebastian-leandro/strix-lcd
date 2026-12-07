import StrixLcd.App.Core.Bridge;
import StrixLcd.App.Ui.Window;

int main () {
  StrixLcd::App::Ui::Window::Open();
  StrixLcd::App::Core::Bridge::Register();
  StrixLcd::App::Ui::Window::Run();
  return 0;
}
