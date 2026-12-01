import { Flame, MapPin } from "lucide-react";
import { business, navLinks } from "../data/business";
import { whatsappLink } from "../lib/whatsapp";

const PORTFOLIO_URL = "https://portifolio-maicon-sepia.vercel.app";

const linkClasse = "text-text-secondary transition-colors hover:text-primary";

export function Footer() {
  const ano = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-6xl px-5 py-12 text-center">
        <a href="#inicio" className="inline-flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg border border-border bg-surface">
            <Flame className="size-5 text-primary" aria-hidden="true" />
          </span>
          <span className="font-display text-xl font-extrabold tracking-tight text-heading">
            COLONO<span className="text-primary">BURGER</span>
          </span>
        </a>

        <p className="mx-auto mt-4 max-w-md text-sm text-text-secondary">
          Hamburgueria na brasa feita com paixão, produtos coloniais autênticos e carnes nobres em{" "}
          {business.cidade}.
        </p>

        <nav aria-label="Rodapé" className="mt-6">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 font-label text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClasse}>
                  {link.rotulo}
                </a>
              </li>
            ))}
            <li>
              <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={linkClasse}>
                WhatsApp
              </a>
            </li>
          </ul>
        </nav>

        <a
          href={PORTFOLIO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 font-label text-xs text-text-secondary transition-colors hover:border-primary/60"
        >
          Site de demonstração criado por
          <span className="font-semibold text-primary">Maicon Casagranda</span>
        </a>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-5 py-6 font-label text-xs text-text-tertiary sm:flex-row sm:justify-between">
          <span className="flex items-center gap-1.5">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            {business.cidade}
          </span>
          <span>© {ano} Colono Burger · Marca fictícia</span>
        </div>
      </div>
    </footer>
  );
}