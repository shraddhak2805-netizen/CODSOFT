const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";
let lastResult = "";

// Add event listeners to all buttons using a loop
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    // Clear button
    if (button.classList.contains("clear")) {
      currentInput = "";
      display.value = "";
    }
    // Delete (backspace) button
    else if (button.classList.contains("delete")) {
      currentInput = currentInput.slice(0, -1);
      display.value = currentInput;
    }
    // Equals button
    else if (button.classList.contains("equals")) {
      if (currentInput.trim() === "") return;

      try {
        // Evaluate the arithmetic expression
        const result = eval(currentInput); // simple for learning (avoid in real apps)
        lastResult = result;
        display.value = result;
        currentInput = String(result);
      } catch (error) {
        display.value = "Error";
        currentInput = "";
      }
    }
    // For numbers and operators
    else {
      // Basic input rules with if-else
      if (display.value === "Error") {
        display.value = "";
        currentInput = "";
      }

      // Prevent two operators in a row
      const operators = ["+", "-", "*", "/"];
      const lastChar = currentInput[currentInput.length - 1];

      if (operators.includes(value) && operators.includes(lastChar)) {
        // replace the last operator
        currentInput = currentInput.slice(0, -1) + value;
      } else {
        currentInput += value;
      }

      display.value = currentInput;
    }
  });
});
