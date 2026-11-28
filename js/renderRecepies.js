const data = {
    Riis: [
        {
            name: "Riis kanaga",
            short_description: "Lihtne riisi roog",
        },
        {
            name: "Riisi wok",
            short_description: "Lihtne riisi woki roog roog",
        },
    ],
};

function renderCategory() {
    const categoryContainer = document.getElementById("category-container");
    console.log(categoryContainer);
    for (let [category, recepies] of Object.entries(data)) {
        rendered = `<div class="category"><h3>${category}</h3><div class="category-list">${renderRecepies(recepies)}</div></div>`;
        categoryContainer.innerHTML += rendered;
    }

    return;
}

function renderRecepies(recepies) {
    rendered = ``;
    for (let x of recepies) {
        rendered += `<div class="category-item"><div class="image-placeholder">placeholder</div><p class="recepie-title">${x["name"]}</p><p class="recepie-description">${x["short_description"]}</p></div>`;
    }
    return rendered;
}

window.onload = renderCategory;
console.log("renderer loaded");
