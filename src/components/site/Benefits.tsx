import { motion } from "framer-motion";
import { Sun, TrendingUp, FileCheck2, CarFront, Trees, PhoneCall } from "lucide-react";

const benefits = [
  { icon: Sun, title: "Excelente clima", text: "Sol durante todo el año y aire puro de valle." },
  { icon: TrendingUp, title: "Alta valorización", text: "Plusvalía sostenida proyectada al 22% anual." },
  { icon: FileCheck2, title: "Documentación segura", text: "Partidas registrales y minutas notariadas." },
  { icon: CarFront, title: "Acceso vehicular", text: "Vías afirmadas y entrada directa a tu lote." },
  { icon: Trees, title: "Espacios amplios", text: "Lotes desde 500 m² rodeados de naturaleza." },
  { icon: PhoneCall, title: "Contacto directo", text: "Atención humana, sin intermediarios." },
];

export function Benefits() {
  return (
    <section id="beneficios" className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs uppercase tracking-[0.3em] text-olive">Beneficios</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
            Lo que hace única a una inversión Albemar
          </h2>
          <p className="mt-5 text-muted-foreground">
            Cada proyecto está pensado para entregarte tranquilidad hoy y rentabilidad mañana.
          </p>
        </div>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:shadow-soft hover:border-olive/40"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-olive/5 transition-all duration-500 group-hover:scale-150 group-hover:bg-olive/10" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-olive text-cream shadow-soft">
                  <b.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl text-ink">{b.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{b.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Benefits;
