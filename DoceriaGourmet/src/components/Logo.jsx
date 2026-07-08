/**
 * Logomarca da Doce Encanto: selo dourado com cupcake estilizado + wordmark.
 * `light` inverte as cores do texto para uso sobre fundos escuros (rodapé).
 */
function LogoMark({ className }) {
  return (
    <svg
      viewBox="0 0 48 48"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <defs>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#eed27a" />
          <stop offset="55%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#a88422" />
        </linearGradient>
      </defs>

      {/* Selo circular com filete interno */}
      <circle cx="24" cy="24" r="23" fill="url(#logo-gold)" />
      <circle
        cx="24"
        cy="24"
        r="19.5"
        fill="none"
        stroke="#1f130d"
        strokeOpacity="0.25"
        strokeWidth="1"
      />

      {/* Cereja */}
      <circle cx="24" cy="13.2" r="2.4" fill="#7f1d1d" />
      <path
        d="M24 11.2c.6-1.6 1.8-2.4 3.2-2.6"
        fill="none"
        stroke="#1f130d"
        strokeWidth="1.3"
        strokeLinecap="round"
      />

      {/* Cobertura (chantilly) */}
      <path
        d="M14.6 27.5a4.6 4.6 0 0 1 3.4-6.9 6.4 6.4 0 0 1 12 0 4.6 4.6 0 0 1 3.4 6.9Z"
        fill="#1f130d"
      />

      {/* Forminha */}
      <path
        d="M15.4 29.3h17.2l-2.1 8.9a2.4 2.4 0 0 1-2.3 1.8h-8.4a2.4 2.4 0 0 1-2.3-1.8Z"
        fill="#1f130d"
      />
      <g stroke="#d4af37" strokeWidth="1.1" strokeLinecap="round">
        <line x1="20.4" y1="31.4" x2="21" y2="37.6" />
        <line x1="24" y1="31.4" x2="24" y2="37.6" />
        <line x1="27.6" y1="31.4" x2="27" y2="37.6" />
      </g>
    </svg>
  );
}

export default function Logo({ light = false, onClick }) {
  return (
    <a href="#inicio" className="group flex items-center gap-3" onClick={onClick}>
      <LogoMark className="size-10 drop-shadow-sm transition-transform duration-300 group-hover:rotate-6 sm:size-11" />
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-xl font-semibold tracking-tight sm:text-[1.35rem] ${
            light ? "text-stone-50" : "text-cacao-900"
          }`}
        >
          Doce Encanto
        </span>
        <span
          className={`mt-1 text-[0.6rem] font-medium tracking-[0.32em] uppercase ${
            light ? "text-gold-400" : "text-gold-600"
          }`}
        >
          Confeitaria
        </span>
      </span>
    </a>
  );
}
