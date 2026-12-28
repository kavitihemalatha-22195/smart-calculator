
const result = document.getElementById("result");
const history = document.getElementById("history");

function append(value) {
  if (result.value === "Error") result.value = "0";

  if (result.value === "0" && /[0-9]/.test(value)) {
    result.value = value;
  } else {
    result.value += value;
  }
}

function clearDisplay() {
  result.value = "0";
  history.textContent = "";
}

function deleteLast() {
  result.value = result.value.slice(0, -1) || "0";
}

function calculate() {
  try {
    const expression = result.value;

    // Allow only calculator characters
    if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
      throw new Error("Invalid");
    }

    // Convert percentage to decimal
    const normalized = expression.replace(
      /(\d+(?:\.\d+)?)%/g,
      "($1/100)"
    );

    const answer = Function(
      '"use strict"; return (' + normalized + ')'
    )();

    if (!Number.isFinite(answer)) {
      throw new Error("Invalid");
    }

    history.textContent = expression + " =";
    result.value = String(
      Number(answer.toPrecision(12))
    );

  } catch {
    result.value = "Error";
  }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
  if (/^[0-9.+\-*/%()]$/.test(event.key)) {
    append(event.key);
  } else if (event.key === "Enter") {
    calculate();
  } else if (event.key === "Backspace") {
    deleteLast();
  } else if (event.key === "Escape") {
    clearDisplay();
  }
});
