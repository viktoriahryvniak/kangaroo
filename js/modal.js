export function initGalleryModal() {
  const gallery = document.querySelector(".gallery");

  if (!gallery) return;

  if (gallery.dataset.modalInitialized === "true") return;

  const modal = gallery.querySelector(".gallery-modal");
  const modalImage = gallery.querySelector(".gallery-modal__image");
  const closeButton = gallery.querySelector(".gallery-modal__close");
  const prevButton = gallery.querySelector(".gallery-modal__nav--prev");
  const nextButton = gallery.querySelector(".gallery-modal__nav--next");
  const photoButtons = gallery.querySelectorAll(".gallery__photo-button");

  if (
    !modal ||
    !modalImage ||
    !closeButton ||
    !prevButton ||
    !nextButton ||
    photoButtons.length === 0
  ) {
    return;
  }

  gallery.dataset.modalInitialized = "true";

  const images = Array.from(photoButtons).map(function (button) {
    const image = button.querySelector(".gallery__image");

    return {
      src: image.src,
      alt: image.alt,
    };
  });

  let currentIndex = 0;
  let touchStartX = 0;
  let touchEndX = 0;

  function showImage(index) {
    if (index < 0) {
      currentIndex = images.length - 1;
    } else if (index >= images.length) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    modalImage.src = images[currentIndex].src;
    modalImage.alt = images[currentIndex].alt;
  }

  function openModal(index) {
    showImage(index);
    modal.showModal();
    document.body.classList.add("is-modal-open");
  }

  function closeModal() {
    modal.close();
    document.body.classList.remove("is-modal-open");
  }

  function showPrevImage() {
    showImage(currentIndex - 1);
  }

  function showNextImage() {
    showImage(currentIndex + 1);
  }

  photoButtons.forEach(function (button, index) {
    button.addEventListener("click", function () {
      openModal(index);
    });
  });

  closeButton.addEventListener("click", closeModal);
  prevButton.addEventListener("click", showPrevImage);
  nextButton.addEventListener("click", showNextImage);

  modal.addEventListener("click", function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (!modal.open) return;

    if (event.key === "Escape") {
      closeModal();
    }

    if (event.key === "ArrowLeft") {
      showPrevImage();
    }

    if (event.key === "ArrowRight") {
      showNextImage();
    }
  });

  modal.addEventListener("touchstart", function (event) {
    touchStartX = event.changedTouches[0].screenX;
  });

  modal.addEventListener("touchend", function (event) {
    touchEndX = event.changedTouches[0].screenX;

    const swipeDistance = touchEndX - touchStartX;

    if (swipeDistance > 50) {
      showPrevImage();
    }

    if (swipeDistance < -50) {
      showNextImage();
    }
  });
}