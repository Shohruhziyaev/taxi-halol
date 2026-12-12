
export async function POST(request: Request) {
  try {
    const { name, phone, car, year, color, plate, message } = await request.json();
    if (!name || !phone) {
      return Response.json(
        { error: "Ism va telefon raqami majburiy" },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    if (!token || !chatId) {
      return Response.json(
        { error: "Telegram sozlamalari topilmadi" },
        { status: 500 }
      );
    }

    const text = [
      "🚕 TAXI HALOL — YANGI ARIZA",
      "",
      `👤 Ism: ${name}`,
      `📞 Telefon: ${phone}`,
      `🚘 Avtomobil: ${car || "Ko‘rsatilmagan"}`,
      `📅 Ishlab chiqarilgan yili: ${year || "Ko‘rsatilmagan"}`,
      `🎨 Rangi: ${color || "Ko‘rsatilmagan"}`,
      `🔢 Davlat raqami: ${plate || "Ko‘rsatilmagan"}`,
      `💬 Izoh: ${message || "Yo‘q"}`,
    ].join("\n");

    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      }
    );

    if (!telegramResponse.ok) {
      return Response.json(
        { error: "Telegramga yuborishda xatolik" },
        { status: 502 }
      );
    }

    return Response.json({ success: true });
  } catch {
    return Response.json(
      { error: "Serverda xatolik yuz berdi" },
      { status: 500 }
    );
  }
}
