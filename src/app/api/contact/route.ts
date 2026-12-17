import { contactTopics } from "@/data/contact";
import { createGmailTransporter, getMailConfig } from "@/lib/mail";

type ContactPayload = {
  name?: unknown;
  phone?: unknown;
  email?: unknown;
  topic?: unknown;
  orderId?: unknown;
  message?: unknown;
};

function asTrimmedString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function escapeHeader(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = asTrimmedString(body.name, 80);
  const phone = asTrimmedString(body.phone, 10).replace(/\D/g, "").slice(0, 10);
  const email = asTrimmedString(body.email, 120);
  const topic = asTrimmedString(body.topic, 40);
  const orderId = asTrimmedString(body.orderId, 60);
  const message = asTrimmedString(body.message, 4000);

  if (!name || !phone || !message) {
    return Response.json(
      { error: "Please fill in your name, phone number, and message." },
      { status: 400 },
    );
  }

  if (phone.length < 10) {
    return Response.json(
      { error: "Please enter a valid 10-digit mobile number." },
      { status: 400 },
    );
  }

  if (email && !isValidEmail(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  const topicLabel =
    contactTopics.find((item) => item.id === topic)?.label ?? "Other";

  try {
    const { to, from } = getMailConfig();
    const transporter = createGmailTransporter();

    const text = [
      `Name: ${name}`,
      `Phone: +92 ${phone}`,
      email ? `Email: ${email}` : null,
      `Topic: ${topicLabel}`,
      orderId ? `Order ID: ${orderId}` : null,
      "",
      "Message:",
      message,
    ]
      .filter((line) => line !== null)
      .join("\n");

    await transporter.sendMail({
      from,
      to,
      replyTo: email || undefined,
      subject: escapeHeader(`Burger Hunger contact: ${topicLabel}`),
      text,
    });

    return Response.json({ ok: true });
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json(
      { error: "Could not send your message. Please try again or call us." },
      { status: 502 },
    );
  }
}
