import { motion } from "framer-motion";
import { MapPin, Ruler, ArrowUpRight } from "lucide-react";
import renacer from "@/assets/project-renacer.jpg";
import cienaga from "@/assets/project-cienaga.jpg";
import valle from "@/assets/project-valle.jpg";
import oasis from "@/assets/project-oasis.jpg";
import { waLink } from "@/lib/site";

const projects = [
  {
    name: "Proyecto Renacer",
    img: renacer,
    location: "Cieneguilla, Lima",
    size: "Desde 500 m²",
    price: "US$ 38,500",
    perks: ["Luz y agua", "Vía asfaltada", "Áreas verdes"],
  },
  {
    name: "Proyecto Ciénaga",
    img: cienaga,
    location: "Pachacámac, Lima",
    size: "Desde 1,000 m²",
    price: "US$ 52,000",
    perks: ["Vista a los cerros", "Clima cálido", "Titulación"],
  },
  {
    name: "Valle Verde",
    img: valle,
    location: "Mala, Cañete",
    size: "Desde 800 m²",
    price: "US$ 29,900",
    perks: ["Olivos y viñedos", "Acceso 4x4", "Plusvalía alta"],
  },
  {
    name: "Oasis Campestre",
    img: oasis,
    location: "Chilca, Lima sur",
    size: "Desde 1,500 m²",
    price: "US$ 72,000",
    perks: ["Casa club", "Piscina", "Seguridad 24/7"],
  },
];

export function Projects() {
  return (
    <section id="proyectos" className="relative bg-secondary/50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-xs uppercase tracking-[0.3em] text-olive">Proyectos destacados</span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
              Espacios exclusivos para vivir e invertir
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted-foreground">
            Una selección curada de terrenos y casas de campo en los valles más codiciados del
            Perú. Reserva tu visita y conoce tu próximo refugio.
          </p>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {projects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-glow"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={p.img}
                  alt={p.name}
                  width={1280}
                  height={960}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="glass absolute left-4 top-4 rounded-full px-3 py-1 text-[11px] font-medium text-ink">
                  Disponible
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-cream">
                  <div className="flex items-center gap-1.5 text-xs">
                    <MapPin className="h-3.5 w-3.5" /> {p.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Ruler className="h-3.5 w-3.5" /> {p.size}
                  </div>
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-display text-2xl text-ink">{p.name}</h3>
                <div className="mt-1 text-sm text-muted-foreground">
                  Precio desde <span className="font-semibold text-olive">{p.price}</span>
                </div>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.perks.map((perk) => (
                    <li
                      key={perk}
                      className="rounded-full bg-olive/10 px-2.5 py-1 text-[11px] text-olive-deep"
                    >
                      {perk}
                    </li>
                  ))}
                </ul>
                <a
                  href={waLink(`Hola Albemar, quiero información del ${p.name}.`)}
                  target="_blank"
                  rel="noopener"
                  className="mt-6 inline-flex w-full items-center justify-between rounded-full border border-ink/10 bg-ink px-5 py-3 text-sm text-cream transition-all hover:bg-olive"
                >
                  Solicitar información
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
