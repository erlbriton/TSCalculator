
import { initTheme } from "./app/colorsSwitch";
import { loadKey } from "./app/calculatorStd/setup";

initTheme();
loadKey();

// if (result < 0.0000000001 && result > 9999999999) { 
// state.display = result.toExponential(10); // Переводим число обратно в строку для вывода на экран
// }