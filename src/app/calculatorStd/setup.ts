// setup.ts

import { inputDigit,  inputEquals, clear, inputPoint,  
  clearEntry, backspace, inputAns, applyUnaryOperation, inputOp, formatNumber } from "./logic"
import { ActOperation, state } from "./state";
import { renderDisplay } from "./render";
import { writeText, readText } from '@tauri-apps/plugin-clipboard-manager';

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
    return;
  }
  
  if (d.op !== undefined) {
    inputOp(d.op as ActOperation); 
    renderDisplay(); // Выводим в дисплей операцию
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
        break;

      case "reciprocal":
        applyUnaryOperation(num => 1 / num);
        renderDisplay();
        break;

      case "negate":
        applyUnaryOperation(num => -1 * num);
        renderDisplay();
        break;

      case "clear":
        clear();
        renderDisplay();
        break;

      case "clear-entry":
        clearEntry();
        renderDisplay();
        break;

      case "backspace":
        backspace();
        renderDisplay();
        break;

      case "ans":
        inputAns();
        renderDisplay();
        break;

      default:
    }
    return;
  }
})
};

export function loadClipboard(): void {
  window.addEventListener("keydown", async (event: KeyboardEvent) => {
    let key = event.key;

    // 1. Блок Ctrl (ранний выход, чтобы не проверять остальное)
    if (event.ctrlKey) {
      if (key === "c" || key === "с") {
        event.preventDefault();
        await writeText(state.display); // <--- ИЗМЕНЕНО ЗДЕСЬ
        return;
      }
      
      if (key === "v" || key === "м") {
        event.preventDefault();
        const text = await readText(); // <--- ИЗМЕНЕНО ЗДЕСЬ
        
        // Добавлена проверка text !== null (плагин Tauri может вернуть null)
        if (text !== null && isValidCalculatorInput(text)) {
          const normalized = text.trim().replace(",", ".");
          state.display = formatNumber(Number(normalized));
          state.overwrite = false;
          renderDisplay();            
        }
        return;
      }     
      return;
    }

    // 2. Блок цифр
    if (key >= "0" && key <= "9") {
      inputDigit(key);
      renderDisplay();
      return; 
    }

    // 3. Блок операций (с подменой : на ^)
    if (key === ":") {
      key = "^";
    }
    if (["+", "-", "*", "/", "^"].includes(key)) {
      event.preventDefault(); // Защита от слэша
      inputOp(key as ActOperation);
      renderDisplay();
      return; 
    }

    // 4. Блок точки/запятой
    if (key === "." || key === ",") {
      event.preventDefault(); // Защита от фокуса на кнопке
      inputPoint();
      renderDisplay();
      return; 
    }

    // 5. Блок равно/Enter
    if (key === "=" || key === "Enter") {
      event.preventDefault(); 
      inputEquals();
      renderDisplay();
      return; 
    }

    // 6. Блок Backspace
    if (key === "Backspace") {
      event.preventDefault(); 
      backspace();
      renderDisplay();
      return; 
    }
  });
}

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