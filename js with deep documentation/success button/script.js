const toastnofication = document.querySelector(".msg");
let successmsg = `<i class="fa-solid fa-check"></i> successfully submitted`;
let errormsg = `<i class="fa-solid fa-xmark"></i> please fix the error`;
let invalidmsg = ` <i class="fa-solid fa-exclamation"></i> invalid input check again`;

function showtoast(msg) {
  let toast = document.createElement("div");
  toast.classList.add("toast");
  toast.innerHTML = msg;
  toastnofication.appendChild(toast);

  if (msg.includes("fix the error")) {
    toast.classList.add("error");
  }
  if (msg.includes("invalid")) {
    toast.classList.add("invalid");
  }

  setTimeout(() => {
    toast.remove();
  }, 3000);
}
