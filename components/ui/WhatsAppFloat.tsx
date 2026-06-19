import { MessageSquare } from "lucide-react";

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919318988252?text=Hi%2C%20I%20need%20a%20quotation%20for%20custom%20machined%20parts."
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send drawing or requirement through WhatsApp"
      className="fixed bottom-4 right-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-md bg-[#128c4a] px-4 text-sm font-black uppercase text-white shadow-lg transition hover:bg-[#0f7a40] md:bottom-6 md:right-6"
    >
      <MessageSquare size={18} aria-hidden="true" />
      Send Drawing
    </a>
  );
}
