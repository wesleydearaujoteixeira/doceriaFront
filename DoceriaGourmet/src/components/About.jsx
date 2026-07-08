import { motion } from "framer-motion";
import { Leaf, Award, HeartHandshake } from "lucide-react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=880&q=80";

const DIFFERENTIALS = [
  {
    Icon: Award,
    title: "Chocolate belga",
    text: "Trabalhamos exclusivamente com cacau de origem e chocolate belga premium.",
  },
  {
    Icon: Leaf,
    title: "Sem conservantes",
    text: "Produção diária em pequenos lotes. Frescor real, nada de aditivos artificiais.",
  },
  {
    Icon: HeartHandshake,
    title: "Feito à mão",
    text: "Cada doce é finalizado individualmente, com a atenção que só o artesanal tem.",
  },
];

export default function About() {
  return (
    <section id="sobre" className="py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        {/* Imagem */}
        <motion.div
          initial={{ opacity: 0, x: -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative order-2 lg:order-1"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 rounded-[2rem] border border-gold-500/30"
          />
          <img
            src={ABOUT_IMAGE}
            alt="Confeiteira sorrindo enquanto prepara uma receita no ateliê da Doce Encanto"
            loading="lazy"
            className="aspect-4/3 w-full rounded-3xl object-cover shadow-xl"
          />

          {/* Selo flutuante */}
          <div className="absolute -right-4 -bottom-6 rounded-2xl bg-white px-5 py-4 shadow-xl sm:-right-6">
            <p className="font-serif text-2xl font-semibold text-gold-600">7 anos</p>
            <p className="text-xs font-medium text-cacao-800/70">
              de alta confeitaria artesanal
            </p>
          </div>
        </motion.div>

        {/* Storytelling */}
        <motion.div
          initial={{ opacity: 0, x: 32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="order-1 lg:order-2"
        >
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Nossa essência
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
            Ingredientes nobres, memórias inesquecíveis
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-cacao-800/70">
            A Doce Encanto nasceu em uma cozinha de família, do desejo de
            transformar receitas afetivas em experiências de alta confeitaria.
            Escolhemos cada ingrediente como quem escolhe um presente: chocolate
            belga, baunilha de verdade, frutas frescas — e absolutamente nenhum
            conservante.
          </p>

          <ul className="mt-9 space-y-6">
            {DIFFERENTIALS.map(({ Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-cacao-800/70">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
