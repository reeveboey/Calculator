const display = document.getElementById("display");

const operators = ['+', '-', '*', '/'];

function appendValue(value) {
    let current = display.value;

    // Prevent multiple leading zeros (but allow operators after 0)
    if (current === "0" && value !== "." && !operators.includes(value)) {
        display.value = value;
        return;
    }

    // Prevent double operators (eg, "++", "--", "**", "//")
    let lastChar = current.slice(-1);
    if (operators.includes(lastChar) && operators.includes(value)) {
        return;
    }

    display.value += value; 
}

// Clear display
function clearDisplay() {
    display.value = "";
}   

// Delete last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculation
function calculate() {
    try {
        let expression = display.value;

        // Remove leading zeros 
        expression = expression.replace(/\b0+(\d)/g, '$1');

        // Evaluate safely
        let result = Function("return " + expression)();

        // Handle invalid results
        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;
    } catch {
        display.value = "Error";
    }
}