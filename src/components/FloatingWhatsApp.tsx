import { MessageCircle } from "lucide-react";
import { SITE, waLink } from "../lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={waLink("Hello Zaheer Electronics, I would like to place a wholesale order.")}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp ${SITE.whatsappDisplay}`}
      className="fixed bottom-6 right-6 z-50 group"
    >
      <span className="absolute inset-0 rounded-full bg-emerald-400/40 animate-pulse-glow" />
      <span className="relative flex items-center gap-3 rounded-full bg-emerald-500 text-white pl-4 pr-5 py-3.5 font-semibold shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] hover:bg-emerald-400 transition-colors">
        <MessageCircle className="size-5" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </span>
    </a>
  );
}
