import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, MountainSnow } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

const links = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacto", label: "Contacto" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream/85 backdrop-blur-md shadow-[0_4px_24px_-12px_rgba(0,0,0,0.15)] border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
        <a href="#top" className="flex items-center gap-2.5">
          <span
            className={`grid h-10 w-10 place-items-center rounded-full transition-colors ${
              scrolled ? "bg-olive text-cream" : "bg-cream/15 text-cream backdrop-blur"
            }`}
          >
            <MountainSnow className="h-5 w-5" />
          </span>
          <span
            className={`font-display text-lg leading-tight transition-colors ${
              scrolled ? "text-ink" : "text-cream"
            }`}
          >
            Albemar
            <span className={`block text-[10px] tracking-[0.25em] uppercase ${scrolled ? "text-olive" : "text-cream/80"}`}>
              Bienes Raíces
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`text-sm font-medium transition-colors hover:text-olive ${
                scrolled ? "text-ink/80" : "text-cream/90"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-olive px-5 py-2.5 text-sm font-medium text-cream shadow-soft transition-all hover:bg-olive-deep hover:scale-[1.02]"
          >
            WhatsApp
          </a>
        </div>

        <button
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
          className={`lg:hidden grid h-10 w-10 place-items-center rounded-full ${
            scrolled ? "bg-olive text-cream" : "bg-cream/20 text-cream"
          }`}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden bg-cream/95 backdrop-blur-md border-t border-border"
        >
          <div className="flex flex-col px-6 py-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 text-ink/80 border-b border-border/50 last:border-0"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener"
              className="mt-4 inline-flex justify-center rounded-full bg-olive px-5 py-3 text-sm font-medium text-cream"
            >
              Contactar por WhatsApp
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}

export default Navbar;
