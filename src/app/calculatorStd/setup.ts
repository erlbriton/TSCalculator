// setup.ts

import { inputDigit,  inputEquals, clear, inputPoint,  
  clearEntry, backspace, inputAns, applyUnaryOperation, inputOp} from "./logic"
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
  event.preventDefault();// Запрещаем браузеру стандартное поведение
    if (event.ctrlKey) {
        if (event.key === "c") {
            event.preventDefault();
            // Копирование (ждем выполнения)
            await navigator.clipboard.writeText(state.display);
        }
        event.preventDefault();// Запрещаем браузеру стандартное поведение
        if (event.key === "v") {
            event.preventDefault();
            // Вставка (ждем получения текста)
            const text = await navigator.clipboard.readText();
            
            // ТУТ ТВОЯ ПРОВЕРКА ТЕКСТА
            // Если text валидное число -> state.display = text
        }
    }
});
}