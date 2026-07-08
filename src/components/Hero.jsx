import { motion } from "framer-motion";
import { ArrowRight, Star, Sparkles } from "lucide-react";
import { WHATSAPP_URL } from "../constants";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1602351447937-745cb720612f?auto=format&fit=crop&w=880&q=80";

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-32 pb-20 lg:pt-44 lg:pb-28">
      {/* Brilho decorativo de fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 right-0 size-[28rem] rounded-full bg-gold-100/60 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Texto */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-gold-500/30 bg-gold-50 px-4 py-1.5 text-xs font-semibold tracking-widest text-gold-700 uppercase">
            <Sparkles className="size-3.5" aria-hidden="true" />
            Confeitaria artesanal
          </p>

          <h1 className="font-serif text-4xl leading-tight font-semibold text-balance sm:text-5xl lg:text-6xl">
            A Arte da Confeitaria em{" "}
            <span className="text-gold-600 italic">Cada Detalhe</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cacao-800/70">
            Doces finos feitos à mão com chocolate belga e ingredientes
            selecionados. Sabor, elegância e afeto em cada mordida — do nosso
            ateliê para os seus momentos mais especiais.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-7 py-4 text-base font-semibold text-cacao-950 shadow-lg shadow-gold-500/25 transition-all hover:-translate-y-0.5 hover:bg-gold-400 hover:shadow-xl"
            >
              Fazer Encomenda
              <ArrowRight
                className="size-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
            <a
              href="#doces"
              className="inline-flex items-center justify-center rounded-xl border border-cacao-900/15 px-7 py-4 text-base font-semibold text-cacao-900 transition-colors hover:border-gold-500 hover:text-gold-600"
            >
              Ver Cardápio
            </a>
          </div>

          <div className="mt-10 flex items-center gap-3 text-sm text-cacao-800/60">
            <span className="flex text-gold-500" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <p>
              <strong className="font-semibold text-cacao-900">+2.000 clientes</strong>{" "}
              encantados desde 2018
            </p>
          </div>
        </motion.div>

        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] border border-gold-500/30"
          />
          <img
            src={HERO_IMAGE}
            alt="Torta mousse de chocolate belga com cobertura de ganache e pérolas de chocolate"
            fetchPriority="high"
            className="aspect-4/5 w-full rounded-3xl object-cover shadow-2xl sm:aspect-square lg:aspect-4/5"
          />

          {/* Selo flutuante */}
          <div className="absolute -bottom-5 -left-4 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-left-8">
            <p className="font-serif text-2xl font-semibold text-gold-600">100%</p>
            <p className="text-xs font-medium text-cacao-800/70">
              Artesanal, sem conservantes
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
