import { ShoppingCart } from "lucide-react";
import type { ItemCardapio } from "../data/menu";
import { whatsappLink } from "../lib/whatsapp";

export function MenuCard({ nome, preco, descricao, etiqueta, destaque, info, Icone, imagem }: ItemCardapio) {
  const mensagem = `Olá, Maicon! Vi a demo do Colono Burger e cliquei em pedir o ${nome}. Quero um site assim para o meu negócio.`;

  return (
    <article className="flex flex-col rounded-3xl bg-surface p-5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10 sm:p-6">
      <div className="relative">
        <img
          src={imagem}
          alt={nome}
          width={684}
          height={384}
          loading="lazy"
          decoding="async"
          className="aspect-video w-full rounded-xl object-cover"
        />
        <span
          className={`absolute top-3 left-3 rounded-full px-3 py-1 font-label text-[10px] font-semibold uppercase tracking-wider ${
            destaque ? "bg-primary text-on-primary" : "bg-background/80 text-text-secondary backdrop-blur"
          }`}
        >
          {etiqueta}
        </span>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <h3 className="font-display text-xl font-semibold text-heading">{nome}</h3>
        <p className="shrink-0 font-label text-xl font-bold text-accent">{preco}</p>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-text-secondary">{descricao}</p>

      <div className="mt-auto flex items-center justify-between pt-6">
        <span className="flex items-center gap-1.5 font-label text-xs text-text-tertiary">
          <Icone className="size-4 text-primary" aria-hidden="true" />
          {info}
        </span>
        <a
          href={whatsappLink(mensagem)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pedir ${nome} no WhatsApp`}
          className="flex items-center gap-2 rounded-xl bg-surface-alt px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-on-primary"
        >
          <ShoppingCart className="size-4" aria-hidden="true" />
          Pedir
        </a>
      </div>
    </article>
  );
}