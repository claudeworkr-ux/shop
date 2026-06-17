import { NextRequest, NextResponse } from "next/server";

function generateOrderId() {
  return `NOIR-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
}

function formatOrderMessage(order: {
  name: string;
  phone: string;
  city: string;
  address: string;
  delivery: string;
  payment: string;
  comment: string;
  items: Array<{ name: string; color: string; size: string; qty: number; price: number }>;
  total: number;
  orderId: string;
}) {
  const deliveryLabels: Record<string, string> = {
    np_branch: "Нова Пошта (відділення/поштомат)",
    np_courier: "Нова Пошта (кур'єр)",
    ukrposhta: "Укрпошта",
    justin: "Justin",
  };
  const paymentLabels: Record<string, string> = {
    card: "Карткою онлайн (LiqPay/Monobank)",
    cod: "Накладний платіж",
    privat: "ПриватБанк / Monobank (реквізити)",
  };

  const itemsText = order.items
    .map((i) => `  • ${i.name} (${i.color}, ${i.size}) × ${i.qty} — ${i.price * i.qty} ₴`)
    .join("\n");

  return `🛍 <b>НОВЕ ЗАМОВЛЕННЯ ${order.orderId}</b>

👤 <b>${order.name}</b>
📞 ${order.phone}

📍 ${order.city}
🏠 ${order.address}
🚚 ${deliveryLabels[order.delivery] ?? order.delivery}
💳 ${paymentLabels[order.payment] ?? order.payment}

<b>Товари:</b>
${itemsText}

💰 <b>Сума: ${order.total} ₴</b>${order.comment ? `\n\n💬 ${order.comment}` : ""}`;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const orderId = generateOrderId();
  const orderData = { ...body, orderId };

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (token && chatId) {
    try {
      await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: formatOrderMessage(orderData),
          parse_mode: "HTML",
        }),
      });
    } catch {
      // Telegram notification failed — order is still saved
    }
  }

  return NextResponse.json({ success: true, orderId });
}
