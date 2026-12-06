import { state, ActOperation } from "./state";
import { renderDisplay } from "./render";


let second: number;
if (state.overwrite) {
    second = state.previous!;
} else {
    second = Number(state.display.replace(",", "."));// Меняем запятую на точку
}

 // Сюда будем писать ответ

// Вводим цифру
export function inputDigit(digit: string): void {
   // let result: number = 0;
    if (state.error) return;// Деление на "0"
    if (state.overwrite) {// Если на экране "0"
        //const str = result.toFixed(8); 
        state.display = digit;
        state.overwrite = false;
    } else {// (overwrite == false), значит нужно дописывать
        if (state.display === "0") {
            state.display = digit;
        } else {// Если на экране не "0"
            if (state.display.length > 10) return;
            state.display += digit;
        }
    }
}

// Вводим знак операции
export function inputOp(op: ActOperation): void {
    if (state.error) return; // Ошибка
    if (state.pendingOp) return;//Уже нажата операция
    state.previous = Number(state.display.replace(",", "."));// Сохраняем число, находящееся на дисплее в "previous"
    state.pendingOp = op;// Сохраняем операцию
    state.display += " " + op;// Дописываем пробел и знак к текущему экрану (например, "5" -> "5 +")
    state.overwrite = true; // Включаем флаг, чтобы следующая цифра стерла эту строку и начала новую
}

// Считаем результат
export function inputEquals(): void {
    let result: number = 0;
    if (state.error) return;
    if (state.pendingOp === null) return;
    if (state.overwrite) {
        second = state.previous!
    }
    else { second = Number(state.display.replace(",", ".")) }
    switch (state.pendingOp) {
        case "+":
            result = state.previous! + second; // Сложение
            break;
        case "-":
            result = state.previous! - second; // Вычитание
            break;
        case "/":
            result = state.previous! / second; // Деление
            break;
        case "*":
            result = state.previous! * second; // Умножение
            break;

    }
    // --- БЛОК ПРОВЕРКИ ОШИБКИ ---
if (state.pendingOp === "/" && second === 0) {
    state.display = "error"; // Выводим текст ошибки на экран
    state.error = true;      // Включаем глобальный флаг ошибки (калькулятор заблокирован до сброса)
    return;                  // Экстренный выход, чтобы не портить state результатом деления
}

// --- БЛОК СОХРАНЕНИЯ РЕЗУЛЬТАТА ---
// ----------------------------------------------------------------------------------------------------------------
if (Math.abs(result) <= 0.00000001 || Math.abs(result) >= 99999999) { 
state.display = result.toExponential(8).replace(".", ","); // 
} else state.display = Number.parseFloat(result.toFixed(10)).toString().replace(".", ",");
// -----------------------------------------------------------------------------------------------------------------
state.lastAnswer = result;      // Сохраняем число в память для кнопки ANS
state.previous = result;        // Делаем результат первым операндом для следующей операции (например, 15 + ...)
state.pendingOp = null;         // Очищаем отложенную операцию (вычисление завершено)
state.overwrite = true;         // Включаем флаг, чтобы следующая цифра стерла результат и начала новое число
}

// Сброс всего
export function clear(): void {
state.error = false;
state.display = "0";
state.overwrite = true;
state.pendingOp = null;
state.previous = null;
}

// Десятичная точка
export function inputPoint(): void {
    if (state.error) return;    
    if (state.overwrite === true) {
        state.display = "0,";
        state.overwrite = false;
    } else {
        if (state.display.includes(",")) return;
        state.display += ",";
    }
}

// Квадратный корень
export function inputSqrt(): void {
    if (state.error) return;
    const num = Number(state.display.replace(",", "."));
    
    // Считаем результат
    const result = Math.sqrt(num);
    
    // Проверяем на ошибку (корень из отрицательного)
    if (isNaN(result)) {
        state.display = "error";
        state.error = true;
        return;
    }
    
    // Форматируем и выводим
    if (Math.abs(result) <= 0.00000001 || Math.abs(result) >= 99999999) { 
        state.display = result.toExponential(8).replace(".", ",");
    } else {
        state.display = Number.parseFloat(result.toFixed(10)).toString().replace(".", ",");
    }
    
    state.overwrite = true;
}
// Обратная величина
export function inputReciprocal(): void {
    if (state.error) return;
    
    const num = Number(state.display.replace(",", "."));
    const result = 1 / num;
    
    if (!isFinite(result)) {
        state.error = true;
        state.display = "error";
        return; // <--- Ранний выход! Код ниже уже не выполнится
    }
 // -------------------------------------------------------------------------------------------   
    // Сюда мы попадаем только если ошибки нет. Уровень вложенности минимальный.
    if (Math.abs(result) <= 0.00000001 || Math.abs(result) >= 99999999) { 
        state.display = result.toExponential(8).replace(".", ",");
    } else {
        state.display = Number.parseFloat(result.toFixed(10)).toString().replace(",", ".");
    }
 // ---------------------------------------------------------------------------------------------   
    state.overwrite = true;
}

// Смена знака
export function inputNegate(): void {
    if (state.error) return;
    const num = Number(state.display.replace(",", "."));
    const result = -1 * num;
    state.display = String(result);
    state.overwrite = true;
}

// Очистить ввод
export function clearEntry(): void {
    if (state.error) return;
    // Если операции нет, CE работает как обычная очистка экрана
    if (state.previous === null) {
        state.display = "0";
        state.overwrite = true;
    }
    // Если нужно стереть операцию
    else if (state.pendingOp !== null && state.overwrite === true) {
        // Если нажата операция (например, экран "5 +"):
        state.pendingOp = null; // Удаляем операцию из памяти
        state.previous = null;  // Забываем первое число (возвращаемся в режим его ввода)
        state.display = state.display.slice(0, -2); // Отрезаем от экрана " +" (остается "5")
        state.overwrite = false; // Выключаем замену, чтобы можно было дописывать цифры к "5"
    }
    // Если нужно стереть второе число
    else if (state.pendingOp !== null && state.overwrite === false) {
        state.display = `${state.previous} ${state.pendingOp}`;
        state.overwrite = true;
    }
}

// Стереть последний симво (Backspace)
export function backspace(): void {
    if (state.error) return;
    else if (state.overwrite === true) return;// только что нажали операцию или =
    else if (state.overwrite === false) {//идет набор числа
if ((state.display.length) === 1) {// на дисплее 1 символ
state.display = "0";// сразу записываем 0
}
else {// на экране несколько символов
    state.display = state.display.slice(0, -1);// удаляем последний символ
} 
}
    }

 //   ANS (Прошлый ответ)
export function inputAns(): void {
    if (state.error) return;
    const ans = state.lastAnswer;

    if (state.overwrite === true) { 
        // Ждем ввода нового числа: перезаписываем экран
// ----------------------------------------------------------------------------------------
        if (Math.abs(ans) <= 0.00000001 || Math.abs(ans) >= 99999999) { 
        state.display = ans.toExponential(8).replace(".", ",");
    } else {
        state.display = Number.parseFloat(ans.toFixed(10)).toString().replace(",", ".");
    }
// ----------------------------------------------------------------------------------------
       // state.display = String(ans);
        state.overwrite = false; // Можно дописывать цифры
    } else {
        // В процессе набора: дописываем в конец
        state.display += String(ans);
    }
}