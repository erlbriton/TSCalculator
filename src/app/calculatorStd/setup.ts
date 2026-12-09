// setup.ts

import { inputDigit,  inputEquals, clear, inputPoint,  
  clearEntry, backspace, inputAns, applyUnaryOperation, inputOp, formatNumber } from "./logic"
import { ActOperation, state } from "./state";
import { renderDisplay } from "./render";

const keypad = document.querySelector<HTMLDivElement>('.keypad');

export function loadKey() : void {
// Если в html.index не найден элемент
if (!keypad) throw new Error('.keypad не найден'); // Защита, как в C

keypad.addEventListener("click", (event: MouseEvent) => {
  if (!(event.target instanceof HTMLButtonElement)) return;// Если клик между кнопками

  const d = event.target.dataset;// Короткий псевдоним

  if (d.digit !== undefined) {
    inputDigit(d.digit);// Определяем цифру
    renderDisplay(); // Выводим в дисплей число
    console.log("Цифра:", d.digit);
    return;
  }
  
  if (d.op !== undefined) {
    inputOp(d.op as ActOperation); 
    renderDisplay(); // Выводим в дисплей операцию
    console.log("Операция:", d.op);
    return;
  }

  if (d.action !== undefined) {
    switch (d.action) {
      case "equals":
        inputEquals();
        renderDisplay();
        break;

      case "decimal":
        inputPoint();
        renderDisplay();
        break;

      case "sqrt":
        applyUnaryOperation(num => Math.sqrt(num));
        renderDisplay();
        console.log("Квадратный корень");
        break;

      case "reciprocal":
        applyUnaryOperation(num => 1 / num);
        renderDisplay();
        console.log("Обратная величина");
        break;

      case "negate":
        applyUnaryOperation(num => -1 * num);
        renderDisplay();
        console.log("Смена знака");
        break;

      case "clear":
        clear();
        renderDisplay();
        console.log("Сброс всего (C)");
        break;

      case "clear-entry":
        clearEntry();
        renderDisplay();
        console.log("Очистить ввод (CE)");
        break;

      case "backspace":
        backspace();
        renderDisplay();
        console.log("Удалить символ (←)");
        break;

      case "ans":
        inputAns();
        renderDisplay();
        console.log("Прошлый ответ (ANS)");
        break;

      default:
        console.log("Неизвестное действие");
    }
    return;
  }
})
};

export function loadСlipboard() : void {
  window.addEventListener("keydown", async (event: KeyboardEvent) => {
  // Если зажат Ctrl
    if (event.ctrlKey) {
        if (event.key === "c" || event.key === "с") {
            event.preventDefault();// Запрещаем браузеру стандартное поведение
            // Копирование (ждем выполнения)
            await navigator.clipboard.writeText(state.display);
        }
        event.preventDefault();// Запрещаем браузеру стандартное поведение
        if (event.key === "v" || event.key === "м") {
            event.preventDefault();// Запрещаем браузеру стандартное поведение
            const text = await navigator.clipboard.readText();
            
            if (isValidCalculatorInput(text)) {
                // 1. Убираем пробелы и меняем запятую на точку для Number()
                const normalized = text.trim().replace(",", ".");
                // 2. Превращаем в число (отсекаются нули) и форматируем обратно в строку
                state.display = formatNumber(Number(normalized));
                
                state.overwrite = false;
                renderDisplay();            
            }
      }
    }
    // Ловим нажатия цифровых клавишь
    if (event.key >= "0" && event.key <= "9") {
      inputDigit(event.key);
      renderDisplay();
      return; // выходим, чтобы не проверять другие условия
    }
    // Ловим нажатия клавишь операций
    if (["+", "-", "*", "/"].includes(event.key)) {
      inputOp(event.key as ActOperation)
      renderDisplay();
      return; // выходим, чтобы не проверять другие условия
    }

    // Ловим нажатие точки или запятой
    if (event.key === "." || event.key === ",") {
      inputPoint();
      renderDisplay();
      return; // выходим, чтобы не проверять другие условия
    }

    //  Ловим нажатие = и Enter
    if (event.key === "=" || event.key === "Enter") {
      inputEquals()
      renderDisplay();
      return; // выходим, чтобы не проверять другие условия
    }
  });
} isValidCalculatorInput


function isValidCalculatorInput(text: string): boolean {
  // 1. Убираем пробелы по краям
  const cleanText = text.trim();
  if (cleanText === "") return false;

  // 2. Меняем запятую на точку
  const normalized = cleanText.replace(",", ".");

  // 3. Конвертируем в число
  const num = Number(normalized);

  // 4 и 5. Проверка на NaN и Infinity (как в C: isfinite)
  if (isNaN(num) || !isFinite(num)) {
    return false;
  }
  return true;
}