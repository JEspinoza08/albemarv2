import { motion } from "framer-motion";
import family from "@/assets/lifestyle-family.jpg";
import sunset from "@/assets/gallery-sunset.jpg";
import children from "@/assets/gallery-children.jpg";
import terrace from "@/assets/gallery-terrace.jpg";
import olive from "@/assets/gallery-olive.jpg";

const tiles = [
  { src: family, span: "lg:row-span-2", alt: "Familia entre olivos" },
  { src: sunset, span: "", alt: "Atardecer en el valle" },
  { src: terrace, span: "lg:col-span-2", alt: "Desayuno con vista" },
  { src: children, span: "", alt: "Niños jugando en el jardín" },
  { src: olive, span: "", alt: "Rama de olivo" },
];

export function Lifestyle() {
  return (
    <section id="experiencia" className="relative bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-olive">Experiencia de vida</span>
            <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
              Más que un terreno, construye el futuro de tu familia
            </h2>
          </div>
          <p className="text-muted-foreground lg:text-right">
            Mañanas con neblina entre olivos, tardes de mate frente a los cerros, atardeceres
            dorados que se quedan en la memoria. La vida campestre te espera.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:auto-rows-[240px]">
          {tiles.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className={`group relative overflow-hidden rounded-3xl shadow-soft ${t.span}`}
            >
              <img
                src={t.src}
                alt={t.alt}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Lifestyle;
