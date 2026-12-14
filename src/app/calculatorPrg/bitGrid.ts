// bitGrid.ts

export function setupBitGrid(): void {
    const highRow = document.getElementById("bits-high");
    const lowRow = document.getElementById("bits-low");

    if (!highRow || !lowRow) {
        throw new Error("Контейнеры для битов не найдены");
    }
    for (let i = 0; i < 32; i++) {
        const bitIndex = 63 - i;
        const cell = document.createElement("span");
        cell.textContent = "0";
        cell.classList.add("bit-cell");
        cell.dataset.bit = String(bitIndex);
        highRow.appendChild(cell);
    }
    for (let i = 0; i < 32; i++) {
        const bitIndex = 31 - i;
        const cell = document.createElement("span");
        cell.textContent = "0";
        cell.classList.add("bit-cell");
        cell.dataset.bit = String(bitIndex);
        lowRow.appendChild(cell);
    }
    
}