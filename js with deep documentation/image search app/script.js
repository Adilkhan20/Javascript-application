const seachform = document.querySelector("form");
const searchbox = document.querySelector(".searchbox");
const imagesContainer = document.querySelector(".images-container");
const loadMorebutton = document.querySelector(".loadMorebutton");
const accesskey = "0cihmTXk0SG857YtyUS2VZUaJ_UFnQWQoYiPhKEnAtk";
var page = 1;
const fetchimages = async (msg, pageNo) => {
  const api = `https://api.unsplash.com/search/photos?query=${msg}&per_page=28&page=${pageNo}&client_id=${accesskey}`;
  if (pageNo == 1) {
    imagesContainer.innerHTML = "";
  }
  const response = await fetch(api);
  const data = await response.json();
  console.log(data.results);
  const arr = data.results;
  arr.forEach((image) => {
    const container = document.createElement("div");

    container.classList.add("imagesdiv");
    container.innerHTML = `<img src="${image.urls.regular}"/>`;
    const overlay = document.createElement("div");

    const text = document.createElement("h3");
    text.innerText = `${image.alt_description}`;
    overlay.append(text);
    overlay.classList.add("overlayover");
    container.append(overlay);
    imagesContainer.append(container);
  });
};

seachform.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputtext = searchbox.value.trim();
  if (inputtext !== "") {
    fetchimages(inputtext, page);
  } else {
    imagesContainer.innerHTML = `<h2> please enter a search query .<h2/>`;
  }
});

loadMorebutton.addEventListener("click", () => {
  ++page;
  fetchimages(searchbox.value.trim(), page);
  console.log(page);
});
