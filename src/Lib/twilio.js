import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function sendWhatsApp(to, message) {
  try {
    const res = await client.messages.create({
      from: process.env.TWILIO_WHATSAPP_NUMBER,
      to: `whatsapp:${to}`,
      body: message,
    });

    console.log("WhatsApp sent:", res.sid);
    return true;
  } catch (error) {
    console.error("WhatsApp Error:", error);
    return false;
  }
}