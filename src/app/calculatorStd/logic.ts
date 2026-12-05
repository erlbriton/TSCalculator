import { state, ActOperation } from "./state";
import { renderDisplay } from "./render";


let second: number;
if (state.overwrite) {
    second = state.previous!;
} else {
    second = Number(state.display.replace(",", "."));// Меняем запятую на точку
}

let result: number = 0; // Сюда будем писать ответ

// Вводим цифру
export function inputDigit(digit: string): void {
    if (state.error) return;// Деление на "0"
    if (state.overwrite) {// Если на экране "0"
        const str = result.toFixed(8); 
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
if (Math.abs(result) < 0.0000000001 || Math.abs(result) > 9999999999) { 
state.display = result.toExponential(10).replace(".", ","); // 
} else state.display = Number.parseFloat(result.toFixed(8)).toString().replace(".", ",");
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
    const result = Math.sqrt(num);
    state.display = String(result);
    // Проверяем, что корень брался не из отрицательного числа
    if (isNaN(result)) {
    state.display = "error";
    state.error = true;
    return;
}
state.overwrite = true;
}

// Обратная величина
export function inputReciprocal(): void {
    if (state.error) return;
    const num = Number(state.display.replace(",", "."));
    const result = 1 / num;
    state.display = String(result);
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
