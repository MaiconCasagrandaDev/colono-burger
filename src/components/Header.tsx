import { MapPin } from "lucide-react";
import { business, navLinks } from "../data/business";
import { whatsappLink } from "../lib/whatsapp";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <div className="flex items-center gap-3">
          <a href="#inicio" className="font-display text-xl font-extrabold tracking-tight text-heading">
            COLONO<span className="text-primary">BURGER</span>
          </a>
          <span className="hidden items-center gap-1 rounded-full border border-border bg-surface px-3 py-1 font-label text-xs text-text-secondary sm:flex">
            <MapPin className="size-3.5 text-primary" aria-hidden="true" />
            {business.cidade}
          </span>
        </div>

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 font-label text-sm font-medium text-text-secondary transition-colors hover:bg-surface-alt hover:text-heading"
                >
                  {link.rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Pedir no WhatsApp"
          className="flex items-center gap-2 rounded-full bg-primary p-2.5 text-sm font-semibold text-on-primary transition-colors hover:bg-primary-hover sm:px-4 sm:py-2"
        >
          <WhatsAppIcon className="size-5" />
          <span className="hidden sm:inline">Pedir no WhatsApp</span>
        </a>
      </div>
    </header>
  );
}