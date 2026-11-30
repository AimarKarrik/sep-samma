//lisab sündmuse kuulaja filtri kategooriatele
window.addEventListener("load", function () {
    document.addEventListener("click", function (event) {
        document.querySelectorAll(".filter-category").forEach(function (el) {
            if (el !== event.target) el.classList.remove("show");
        });
        if (event.target.matches(".filter-title")) {
            event.target
                .closest(".filter-category")
                .querySelector(".filter-list")
                .classList.toggle("show");
        }
    });
});
