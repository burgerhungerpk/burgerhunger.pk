import { formatRupees } from "@/lib/money";

export const DELIVERY_FEE = 200;

export type OrderMode = "pickup" | "delivery";

export type WhatsAppOrderInput = {
  customerName: string;
  customerPhone: string;
  address: string;
  mode: OrderMode;
  storeName: string;
  storeCity?: string;
  storeAddress?: string;
  lines: Array<{ name: string; qty: number; price: number }>;
  instructions?: string;
  subtotal: number;
};

/** Digits-only international form without +. e.g. 923412786858 */
export function toWhatsAppDigits(phone: string) {
  const digits = phone.replace(/\D/g, "");
  if (digits.startsWith("92")) return digits;
  if (digits.startsWith("0")) return `92${digits.slice(1)}`;
  if (digits.length === 10) return `92${digits}`;
  return digits;
}

export function buildOrderMessage(input: WhatsAppOrderInput) {
  const deliveryFee = input.mode === "delivery" ? DELIVERY_FEE : 0;
  const total = input.subtotal + deliveryFee;
  const phone = input.customerPhone.replace(/\D/g, "") || "—";
  const name = input.customerName.trim() || "—";
  const store =
    [input.storeName.trim(), input.storeCity?.trim()]
      .filter(Boolean)
      .join(" — ") || "—";
  const items = input.lines
    .map(
      (line) =>
        `• ${line.name} x${line.qty} — ${formatRupees(line.price * line.qty)}`,
    )
    .join("\n");

  const lines = [
    "*New Order — Burger Hunger*",
    "",
    `Store: ${store}`,
  ];

  if (input.storeAddress?.trim()) {
    lines.push(`Store Address: ${input.storeAddress.trim()}`);
  }

  lines.push(
    "",
    `Customer Name: ${name}`,
    `Customer Number: +92 ${phone}`,
    input.mode === "delivery"
      ? `Delivery Address: ${input.address.trim() || "—"}`
      : "Fulfillment: Pickup",
    "",
    "Items:",
    items || "• (none)",
    "",
    `Mode: ${input.mode === "delivery" ? "Delivery" : "Pickup"}`,
  );

  if (input.instructions?.trim()) {
    lines.push(`Instructions: ${input.instructions.trim()}`);
  }

  lines.push("", `Subtotal: ${formatRupees(input.subtotal)}`);

  if (input.mode === "delivery") {
    lines.push(`Delivery: ${formatRupees(DELIVERY_FEE)}`);
  }

  lines.push(`Total: ${formatRupees(total)}`);

  return lines.join("\n");
}

export function buildWhatsAppOrderUrl(
  businessHrefOrDigits: string,
  input: WhatsAppOrderInput,
) {
  const digits = toWhatsAppDigits(
    businessHrefOrDigits.includes("wa.me/")
      ? businessHrefOrDigits.split("wa.me/")[1]?.split(/[?/]/)[0] ??
          businessHrefOrDigits
      : businessHrefOrDigits,
  );
  const text = encodeURIComponent(buildOrderMessage(input));
  return `https://wa.me/${digits}?text=${text}`;
}
