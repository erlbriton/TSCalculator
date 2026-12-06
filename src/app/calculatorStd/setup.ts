// const TYPEBUTTON = ["data-digit", "data-op", "data-action"] as const; // Типы кнопок: цифры, бинарные операции, унарные операции
// type availableButton = (typeof TYPEBUTTON)[number]; // Новый тип данных "TYPEBUTTON[]"

//import { event } from "@tauri-apps/api";
import { inputDigit,  inputEquals, clear, inputPoint, inputReciprocal, inputNegate, 
  clearEntry, backspace, inputAns} from "./logic"
import { inputOp, inputSqrt } from "./logic";
import { ActOperation } from "./state";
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
        inputSqrt();
        renderDisplay();
        console.log("Квадратный корень");
        break;

      case "reciprocal":
        inputReciprocal();
        renderDisplay();
        console.log("Обратная величина");
        break;

      case "negate":
        inputNegate();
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

      case "decimal":
        console.log("Запятая");
        break;

      default:
        console.log("Неизвестное действие");
    }
    return;
  }
})
};
