const image = document.querySelector(".image");
const input = document.querySelector(".input");

const generator = () => {
  let qr = `https://quickchart.io/qr?text=${input.value}`;
  console.log("hello");
  image.src = qr;
};
