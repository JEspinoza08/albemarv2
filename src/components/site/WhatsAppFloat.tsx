import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/site";

export function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Contactar por WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full bg-whatsapp px-4 py-4 text-cream shadow-glow transition-all hover:scale-105 sm:bottom-8 sm:right-8"
    >
      <span className="relative grid place-items-center">
        <span className="absolute inset-0 -m-2 animate-ping rounded-full bg-whatsapp/40" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="hidden pr-2 text-sm font-medium sm:block">Escríbenos</span>
    </a>
  );
}

export default WhatsAppFloat;
