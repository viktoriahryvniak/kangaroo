export function initContactForm() {
  const form = document.querySelector("#contact-form");

  if (!form) return;

  if (form.dataset.formInitialized === "true") return;

  form.dataset.formInitialized = "true";

  const statusMessage = form.querySelector(".contact-form__status");
  const submitButton = form.querySelector('button[type="submit"]');

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = new FormData(form);

    const name = formData.get("name").trim();
    const phone = formData.get("phone").trim();

    if (name === "" || phone === "") {
      statusMessage.textContent =
        "Будь ласка, заповніть ім’я та номер телефону.";
      statusMessage.classList.add("is-error");
      return;
    }

    if (phone.length < 10) {
      statusMessage.textContent =
        "Будь ласка, введіть коректний номер телефону.";
      statusMessage.classList.add("is-error");
      return;
    }

    const data = {
      name,
      phone,
      page: window.location.href,
    };

    try {
      submitButton.disabled = true;
      submitButton.textContent = "Надсилаємо...";
      statusMessage.textContent = "";
      statusMessage.classList.remove("is-error");

      const response = await fetch("/.netlify/functions/send-telegram", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Помилка надсилання");
      }

      form.reset();

      statusMessage.textContent =
        "Дякуємо! Заявку надіслано. Ми скоро зв’яжемось із вами.";

      submitButton.textContent = "Заявку надіслано";

      setTimeout(function () {
        submitButton.textContent = "Надіслати заявку";
      }, 2500);
    } catch (error) {
      statusMessage.textContent =
        "Не вдалося надіслати заявку. Спробуйте ще раз або зателефонуйте нам.";
      statusMessage.classList.add("is-error");

      submitButton.textContent = "Надіслати заявку";
    } finally {
      submitButton.disabled = false;
    }
  });
}