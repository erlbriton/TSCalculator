// logic.ts

import { state, ActOperation } from "./state";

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
    let second: number;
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
        case "^":
            result = Math.pow(state.previous!, second);
            break;
        default:
            console.log("Неизвестное действие");

    }
 //  --- БЛОК ПРОВЕРКИ ОШИБКИ (универсальный) ---
if (!isFinite(result)) {
    state.display = "error"; 
    state.error = true;      
    return;                  
}

// --- БЛОК СОХРАНЕНИЯ РЕЗУЛЬТАТА ---
state.display = formatNumber(result);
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

// Стереть последний символ (Backspace)
export function backspace(): void {
    if (state.error) return;
    else if (state.overwrite === true) return;// только что нажали операцию или =
    if (state.overwrite === false) {//идет набор числа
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
    state.display = formatNumber(ans);
        state.overwrite = false; // Можно дописывать цифры
    } else {
        // В процессе набора: дописываем в конец
        state.display += String(ans).replace(".", ",");
    }
}

// Приводим вывод к 10 разрядом 
export function formatNumber(result: number): string {
    let outDisplay: string;  
    if (Math.abs(result) <= 0.00000001 || Math.abs(result) >= 99999999) { 
        outDisplay = result.toExponential(8).replace(".", ","); // Присваиваем в outDisplay
    } else {
        outDisplay = Number.parseFloat(result.toFixed(10)).toString().replace(".", ","); // Исправлена опечатка
    }
    return outDisplay;
}

export function applyUnaryOperation(mathOp: (num: number) => number): void {
    if (state.error) return;
    if (state.overwrite === true && state.pendingOp !== null) return;// Для того, чтобы после "=" работали унарные операции
    
    const num = Number(state.display.replace(",", "."));
    const result = mathOp(num);
    
    // Отсекаем и Infinity, и NaN одной проверкой
    if (!isFinite(result)) {
        state.error = true;
        state.display = "error";
        return;
    }
    
    state.display = formatNumber(result); 
    state.overwrite = true;
    state.lastAnswer = result;
}
