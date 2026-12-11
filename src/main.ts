import { initTheme } from "./app/colorsSwitch";
import { loadKey, loadClipboard } from "./app/calculatorStd/setup";
import { getCurrentWindow } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

// 1. Находим шапку
const titlebar = document.getElementById("app-titlebar");

// 2. Вешаем перетаскивание на зажатие мыши
titlebar?.addEventListener("mousedown", (e) => {
  const target = e.target as HTMLElement;
  
  // Если кликнули по кнопке (или внутри блока кнопок) — НЕ перетаскиваем окно!
  if (target.closest('.titlebar__controls')) {
    return;
  }

  // Если кликнули по пустому месту шапки левой кнопкой — перетаскиваем
  if (e.button === 0) {
    appWindow.startDragging();
  }
});

// 3. ВОЗВРАЩАЕМ ОБРАБОТЧИКИ КНОПОК (они у тебя потерялись)
document.getElementById("win-minimize")?.addEventListener("click", () => {
  appWindow.minimize();
});

document.getElementById("win-close")?.addEventListener("click", () => {
  appWindow.close();
});

// 4. Инициализация
initTheme();
loadKey();
loadClipboard();