const searchbutton = document.querySelector(".seachbutton");
const searchbox = document.querySelector(".searchbox");
const recipeContainer = document.querySelector(".recipecontainer");
const detailcontent = document.querySelector(".detailcontent");
const recipeclosebutton = document.querySelector(".recipeclosebutton");

const fetchrecipe = async (input) => {
  recipeContainer.innerHTML = "<h2>Fetching data ....<h2/>";
  const response = await fetch(
    `https://www.themealdb.com/api/json/v1/1/search.php?s=${input}`
  );
  console.log(response.status);
  const data = await response.json();
  if (!data.meals) {
    recipeContainer.innerHTML = "<h2>Fetching data not found....</h2>";
  } else {
    recipeContainer.innerHTML = "";
    data.meals.forEach((meal) => {
      const contain = document.createElement("div");
      contain.classList.add("recipe");
      contain.innerHTML = `
   <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
   <h3>${meal.strMeal}</h3>
   <p><span>${meal.strArea}<span/> Dish</p>
   <p>${meal.strCategory}</p> `;

      const button = document.createElement("button");

      button.innerText = "View Recipe";
      button.classList.add("viewRecipe");
      recipeContainer.appendChild(contain);
      contain.append(button);

      button.addEventListener("click", () => {
        openrecipepopup(meal);
      });
    });
  }
};

searchbutton.addEventListener("click", (e) => {
  e.preventDefault();
  const input = searchbox.value;
  fetchrecipe(input);
});

const listitemfun = (meal) => {
  let listitems = "";

  for (let i = 1; i <= 20; i++) {
    const ingradient = meal[`strIngredient${i}`];
    if (ingradient) {
      listitems += `<li>${ingradient} </li>`;
    } else {
      break;
    }
  }
  return listitems;
};

const openrecipepopup = (meal) => {
  detailcontent.innerHTML = `<h2 class="recipeName">${meal.strMeal}<h2/>
  <h3 >Ingradients:<h3/>
  <ul class="ingredientList">${listitemfun(meal)}<ul/>
  <div>
    <h3>instructions:</h3>
    <p class="instruction">${meal.strInstructions}<p/>
  </div>  
  `;
  detailcontent.parentElement.style.display = "block";
};

recipeclosebutton.addEventListener("click", () => {
  detailcontent.parentElement.style.display = "none";
});
