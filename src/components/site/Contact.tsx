import { motion } from "framer-motion";
import { useState } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import { waLink } from "@/lib/site";

export function Contact() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", project: "", message: "" });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = `Hola Albemar, soy ${form.name} (${form.phone}). Me interesa: ${form.project}. ${form.message}`;
    window.open(waLink(msg), "_blank");
    setSent(true);
  };

  return (
    <section id="contacto" className="relative overflow-hidden bg-ink py-24 lg:py-32 text-cream">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-olive/20 blur-3xl" />
        <div className="absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-earth/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-sand">Contacto</span>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl text-balance">
            Da el primer paso hacia tu nuevo refugio
          </h2>
          <p className="mt-5 max-w-md text-cream/75">
            Déjanos tus datos y un asesor se pondrá en contacto contigo en menos de 24 horas.
            También puedes escribirnos directamente por WhatsApp.
          </p>
          <div className="mt-10 glass-dark rounded-2xl p-6">
            <div className="font-display text-2xl text-sand">Atención humana</div>
            <p className="mt-2 text-sm text-cream/70">
              Sin call centers, sin esperas. Te responde un asesor real.
            </p>
          </div>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          onSubmit={submit}
          className="glass-dark rounded-3xl p-8 lg:p-10"
        >
          <div className="grid gap-5">
            <Field label="Nombre completo" required>
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="input"
                placeholder="Tu nombre"
              />
            </Field>
            <Field label="Teléfono" required>
              <input
                required
                type="tel"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="input"
                placeholder="+51 999 999 999"
              />
            </Field>
            <Field label="Proyecto de interés">
              <select
                value={form.project}
                onChange={(e) => setForm({ ...form, project: e.target.value })}
                className="input"
              >
                <option value="">Selecciona…</option>
                <option>Proyecto Renacer</option>
                <option>Proyecto Ciénaga</option>
                <option>Valle Verde</option>
                <option>Oasis Campestre</option>
                <option>Asesoría general</option>
              </select>
            </Field>
            <Field label="Mensaje">
              <textarea
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="input resize-none"
                placeholder="Cuéntanos qué estás buscando…"
              />
            </Field>

            <button
              type="submit"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-cream px-6 py-4 font-medium text-ink transition-all hover:bg-sand hover:scale-[1.01]"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4 text-olive" /> Enviado — te contactaremos pronto
                </>
              ) : (
                <>
                  Enviar mensaje
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </div>
        </motion.form>
      </div>

      <style>{`
        .input {
          width: 100%;
          background: color-mix(in oklab, white 6%, transparent);
          border: 1px solid color-mix(in oklab, white 14%, transparent);
          color: var(--cream);
          border-radius: 14px;
          padding: 14px 16px;
          font-size: 14px;
          outline: none;
          transition: border-color .2s, background .2s;
        }
        .input::placeholder { color: color-mix(in oklab, white 45%, transparent); }
        .input:focus { border-color: var(--olive); background: color-mix(in oklab, white 10%, transparent); }
        .input option { color: var(--ink); }
      `}</style>
    </section>
  );
}

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs uppercase tracking-widest text-cream/60">
        {label} {required && <span className="text-sand">*</span>}
      </span>
      {children}
    </label>
  );
}

export default Contact;
