// Update these two values to point at your real WhatsApp number / email handler.
// Use international format without "+" or spaces, e.g. 60123456789
export const WHATSAPP_NUMBER = "601133400475";
export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi Reiki Consulting, I'd like to learn more about your AI training and consulting.";

export const buildWhatsAppUrl = (message: string = WHATSAPP_DEFAULT_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

// Prototype flag: set to false to hide the Recent Trainings section and nav link.
export const SHOW_RECENT_TRAININGS = true;
