import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { TrendingUp } from "lucide-react";

export function WhyInvest() {
  const [years, setYears] = useState(5);
  const [initial, setInitial] = useState(35000);
  const rate = 0.18;

  const projection = useMemo(() => {
    return Array.from({ length: years + 1 }, (_, i) => ({
      year: i,
      value: Math.round(initial * Math.pow(1 + rate, i)),
    }));
  }, [years, initial]);

  const max = projection[projection.length - 1].value;
  const points = projection
    .map((p, i) => {
      const x = (i / (projection.length - 1)) * 100;
      const y = 100 - (p.value / max) * 90;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section className="relative bg-cream py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:px-10 lg:gap-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="text-xs uppercase tracking-[0.3em] text-olive">¿Por qué invertir ahora?</span>
          <h2 className="mt-4 font-display text-4xl leading-tight text-ink sm:text-5xl text-balance">
            La tierra siempre gana valor — empieza con poco, cosecha mucho
          </h2>
          <p className="mt-6 text-muted-foreground">
            El sector inmobiliario campestre en Lima crece a doble dígito cada año. Simula la
            valorización estimada de tu terreno y descubre cuánto puede crecer tu inversión.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <div className="flex items-center justify-between text-sm">
                <label className="text-ink/80">Inversión inicial</label>
                <span className="font-display text-olive-deep">
                  US$ {initial.toLocaleString("en-US")}
                </span>
              </div>
              <input
                type="range"
                min={15000}
                max={150000}
                step={1000}
                value={initial}
                onChange={(e) => setInitial(+e.target.value)}
                className="mt-2 w-full accent-olive"
              />
            </div>
            <div>
              <div className="flex items-center justify-between text-sm">
                <label className="text-ink/80">Plazo</label>
                <span className="font-display text-olive-deep">{years} años</span>
              </div>
              <input
                type="range"
                min={1}
                max={15}
                value={years}
                onChange={(e) => setYears(+e.target.value)}
                className="mt-2 w-full accent-olive"
              />
            </div>
          </div>

          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-olive/20 bg-olive/5 p-5">
            <TrendingUp className="h-5 w-5 text-olive" />
            <div>
              <div className="text-xs uppercase tracking-widest text-olive">Valor proyectado</div>
              <div className="font-display text-3xl text-ink">
                US$ {max.toLocaleString("en-US")}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-ink to-olive-deep p-8 text-cream shadow-soft"
        >
          <div className="text-sm uppercase tracking-widest text-sand/80">
            Simulación de valorización
          </div>
          <div className="mt-1 font-display text-2xl">Tasa estimada 18% anual</div>

          <div className="mt-8 aspect-[5/3] w-full">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full">
              <defs>
                <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#d8c89a" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#d8c89a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <polygon points={`0,100 ${points} 100,100`} fill="url(#area)" />
              <polyline
                points={points}
                fill="none"
                stroke="#e8d9a8"
                strokeWidth="0.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {projection.map((p, i) => {
                const x = (i / (projection.length - 1)) * 100;
                const y = 100 - (p.value / max) * 90;
                return <circle key={i} cx={x} cy={y} r="0.9" fill="#fff" />;
              })}
            </svg>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-cream/60 text-xs">Año 0</div>
              <div className="font-display text-lg">${projection[0].value.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-cream/60 text-xs">Año {Math.floor(years / 2)}</div>
              <div className="font-display text-lg">
                ${projection[Math.floor(years / 2)].value.toLocaleString()}
              </div>
            </div>
            <div>
              <div className="text-cream/60 text-xs">Año {years}</div>
              <div className="font-display text-lg text-sand">${max.toLocaleString()}</div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default WhyInvest;
