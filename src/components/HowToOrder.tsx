import { steps } from "../data/steps";
import { SectionHeading } from "./SectionHeading";

export function HowToOrder() {
  return (
    <section id="como-pedir" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:py-24">
      <SectionHeading
        centralizado
        subtitulo="Sem complicação"
        titulo="Como Fazer Seu Pedido"
        descricao="Em apenas 3 passos rápidos, seu burger gourmet sai da nossa brasa direto para a sua mesa."
      />

      <ol className="mt-12 grid gap-6 md:grid-cols-3">
        {steps.map(({ numero, titulo, texto, Icone }) => (
          <li
            key={numero}
            className="rounded-3xl bg-surface p-8 text-center shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10"
          >
            <div className="relative mx-auto flex size-16 items-center justify-center rounded-2xl bg-surface-alt">
              <span className="font-display text-2xl font-extrabold text-primary">{numero}</span>
              <Icone className="absolute -top-2 -right-2 size-5 text-primary-light" aria-hidden="true" />
            </div>

            <h3 className="mt-6 font-display text-xl font-semibold text-heading">{titulo}</h3>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">{texto}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}