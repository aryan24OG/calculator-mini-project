let expression = "";

const result = document.getElementById("result");
const expressionDisplay = document.getElementById("expression");

function append(value) {

    expression += value;

    expressionDisplay.textContent = expression;
    result.textContent = expression;
}


function clearDisplay() {

    expression = "";

    expressionDisplay.textContent = "";
    result.textContent = "0";
}


function toggleSign() {

    if (expression === "") return;

    expression = "-(" + expression + ")";

    expressionDisplay.textContent = expression;
    result.textContent = expression;
}


function calculate() {

    if (expression === "") return;

    try {

        let calculation = expression;

        // Convert percentage
        calculation = calculation.replace(
            /(\d+(\.\d+)?)%/g,
            "($1/100)"
        );

        let answer = Function(
            "return " + calculation
        )();

        if (!isFinite(answer)) {
            throw new Error();
        }

        answer = Number(answer.toFixed(10));

        expressionDisplay.textContent = expression + " =";
        result.textContent = answer;

        expression = answer.toString();

    } catch {

        result.textContent = "Error";
        expression = "";
    }
}


/* Keyboard Support */

document.addEventListener("keydown", function(event) {

    const key = event.key;

    if (
        !isNaN(key) ||
        "+-*/().%".includes(key)
    ) {
        append(key);
    }

    if (key === "Enter" || key === "=") {
        calculate();
    }

    if (key === "Escape") {
        clearDisplay();
    }

});