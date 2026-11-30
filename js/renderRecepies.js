import { getAllRecipes } from "./data.js";

// saab kõik retseptid
const data = getAllRecipes();

// loob kategooriad
function renderCategory() {
    const categoryContainer = document.getElementById("category-container");
    for (let [category, recipes] of Object.entries(data)) {
        var rendered = `<div class="category"><h3>${category}</h3><div class="category-list">${renderRecipes(recipes)}</div></div>`;
        categoryContainer.innerHTML += rendered;
    }

    addClickListeners();
    return;
}

// loob retsepti kaardi
function renderRecipes(recipes) {
    var rendered = ``;
    for (let x of recipes) {
        rendered += `<div class="category-item" data-rid="${x.id}"><div class="image-placeholder"><img src="${x.image}" alt="${x.name}"></div><p class="recepie-title">${x["name"]}</p><p class="recepie-description">${x["short_description"]}</p></div>`;
    }
    return rendered;
}

//lisab kuulaja ja suunab detail vaatesse klikil
function addClickListeners() {
    const origin = window.location.origin;
    const recipeCardElements = document.querySelectorAll("div.category-item");
    recipeCardElements.forEach((item) => {
        item.addEventListener("click", (event) => {
            window.location.href = `detail.html?rid=${item.dataset.rid}`;
        });
    });
}

window.onload = renderCategory;
