import { motion } from "framer-motion";
import { ShieldCheck, HandshakeIcon, Sparkles, Award } from "lucide-react";
import family from "@/assets/lifestyle-family.jpg";

const items = [
  { icon: ShieldCheck, title: "Legalidad garantizada", text: "Cada terreno cuenta con titulación e independización en regla." },
  { icon: HandshakeIcon, title: "Acompañamiento total", text: "Desde la visita hasta la firma — siempre a tu lado." },
  { icon: Sparkles, title: "Asesoría personalizada", text: "Inversión a tu medida según tus metas familiares." },
  { icon: Award, title: "Experiencia inmobiliaria", text: "Más de una década consolidando proyectos en Lima." },
];

export function About() {
  return (
    <section id="nosotros" className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2 lg:px-10 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src={family}
              alt="Familia caminando entre olivos"
              width={1080}
              height={1600}
              loading="lazy"
              className="h-[560px] w-full object-cover lg:h-[680px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
          </div>
          <div className="glass absolute -bottom-8 -right-4 hidden w-64 rounded-2xl p-5 shadow-soft sm:block">
            <div className="text-xs uppercase tracking-widest text-olive">Desde 2012</div>
            <div className="mt-2 font-display text-2xl leading-tight text-ink">
              Construyendo confianza familiar
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-olive">Sobre nosotros</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
            Terrenos seguros para familias e inversionistas que sueñan en grande
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            En <strong className="text-ink">Albemar Bienes Raíces</strong> ayudamos a familias e
            inversionistas peruanos a encontrar terrenos campestres bien ubicados, con
            documentación impecable y un acompañamiento humano de principio a fin. Creemos en la
            tierra como el mejor refugio para vivir y como el activo más sólido para crecer.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {items.map((it) => (
              <div
                key={it.title}
                className="group rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-soft hover:border-olive/30"
              >
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-olive/10 text-olive transition-colors group-hover:bg-olive group-hover:text-cream">
                  <it.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 font-display text-lg text-ink">{it.title}</div>
                <p className="mt-1 text-sm text-muted-foreground">{it.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default About;
