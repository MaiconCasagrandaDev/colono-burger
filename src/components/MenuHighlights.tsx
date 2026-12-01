import { Bike } from "lucide-react";
import { menu } from "../data/menu";
import { whatsappLink } from "../lib/whatsapp";
import { MenuCard } from "./MenuCard";
import { SectionHeading } from "./SectionHeading";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function MenuHighlights() {
  return (
    <section id="cardapio" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <SectionHeading
          subtitulo="Seleção artesanal"
          titulo="Destaques do Cardápio"
          descricao="Carnes nobres com corte especial da Serra, queijos de pequenos produtores de Bento Gonçalves e pães de fermentação natural."
        />

        <span className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-label text-xs text-text-secondary">
          <Bike className="size-4 text-primary" aria-hidden="true" />
          Retirada e delivery
        </span>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {menu.map((item) => (
          <MenuCard key={item.nome} {...item} />
        ))}
      </div>

      <div className="mt-12 flex flex-col items-center gap-6 rounded-3xl bg-surface p-6 text-center ring-1 ring-primary/10 sm:p-8 md:flex-row md:justify-between md:text-left">
        <div>
          <h3 className="font-display text-xl font-semibold text-heading sm:text-2xl">
            Quer montar seu pedido personalizado?
          </h3>
          <p className="mt-2 text-text-secondary">
            Peça adicionais de bacon, ponto especial da carne ou opções para sua família via WhatsApp.
          </p>
        </div>

        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary shadow-[0_4px_20px_rgba(255,119,0,0.4)] transition-colors hover:bg-primary-hover md:w-auto"
        >
          <WhatsAppIcon className="size-5" />
          Abrir conversa direta
        </a>
      </div>
    </section>
  );
}