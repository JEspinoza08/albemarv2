import { MountainSnow, Mail, Phone, MapPin, Instagram, Facebook, Youtube } from "@/components/site/icons";
import { SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-olive text-cream">
                <MountainSnow className="h-5 w-5" />
              </span>
              <div>
                <div className="font-display text-xl">Albemar</div>
                <div className="text-[10px] uppercase tracking-[0.3em] text-cream/60">Bienes Raíces</div>
              </div>
            </div>
            <p className="mt-6 max-w-sm text-sm text-cream/70">
              Inversión inmobiliaria con confianza familiar. Terrenos campestres y casas de
              campo en los valles más exclusivos del Perú.
            </p>
            <div className="mt-6 flex gap-2">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Redes sociales"
                  className="grid h-10 w-10 place-items-center rounded-full border border-cream/15 transition-all hover:bg-olive hover:border-olive"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-sand">Enlaces</div>
            <ul className="mt-4 space-y-2.5 text-sm text-cream/75">
              <li><a href="#proyectos" className="hover:text-sand">Proyectos</a></li>
              <li><a href="#nosotros" className="hover:text-sand">Nosotros</a></li>
              <li><a href="#beneficios" className="hover:text-sand">Beneficios</a></li>
              <li><a href="#experiencia" className="hover:text-sand">Experiencia</a></li>
              <li><a href="#faq" className="hover:text-sand">FAQ</a></li>
              <li><a href="#contacto" className="hover:text-sand">Contacto</a></li>
            </ul>
          </div>

          <div>
            <div className="text-xs uppercase tracking-[0.25em] text-sand">Contacto</div>
            <ul className="mt-4 space-y-3 text-sm text-cream/75">
              <li className="flex gap-2"><Phone className="h-4 w-4 text-olive mt-0.5" />{SITE.phone}</li>
              <li className="flex gap-2"><Mail className="h-4 w-4 text-olive mt-0.5" />{SITE.email}</li>
              <li className="flex gap-2"><MapPin className="h-4 w-4 text-olive mt-0.5" />{SITE.address}</li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <p>Hecho con tierra, sol y confianza familiar.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
