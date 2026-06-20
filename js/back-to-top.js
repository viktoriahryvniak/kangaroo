export function initBackToTop() {
  const button = document.querySelector(".back-to-top");

  if (!button) return;

  if (button.dataset.backToTopInitialized === "true") return;

  button.dataset.backToTopInitialized = "true";

  window.addEventListener("scroll", function () {
    if (window.scrollY > 500) {
      button.classList.add("is-visible");
    } else {
      button.classList.remove("is-visible");
    }
  });

  button.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}