import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import sunset from "@/assets/gallery-sunset.jpg";
import { waLink } from "@/lib/site";

export function CTABand() {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={sunset} alt="" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/60 to-ink/30" />
      <div className="relative mx-auto flex max-w-7xl flex-col items-start gap-6 px-6 py-20 text-cream lg:flex-row lg:items-center lg:justify-between lg:px-10 lg:py-24">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-sand">Tu próximo capítulo</span>
          <h3 className="mt-3 font-display text-3xl leading-tight sm:text-4xl lg:text-5xl text-balance">
            "Más que un terreno, construye el futuro de tu familia."
          </h3>
        </motion.div>
        <motion.a
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          href={waLink()}
          target="_blank"
          rel="noopener"
          className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-4 text-sm font-medium text-ink shadow-soft transition-all hover:bg-sand hover:scale-[1.02]"
        >
          Habla con un asesor
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </motion.a>
      </div>
    </section>
  );
}

export default CTABand;
