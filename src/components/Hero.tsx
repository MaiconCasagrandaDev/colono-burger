import { ArrowRight, Flame, UtensilsCrossed } from "lucide-react";
import { heroStats } from "../data/hero";
import { whatsappLink } from "../lib/whatsapp";
import { FloatingBurger } from "./FloatingBurger";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Hero() {
  return (
    <section id="inicio" className="mx-auto max-w-6xl overflow-hidden px-5 pt-10 pb-16 text-center sm:pt-16">
      <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-1.5 font-label text-[10px] font-medium uppercase tracking-widest text-accent sm:text-xs">
        <Flame className="size-3.5 text-primary" aria-hidden="true" />
        Autêntico da Serra Gaúcha<span className="hidden sm:inline"> • Bento Gonçalves</span>
      </span>

      <h1 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl leading-tight font-extrabold tracking-tight text-heading sm:text-5xl lg:text-[3.5rem]">
        O Verdadeiro Hambúrguer Gourmet da{" "}
        <span className="text-primary-light">Serra Gaúcha</span>
      </h1>

      <p className="mx-auto mt-5 max-w-xl text-base text-text-secondary sm:text-lg">
        Sabor rústico, carne nobre grelhada no calor da brasa, bacon colonial crocante e queijo
        serrano derretido com perfeição artesanal.
      </p>

      <div className="mt-8 sm:mt-12">
        <FloatingBurger />
      </div>

      <div className="mt-8 flex flex-col gap-3 sm:mt-12 sm:flex-row sm:justify-center">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-on-primary shadow-[0_4px_20px_rgba(255,119,0,0.4)] transition-colors hover:bg-primary-hover"
        >
          <WhatsAppIcon className="size-5" />
          Pedir no WhatsApp
          <ArrowRight className="size-4" aria-hidden="true" />
        </a>
        <a
          href="#cardapio"
          className="flex items-center justify-center gap-2 rounded-xl border border-border bg-surface-alt px-6 py-3.5 text-sm font-semibold text-heading transition-colors hover:border-accent/40"
        >
          <UtensilsCrossed className="size-4 text-primary-light" aria-hidden="true" />
          Explorar cardápio
        </a>
      </div>

      <dl className="mx-auto mt-10 grid max-w-md grid-cols-3 gap-4">
        {heroStats.map((stat) => (
          <div key={stat.rotulo} className="flex flex-col-reverse gap-1">
            <dt className="font-label text-[10px] uppercase tracking-widest text-text-tertiary">
              {stat.rotulo}
            </dt>
            <dd
              className={`font-display text-xl font-bold sm:text-2xl ${stat.destaque ? "text-primary" : "text-cream"}`}
            >
              {stat.valor}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}