import { Bike } from "lucide-react";
import { menu } from "../data/menu";
import { MenuCard } from "./MenuCard";
import { SectionHeading } from "./SectionHeading";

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
    </section>
  );
}