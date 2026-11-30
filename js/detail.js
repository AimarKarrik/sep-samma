import { getRecipeById } from "./data.js";

function render() {
    let url = new URL(window.location.href);
    let params = new URLSearchParams(url.search);
    let recipeId = Number(params.get("rid"))
    const data = getRecipeById(recipeId)

    document.querySelector(".name").innerHTML = data.name
    document.querySelector(".description").innerHTML = data.short_description
    document.querySelector(".time").innerHTML = data.time
    document.querySelector(".portion").innerHTML = data.portions
    document.querySelector(".ingredients ul").innerHTML = listToStringLi(data.ingredients)
    document.querySelector(".instructions ol").innerHTML = listToStringLi(data.instructions)
}

function listToStringLi(list) {
    let parsedString = ``
    for (let el of list) {
        parsedString += `<li>${el}</li>`
    }

    return parsedString
}

window.onload = render;