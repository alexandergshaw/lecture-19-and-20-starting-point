"use strict";

const toggle = document.querySelector("#vegetarian-toggle");
const dishes = [...document.querySelectorAll("#dish-list > li")];
const count = document.querySelector("#menu-count");

toggle.addEventListener("click", () => {
  const vegetarianOnly = toggle.getAttribute("aria-pressed") !== "true";
  toggle.setAttribute("aria-pressed", String(vegetarianOnly));
  dishes.forEach((dish) => {
    dish.hidden = vegetarianOnly && dish.dataset.vegetarian !== "true";
  });
  const visibleCount = dishes.filter((dish) => !dish.hidden).length;
  count.textContent = `Showing ${visibleCount} dishes${vegetarianOnly ? " · vegetarian only" : ""}.`;
});

toggle.hidden = false;
