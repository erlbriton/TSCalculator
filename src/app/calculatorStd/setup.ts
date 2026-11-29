// const TYPEBUTTON = ["data-digit", "data-op", "data-action"] as const; // Типы кнопок: цифры, бинарные операции, унарные операции
// type availableButton = (typeof TYPEBUTTON)[number]; // Новый тип данных "TYPEBUTTON[]"

//import { event } from "@tauri-apps/api";
import { inputDigit,  inputEquals, clear, inputPoint} from "./logic"
import { inputOp } from "./logic";
import { ActOperation } from "./state";
import { renderDisplay } from "./render";


const keypad = document.querySelector<HTMLDivElement>('.keypad');

export function loadKey() : void {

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
        console.log("Квадратный корень");
        break;
      case "reciprocal":
        console.log("Обратная величина");
        break;
      case "negate":
        console.log("Смена знака");
        break;
      case "clear":
        clear();
        console.log("Сброс всего (C)");
        break;
      case "clear-entry":
        console.log("Очистить ввод (CE)");
        break;
      case "backspace":
        console.log("Удалить символ (←)");
        break;
      case "ans":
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
