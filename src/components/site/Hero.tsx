import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, Play } from "lucide-react";
import heroImg from "@/assets/hero-valley.jpg";
import { waLink } from "@/lib/site";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Valle de Cieneguilla al atardecer"
        width={1920}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover scale-105 motion-safe:animate-[float-slow_18s_ease-in-out_infinite]"
      />
      <div className="absolute inset-0 hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/30 via-transparent to-ink/60" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-6 pt-32 pb-20 lg:px-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="glass-dark inline-flex w-fit items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-cream"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-olive" /> Cieneguilla · Lima · Perú
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] text-cream text-balance sm:text-6xl lg:text-7xl"
        >
          Invierte hoy en el <em className="not-italic text-sand">terreno</em> de tus sueños
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
          className="mt-6 max-w-xl text-base text-cream/85 sm:text-lg"
        >
          Descubre espacios diseñados para vivir con tranquilidad, naturaleza y seguridad.
          Terrenos campestres y casas de campo con la confianza de una asesoría familiar.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#proyectos"
            className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-medium text-ink shadow-soft transition-all hover:bg-sand hover:scale-[1.02]"
          >
            Ver proyectos
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener"
            className="group inline-flex items-center gap-2 rounded-full glass-dark px-7 py-3.5 text-sm font-medium text-cream transition-all hover:bg-olive hover:border-olive"
          >
            <MessageCircle className="h-4 w-4" />
            Contactar por WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-16 grid max-w-3xl grid-cols-3 gap-6 border-t border-cream/15 pt-8"
        >
          {[
            { k: "+12", v: "Años de experiencia" },
            { k: "+850", v: "Familias felices" },
            { k: "100%", v: "Titulación legal" },
          ].map((s) => (
            <div key={s.v}>
              <div className="font-display text-3xl text-cream sm:text-4xl">{s.k}</div>
              <div className="text-xs uppercase tracking-widest text-cream/70">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-cream/70 text-xs tracking-[0.3em]">
        SCROLL ↓
      </div>
    </section>
  );
}

export default Hero;
