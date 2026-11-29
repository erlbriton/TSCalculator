import { state } from "./state";

export function renderDisplay(): void {
    // 1. Найти элемент экрана (через querySelector или getElementById)
    // 2. Записать в его свойство textContent значение state.display
    const outDigit = document.getElementById("calc-display");// Ищем "calc-display"
    if(!outDigit) return;
    outDigit.textContent = state.display;
}