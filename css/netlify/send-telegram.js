export async function handler(event) {
  if (event.httpMethod !== "POST") {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: "Method Not Allowed" }),
    };
  }

  try {
    const { name, phone, page } = JSON.parse(event.body);

    if (!name || !phone) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          message: "Ім’я та телефон обов’язкові",
        }),
      };
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return {
        statusCode: 500,
        body: JSON.stringify({
          message: "Telegram налаштування відсутні",
        }),
      };
    }

    const text = `
🦘 Нова заявка з сайту «Кенгуру»

👤 Ім’я: ${name}
📞 Телефон: ${phone}

🌐 Сторінка: ${page || "Не вказано"}
    `;

    const telegramUrl = `https://api.telegram.org/bot${token}/sendMessage`;

    const response = await fetch(telegramUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        chat_id: chatId,
        text,
      }),
    });

    if (!response.ok) {
      throw new Error("Telegram error");
    }

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "Заявку надіслано",
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        message: "Помилка сервера",
      }),
    };
  }
}