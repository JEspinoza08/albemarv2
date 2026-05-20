import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "¿Los terrenos cuentan con título de propiedad?",
    a: "Sí. Todos nuestros lotes están independizados e inscritos en SUNARP. Entregamos minuta y escritura pública notarial.",
  },
  {
    q: "¿Puedo financiar mi terreno?",
    a: "Ofrecemos financiamiento directo hasta 36 meses con una cuota inicial accesible, sin intermediarios bancarios.",
  },
  {
    q: "¿Pueden ayudarme a construir después?",
    a: "Sí. Tenemos aliados arquitectos y constructores con experiencia en zonas campestres que pueden asesorarte.",
  },
  {
    q: "¿Cómo agendo una visita al terreno?",
    a: "Escríbenos por WhatsApp o llena el formulario. Coordinamos transporte gratuito desde puntos de Lima.",
  },
  {
    q: "¿Qué pasa con los servicios básicos?",
    a: "Los proyectos cuentan con factibilidad o instalación de luz, agua y vías afirmadas. Cada proyecto especifica su estado.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-olive">Preguntas frecuentes</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
            Todo lo que necesitas saber antes de invertir
          </h2>
        </div>

        <div className="mt-14 space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={f.q}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="overflow-hidden rounded-2xl border border-border bg-card"
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/40"
                >
                  <span className="font-display text-lg text-ink">{f.q}</span>
                  <ChevronDown
                    className={`h-5 w-5 text-olive transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-400 ${
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default FAQ;
