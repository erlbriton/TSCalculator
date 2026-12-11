import { state } from "./state";

export function renderDisplay(): void {
    // 1. Найти элемент экрана (через querySelector или getElementById)
    // 2. Записать в его свойство textContent значение state.display
    const outDigit = document.getElementById("calc-display");// Ищем "calc-display"
    if(!outDigit) return;
    outDigit.textContent = state.display;
    // Ищем все кнопки бинарных операций
        const opButtons = document.querySelectorAll<HTMLButtonElement>('[data-op]');
    // Ищем текущую операцию    
        opButtons.forEach((btn) => {
    // 1. Проверяем: совпадает ли операция на кнопке с той, что в памяти (и не пустая ли она)
    if (btn.dataset.op === state.pendingOp && state.pendingOp !== null) {
        // 2. Если да — подсвечиваем кнопку (добавляем CSS-класс)
        btn.classList.add("key--active");
    } else {
        // 3. Если нет — убираем подсветку
        btn.classList.remove("key--active");
    }
});
}