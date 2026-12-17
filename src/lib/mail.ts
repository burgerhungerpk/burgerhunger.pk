import nodemailer from "nodemailer";
import { contactInboxEmail } from "@/data/contact";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing ${name}`);
  }
  return value;
}

export function getMailConfig() {
  const user = requireEnv("GMAIL_USER");
  const pass = requireEnv("GMAIL_APP_PASSWORD");
  const to = process.env.CONTACT_TO_EMAIL?.trim() || contactInboxEmail;

  return {
    user,
    pass,
    to,
    from: `Burger Hunger <${user}>`,
  };
}

export function createGmailTransporter() {
  const { user, pass } = getMailConfig();

  return nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
}
