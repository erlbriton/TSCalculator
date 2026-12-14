import { initTheme } from "./app/colorsSwitch";
import { loadKey, loadClipboard } from "./app/calculatorStd/setup";
import { getCurrentWindow } from '@tauri-apps/api/window';
import { setupBitGrid } from './app/calculatorPrg/bitGrid';

const appWindow = getCurrentWindow();

// Оставляем только кнопки. Никакого JS-перетаскивания!
document.getElementById("win-minimize")?.addEventListener("click", () => {
  appWindow.minimize();
});

document.getElementById("win-close")?.addEventListener("click", () => {
  appWindow.close();
});

// Инициализация
initTheme();
loadKey();
loadClipboard();
setupBitGrid();