// for adding the functionality and logic, DOM manipulation and 
// the required validations (empty inputs, division by 0 and invalid numbers)
// <!-- Answer for javascript -->
function calculate(operation) {
    // DOM Manipulation: Get input elements
    const inputValue1 = document.getElementById('number1').value;
    const inputValue2 = document.getElementById('number2').value;
    const resultText = document.getElementById('result-text');
 
    // Validation: Check if inputs are empty
    if (inputValue1 === "" || inputValue2 === "") {
        resultText.innerHTML = "Error: Please enter both numbers";
        resultText.style.color = "red";
        return;
    }
 
    // Convert values to numbers
    const number1 = parseFloat(inputValue1);
    const number2 = parseFloat(inputValue2);
 
    // Validation: Check if values are valid numbers
    if (isNaN(number1) || isNaN(number2)) {
        resultText.innerHTML = "Invalid input";
        resultText.style.color = "red";
        return;
    }
 
    let result;
 
    // Perform arithmetic operations
    if (operation === "add") {
        result = number1 + number2;
    } else if (operation === "subtract") {
        result = number1 - number2;
    } else if (operation === "multiply") {
        result = number1 * number2;
    } else if (operation === "divide") {
            // Validation: Prevent division by zero
            if (number2 === 0) {
                resultText.innerHTML = "Error: Cannot divide by zero";
                resultText.style.color = "red";
                resultText.className = "error";
                return;
            }
            result = number1 / number2;
    } 
    else {
        resultText.innerHTML = "Unknown operation.";
        resultText.className = "error";
        resultText.style.color = "red";
        return;
    }
    
    // DOM Manipulation: Update the result section dynamically
    // Display result
    resultText.innerHTML = result;
    resultText.style.color = "black";
    resultText.innerHTML = `${result}`;
    resultText.className = "result";
}