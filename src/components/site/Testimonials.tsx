import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
  {
    name: "María & Jorge Salazar",
    role: "Cieneguilla · Proyecto Renacer",
    text: "Compramos nuestro terreno hace dos años y hoy ya construimos nuestra casa de campo. Todo el proceso fue transparente y humano.",
  },
  {
    name: "Carlos Mendoza",
    role: "Inversionista · Valle Verde",
    text: "El asesoramiento fue impecable. Mi terreno se valorizó más del 30% en menos de tres años. Volveré a invertir con Albemar.",
  },
  {
    name: "Familia Quispe",
    role: "Pachacámac · Proyecto Ciénaga",
    text: "Sentimos la confianza desde la primera visita. Hoy nuestros hijos crecen rodeados de naturaleza, justo lo que soñábamos.",
  },
];

export function Testimonials() {
  return (
    <section className="relative bg-secondary/40 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-olive">Testimonios</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
            Historias reales de familias que confiaron en nosotros
          </h2>
        </div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {items.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="relative rounded-3xl bg-card p-8 shadow-soft transition-transform hover:-translate-y-1"
            >
              <Quote className="h-8 w-8 text-olive/30" />
              <blockquote className="mt-4 text-ink/80 leading-relaxed">"{t.text}"</blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <div className="font-display text-lg text-ink">{t.name}</div>
                <div className="text-xs uppercase tracking-widest text-olive">{t.role}</div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
