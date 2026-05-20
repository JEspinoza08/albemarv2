import { motion } from "framer-motion";
import { MapPin, Phone, Mail } from "lucide-react";
import { SITE } from "@/lib/site";

export function MapSection() {
  return (
    <section className="relative bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] text-olive">Encuéntranos</span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
              Visítanos en Cieneguilla o donde te encuentres
            </h2>
            <p className="mt-5 text-muted-foreground">
              Coordina una visita guiada a nuestros proyectos. Transporte gratuito desde
              puntos seleccionados de Lima Metropolitana.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: MapPin, text: SITE.address },
                { icon: Phone, text: SITE.phone },
                { icon: Mail, text: SITE.email },
              ].map((i) => (
                <li key={i.text} className="flex items-start gap-3 text-ink/80">
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-olive/10 text-olive">
                    <i.icon className="h-4 w-4" />
                  </span>
                  <span className="pt-2 text-sm">{i.text}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl shadow-soft"
          >
            <iframe
              title="Mapa Cieneguilla"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-76.85%2C-12.15%2C-76.75%2C-12.05&amp;layer=mapnik&amp;marker=-12.105%2C-76.8"
              className="h-[420px] w-full border-0 grayscale-[20%] contrast-105"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default MapSection;
