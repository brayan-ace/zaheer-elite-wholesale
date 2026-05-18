import { useEffect, useState } from "react";
import { Menu, X, MessageCircle } from "lucide-react";
import { Logo } from "./Logo";
import { SITE, waLink } from "../lib/site";

const links = [
  { href: "#products", label: "Products" },
  { href: "#categories", label: "Categories" },
  { href: "#wholesale", label: "Wholesale" },
  { href: "#services", label: "Services" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={
        "fixed top-0 inset-x-0 z-50 transition-all duration-500 " +
        (scrolled
          ? "py-2 backdrop-blur-xl bg-background/70 border-b border-white/10"
          : "py-4 bg-transparent")
      }
    >
      <nav className="max-w-7xl mx-auto px-5 lg:px-8 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Logo className="h-10 md:h-12" />
        </a>

        <ul className="hidden lg:flex items-center gap-9 text-sm font-medium text-white/80">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative hover:text-white transition-colors after:content-[''] after:absolute after:-bottom-1.5 after:left-0 after:w-0 after:h-px after:bg-primary after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={waLink("Hello Zaheer Electronics, I would like a wholesale inquiry.")}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-white glow-blue hover:scale-[1.03] transition-transform"
          >
            <MessageCircle className="size-4" />
            WhatsApp Us
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden p-2 text-white"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden glass mx-5 mt-3 rounded-2xl p-5">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  onClick={() => setOpen(false)}
                  href={l.href}
                  className="block text-white/85 text-base"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <a
              href={waLink("Hello Zaheer Electronics, I would like a wholesale inquiry.")}
              target="_blank"
              rel="noreferrer"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="size-4" />
              WhatsApp {SITE.whatsappDisplay}
            </a>
          </ul>
        </div>
      )}
    </header>
  );
}
