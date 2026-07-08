import { Mail, MessageCircle } from "lucide-react";
import Logo from "./Logo.jsx";
import { NAV_LINKS, WHATSAPP_URL } from "../constants";

/* Ícones de marca (removidos do lucide-react v1) como SVG inline */
function InstagramIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="contato" className="bg-cacao-950 text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-3 lg:px-8">
        {/* Marca */}
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-stone-400">
            Confeitaria artesanal de alto padrão. Doces finos para presentear,
            celebrar e se apaixonar.
          </p>
        </div>

        {/* Navegação */}
        <nav aria-label="Links do rodapé">
          <h3 className="text-sm font-semibold tracking-widest text-gold-500 uppercase">
            Navegação
          </h3>
          <ul className="mt-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm transition-colors hover:text-gold-400"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contato */}
        <div>
          <h3 className="text-sm font-semibold tracking-widest text-gold-500 uppercase">
            Contato
          </h3>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm transition-colors hover:text-gold-400"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                (11) 3455-6758
              </a>
            </li>
            <li>
              <a
                href="mailto:contato@doceencanto.com.br"
                className="inline-flex items-center gap-2 text-sm transition-colors hover:text-gold-400"
              >
                <Mail className="size-4" aria-hidden="true" />
                contato@doceencanto.com.br
              </a>
            </li>
          </ul>

          <div className="mt-6 flex gap-3">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram da Doce Encanto"
              className="flex size-10 items-center justify-center rounded-xl bg-white/5 transition-colors hover:bg-gold-500 hover:text-cacao-950"
            >
              <InstagramIcon className="size-5" aria-hidden="true" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook da Doce Encanto"
              className="flex size-10 items-center justify-center rounded-xl bg-white/5 transition-colors hover:bg-gold-500 hover:text-cacao-950"
            >
              <FacebookIcon className="size-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-6 py-6 text-center text-xs text-stone-500 lg:px-8">
          © {new Date().getFullYear()} Doce Encanto Confeitaria Artesanal. Todos
          os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
