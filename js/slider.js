export function initSliders() {
  initSlider({
    name: "gallery",
    sliderSelector: ".gallery__slider",
    listSelector: ".gallery__list",
    itemSelector: ".gallery__item",
    prevButtonSelector: ".gallery__button--prev",
    nextButtonSelector: ".gallery__button--next",
  });

  initSlider({
    name: "reviews",
    sliderSelector: ".reviews__slider",
    listSelector: ".reviews__list",
    itemSelector: ".reviews__item",
    prevButtonSelector: ".reviews__button--prev",
    nextButtonSelector: ".reviews__button--next",
  });
}

function initSlider({
  name,
  sliderSelector,
  listSelector,
  itemSelector,
  prevButtonSelector,
  nextButtonSelector,
}) {
  const slider = document.querySelector(sliderSelector);

  if (!slider) return;

  if (slider.dataset.sliderInitialized === "true") return;

  const list = slider.querySelector(listSelector);
  const firstItem = slider.querySelector(itemSelector);
  const prevButton = slider.querySelector(prevButtonSelector);
  const nextButton = slider.querySelector(nextButtonSelector);

  if (!list || !firstItem || !prevButton || !nextButton) return;

  slider.dataset.sliderInitialized = "true";

  function getScrollAmount() {
    const itemWidth = firstItem.offsetWidth;
    const listStyles = window.getComputedStyle(list);
    const gap = parseInt(listStyles.columnGap) || parseInt(listStyles.gap) || 0;

    return itemWidth + gap;
  }

  prevButton.addEventListener("click", function () {
    list.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth",
    });
  });

  nextButton.addEventListener("click", function () {
    list.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth",
    });
  });

  console.log(`${name}: slider initialized`);
}