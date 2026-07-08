import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { WHATSAPP_URL } from "../constants";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=640&q=80";

const PRODUCTS = [
  {
    name: "Macarons Franceses",
    description:
      "Delicadas casquinhas de amêndoas com recheios de pistache, framboesa e baunilha de Madagascar. Crocantes por fora, macios por dentro.",
    price: "R$ 48",
    unit: "caixa c/ 6",
    image:
      "https://images.unsplash.com/photo-1558326567-98ae2405596b?auto=format&fit=crop&w=640&q=80",
    alt: "Macarons artesanais em tons pastéis de rosa, lilás, verde e amarelo empilhados",
  },
  {
    name: "Bombons Artesanais",
    description:
      "Chocolate belga 70% com ganaches de caramelo salgado, maracujá e avelã torrada. Finalizados à mão com pó de ouro comestível.",
    price: "R$ 62",
    unit: "caixa c/ 9",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=640&q=80",
    alt: "Bandeja de bombons e trufas de chocolate belga finalizados à mão",
  },
  {
    name: "Tortas Finas",
    description:
      "Camadas de mousse aveludada, biscuit úmido e frutas frescas da estação. A sobremesa que transforma qualquer ocasião em celebração.",
    price: "R$ 145",
    unit: "serve 12 fatias",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=640&q=80",
    alt: "Fatia de torta fina coberta com framboesas frescas servida em prato escuro",
  },
  {
    name: "Brigadeiros Gourmet",
    description:
      "Receita clássica elevada: chocolate nobre, creme de leite fresco e coberturas especiais como pistache, café e frutas vermelhas.",
    price: "R$ 36",
    unit: "caixa c/ 12",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?auto=format&fit=crop&w=640&q=80",
    alt: "Doces de chocolate gourmet decorados com frutas vermelhas",
  },
  {
    name: "Brownies Recheados",
    description:
      "Massa densa de chocolate meio amargo com recheios cremosos de Ninho, Nutella ou doce de leite. Casquinha crocante irresistível.",
    price: "R$ 16",
    unit: "unidade",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=640&q=80",
    alt: "Brownies de chocolate empilhados com recheio cremoso",
  },
  {
    name: "Bolo de Pote",
    description:
      "Camadas generosas de bolo úmido e cremes artesanais no potinho: prestígio, leite ninho com morango e chocolate com maracujá.",
    price: "R$ 15",
    unit: "unidade",
    image:
      "https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=640&q=80",
    alt: "Sobremesa em camadas servida em pote de vidro com colher",
  },
  {
    name: "Cupcakes Decorados",
    description:
      "Massa amanteigada com coberturas de buttercream em sabores e cores personalizados. Perfeitos para festas e lembrancinhas.",
    price: "R$ 42",
    unit: "caixa c/ 6",
    image:
      "https://images.unsplash.com/photo-1426869884541-df7117556757?auto=format&fit=crop&w=640&q=80",
    alt: "Cupcake decorado com cobertura cremosa e frutas",
  },
  {
    name: "Cookies Recheados",
    description:
      "Cookies grandes com bordas crocantes e centro macio, recheados com chocolate belga, avelã ou doce de leite com flor de sal.",
    price: "R$ 38",
    unit: "caixa c/ 6",
    image:
      "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=640&q=80",
    alt: "Cookies com gotas de chocolate empilhados",
  },
];

function ProductCard({ product, index }) {
  const { name, description, price, unit, image, alt } = product;

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.55,
        delay: Math.min(index, 2) * 0.12,
        ease: "easeOut",
      }}
      className="group flex w-[85%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-300 hover:scale-[1.02] hover:shadow-xl sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]"
    >
      <div className="aspect-4/3 overflow-hidden">
        <img
          src={image}
          alt={alt}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_IMAGE;
          }}
          className="size-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-serif text-2xl font-semibold">{name}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-cacao-800/70">
          {description}
        </p>
        <div className="mt-6 flex items-end justify-between border-t border-stone-100 pt-5">
          <div>
            <p className="font-serif text-2xl font-semibold text-gold-600">{price}</p>
            <p className="text-xs text-cacao-800/50">{unit}</p>
          </div>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl border border-gold-500/40 px-4 py-2 text-sm font-semibold text-gold-700 transition-colors hover:bg-gold-500 hover:text-cacao-950"
          >
            Pedir
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function Products() {
  const trackRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const updateArrows = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanPrev(track.scrollLeft > 8);
    setCanNext(track.scrollLeft < track.scrollWidth - track.clientWidth - 8);
  }, []);

  useEffect(() => {
    updateArrows();
    window.addEventListener("resize", updateArrows);
    return () => window.removeEventListener("resize", updateArrows);
  }, [updateArrows]);

  const scrollByCards = (direction) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: direction * track.clientWidth * 0.9, behavior: "smooth" });
  };

  const arrowClasses =
    "absolute top-1/2 z-10 -translate-y-1/2 rounded-full border border-stone-200 bg-white p-3 text-cacao-800 shadow-lg transition-all hover:bg-gold-500 hover:text-cacao-950 disabled:pointer-events-none disabled:opacity-0";

  return (
    <section id="doces" className="bg-stone-100/60 py-20 lg:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
            Nossos doces
          </p>
          <h2 className="mt-3 font-serif text-3xl font-semibold text-balance sm:text-4xl lg:text-5xl">
            Criações que despertam sorrisos
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-cacao-800/70">
            Cada receita é desenvolvida em pequenos lotes, com ingredientes
            nobres e o cuidado de quem faz doce por amor.
          </p>
        </div>

        <div className="relative mt-14">
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            disabled={!canPrev}
            aria-label="Ver doces anteriores"
            className={`${arrowClasses} -left-4 lg:-left-6`}
          >
            <ChevronLeft className="size-5" />
          </button>

          <div
            ref={trackRef}
            onScroll={updateArrows}
            className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PRODUCTS.map((product, index) => (
              <ProductCard key={product.name} product={product} index={index} />
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollByCards(1)}
            disabled={!canNext}
            aria-label="Ver mais doces"
            className={`${arrowClasses} -right-4 lg:-right-6`}
          >
            <ChevronRight className="size-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
