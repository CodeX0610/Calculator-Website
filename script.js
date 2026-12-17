const display = document.getElementById("display");
let justCalculated = false;

const OPERATORS = new Set(["+", "-", "*", "/"]);

function appendValue(value) {
    if (display.value === "Error") {
        display.value = "";
    }

    if (justCalculated) {
        // Keep the previous result if the user immediately taps an operator
        if (!OPERATORS.has(value) && value !== "%") {
            display.value = "";
        }
        justCalculated = false;
    }

    const lastChar = display.value.slice(-1);

    // Prevent multiple decimals inside the same number (e.g., 1.2.3)
    if (value === ".") {
        const currentNumber = display.value.split(/[\+\-\*\/]/).pop();
        if (currentNumber.includes(".")) return;
        if (currentNumber === "") {
            display.value += "0.";
            return;
        }
    }

    // Replace consecutive operators instead of stacking them (e.g., ++ or */)
    if (OPERATORS.has(value)) {
        if (display.value === "" && value !== "-") return;
        if (OPERATORS.has(lastChar)) {
            display.value = display.value.slice(0, -1) + value;
            return;
        }
    }

    display.value += value;
}

function normalizePercentages(expr) {
    // Handle binary percentages with decimals, e.g., 100+12.5% -> 112.5
    let normalized = expr.replace(
        /(\d+(?:\.\d+)?)([\+\-\*\/])(\d+(?:\.\d+)?)%/g,
        (_, num1, op, num2) => {
            const a = Number(num1);
            const b = Number(num2);
            const pct = (a * b) / 100;
            if (op === "+") return String(a + pct);
            if (op === "-") return String(a - pct);
            if (op === "*") return String(pct);
            if (op === "/") return String(a / (b / 100));
            return _;
        }
    );

    // Handle standalone percentages, e.g., 5.5% -> 0.055
    normalized = normalized.replace(/(\d+(?:\.\d+)?)%/g, (_, num) =>
        String(Number(num) / 100)
    );

    return normalized;
}

function safeEvaluate(expression) {
    // Reject anything outside numbers, basic operators, decimals, and spaces
    if (!/^[0-9+\-*/.\s()]+$/.test(expression)) {
        throw new Error("Invalid characters in expression");
    }
    // Evaluate strictly validated arithmetic without eval()
    const result = new Function(`"use strict"; return (${expression});`)();
    if (typeof result !== "number" || !Number.isFinite(result)) {
        throw new Error("Math error");
    }
    // Strip floating-point noise (e.g., 0.1 + 0.2 -> 0.3)
    return Number(result.toPrecision(12));
}

function calculate() {
    if (!display.value || display.value === "Error") return;

    try {
        let expression = display.value
            .replace(/÷/g, "/")
            .replace(/×/g, "*")
            .replace(/−/g, "-");

        expression = normalizePercentages(expression);
        const result = safeEvaluate(expression);
        display.value = String(result);
        justCalculated = true;
    } catch {
        display.value = "Error";
        justCalculated = true;
    }
}

function clearDisplay() {
    display.value = "";
    justCalculated = false;
}

function backspace() {
    if (display.value === "Error") {
        clearDisplay();
        return;
    }
    display.value = display.value.slice(0, -1);
    justCalculated = false;
}

// Wire button clicks using data attributes from index.html
document.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
        const { value, action } = button.dataset;
        if (action === "clear") {
            clearDisplay();
        } else if (action === "backspace") {
            backspace();
        } else if (action === "calculate") {
            calculate();
        } else if (value !== undefined) {
            appendValue(value);
        }
    });
});

// Keyboard support for desktop users
document.addEventListener("keydown", (event) => {
    const key = event.key;
    if (/^[0-9]$/.test(key) || OPERATORS.has(key) || key === "." || key === "%") {
        appendValue(key);
    } else if (key === "Enter" || key === "=") {
        event.preventDefault();
        calculate();
    } else if (key === "Backspace") {
        backspace();
    } else if (key === "Escape" || key.toLowerCase() === "c") {
        clearDisplay();
    }
});
