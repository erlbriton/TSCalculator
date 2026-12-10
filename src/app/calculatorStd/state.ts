const OPERATION = ["+", "-", "*", "/", "^", ":", null]  as const;// Константный массив операций с двумя операндами
export type ActOperation = (typeof OPERATION)[number]; // Новый тип данных  "OPERATION[]"

export type CalcState = {
   display : string
   previous : number | null
   pendingOp : ActOperation
   overwrite : boolean
   error : boolean
   lastAnswer : number
};
// Переменная состояния калькулятора
export const state : CalcState = {
     display    : "0",  // Строка, которая прямо сейчас горит на экране
     previous   : null, // Первый операнд (число). null означает, что мы еще не нажали операцию
     pendingOp  : null, // Знак отложенной операции (+, -, *, /). null — операция не выбрана.
     overwrite  : true, // Флаг «следующая цифра заменит экран». Изначально true, чтобы при нажатии на 7 экран заменился на "7", а не стал "07"
     error      : false,// Флаг ошибки (деление на ноль). Если true, калькулятор игнорирует всё, кроме сброса.
     lastAnswer : 0     // последний результат
};