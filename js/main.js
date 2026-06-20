import { initContactForm } from "./form.js";
import { initSliders } from "./slider.js";
import { initGalleryModal } from "./modal.js";
import { initBurgerMenu } from "./menu.js";
import { initBackToTop } from "./back-to-top.js";

console.log("main.js підключився");

function initPageScripts() {
  initContactForm();
  initSliders();
  initGalleryModal();
  initBurgerMenu();
  initBackToTop();
}

window.addEventListener("DOMContentLoaded", function () {
  console.log("HTML повністю завантажився");
  initPageScripts();
});

document.body.addEventListener("htmx:afterSettle", function () {
  console.log("HTMX підвантажив частину HTML");
  initPageScripts();
});