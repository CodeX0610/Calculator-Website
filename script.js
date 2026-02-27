let justCalculated = false;
function appendValue(value) {
    const display = document.getElementById("display");
    if (justCalculated) {
        display.value = "";
        justCalculated = false; }
    if (value === "." && display.value.slice(-1) === ".") return;
    display.value += value; }
function calculate() {
    const display = document.getElementById("display");
    try {
        let expression = display.value;
        expression = expression.replace(/÷/g, "/").replace(/×/g, "*");
        expression = expression.replace(/^\d+%$/, match => parseFloat(match)/100);
        expression = expression.replace(/(\d+)([\+\-\*\/])(\d+)%/, (match,num1,op,num2) => {
            let percentage = (num1 * num2)/100;
            if (op === "+") return Number(num1)+percentage;
            if (op === "-") return Number(num1)-percentage;
            if (op === "*") return percentage;
            if (op === "/") return Number(num1)/(num2/100); });
        display.value = eval(expression);
        justCalculated = true; }
    catch {
        display.value = "Error";
        justCalculated = true; } }
function clearDisplay() {
    document.getElementById("display").value = "";
    justCalculated = false; }
function backspace() {
    const display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
    justCalculated = false; }