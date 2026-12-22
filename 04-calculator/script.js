const firstInput = document.getElementById("num1");
const secondInput = document.getElementById("num2");
const result = document.getElementById("result");

function calculate(operation) {
  const a = Number(firstInput.value);
  const b = Number(secondInput.value);

  if (firstInput.value.trim() === "" || secondInput.value.trim() === "") {
    result.textContent = "Result: Please enter both numbers.";
    return;
  }

  let answer;
  if (operation === "add") answer = a + b;
  else if (operation === "subtract") answer = a - b;
  else if (operation === "multiply") answer = a * b;
  else if (operation === "divide") {
    if (b === 0) {
      result.textContent = "Result: Cannot divide by zero.";
      return;
    }
    answer = a / b;
  }

  result.textContent = "Result: " + answer;
}

document.querySelectorAll("button[data-operation]").forEach(function(button) {
  button.addEventListener("click", function() {
    calculate(button.dataset.operation);
  });
});
