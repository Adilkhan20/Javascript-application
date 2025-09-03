const buttons = document.querySelectorAll("button");
const textinput = document.querySelector(".textinput");

let string = "";
let arr = Array.from(buttons);

arr.forEach((button) => {
  button.addEventListener("click", (e) => {
    if (e.target.innerHTML == "=") {
      string = eval(string);
      textinput.value = string;
    } else if (e.target.innerHTML == "DEL") {
      string = string.substring(0, string.length - 1);
      textinput.value = string;
    } else if (e.target.innerHTML == "AC") {
      string = "";
      textinput.value = string;
    } else {
      string += e.target.innerHTML;
      textinput.value = string;
    }
  });
});
