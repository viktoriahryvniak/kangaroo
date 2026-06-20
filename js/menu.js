export function initBurgerMenu() {
  const header = document.querySelector(".header");
  const burger = document.querySelector(".header__burger");
  const navLinks = document.querySelectorAll(".header__link");

  if (!header || !burger) return;

  if (burger.dataset.burgerInitialized === "true") return;

  burger.dataset.burgerInitialized = "true";

  burger.addEventListener("click", function () {
    header.classList.toggle("is-menu-open");
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      header.classList.remove("is-menu-open");
    });
  });

  document.addEventListener("click", function (event) {
    const isClickInsideHeader = header.contains(event.target);

    if (!isClickInsideHeader) {
      header.classList.remove("is-menu-open");
    }
  });
}