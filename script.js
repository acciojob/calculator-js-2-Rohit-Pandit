//your JS code here. If required.
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (button.id === "C") {
      display.value = "";
    } 
    else if (button.id === "back") {
      display.value = display.value.slice(0, -1);
    } 
    else if (button.id === "equal") {
      try {
        display.value = eval(display.value);
      } catch {
        display.value = "Error";
      }
    } 
    else {
      display.value += value;
    }
  });
});
