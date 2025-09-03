const upperCase = "ABCDEFGHIJKLIMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const number = "1234567890";
const symbol = "!@#$%^&*()_+|";
const passwordbox = document.querySelector(".input");
const all = upperCase + lowerCase + number + symbol;

const length = 12;
const generator = () => {
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += number[Math.floor(Math.random() * number.length)];
  password += symbol[Math.floor(Math.random() * symbol.length)];
  while (length > password.length) {
    password += all[Math.floor(Math.random() * all.length)];

    passwordbox.value = password;
  }
};
