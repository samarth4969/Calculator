const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let expression = "0";
display.value = expression;

/* BUTTON CLICKS */
buttons.forEach((button) => {
  button.addEventListener("click", () => {
    handleInput(button.dataset.value);
  });
});

/* KEYBOARD SUPPORT (FIXED) */
document.addEventListener("keydown", (e) => {
  const key = e.key;

  if (key >= "0" && key <= "9") {
    handleInput(key);
  } else if ("+-*/.".includes(key)) {
    handleInput(key);
  } else if (key === "Enter") {
    handleInput("=");
  } else if (key === "Backspace") {
    handleInput("DEL");
  } else if (key === "Escape") {
    handleInput("AC");
  }
});

/* CORE LOGIC */
function handleInput(value) {
  if (expression === "Error") expression = "0";

  if (value === "AC") {
    expression = "0";
  } else if (value === "DEL") {
    expression = expression.length > 1 ? expression.slice(0, -1) : "0";
  } else if (value === "=") {
    try {
      expression = Function(`return ${expression}`)().toString();
    } catch {
      expression = "Error";
    }
  } else {
    if (expression === "0") expression = "";
    expression += value;
  }

  display.value = expression;
}
