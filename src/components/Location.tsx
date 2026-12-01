import { Clock, MapPin, Navigation, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { business } from "../data/business";
import { SectionHeading } from "./SectionHeading";

type InfoCardProps = {
  Icone: LucideIcon;
  titulo: string;
  subtitulo: string;
  children: ReactNode;
};

function InfoCard({ Icone, titulo, subtitulo, children }: InfoCardProps) {
  return (
    <article className="rounded-3xl bg-surface p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10 sm:p-8">
      <div className="flex items-center gap-4">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary/10">
          <Icone className="size-6 text-primary" aria-hidden="true" />
        </span>
        <div>
          <h3 className="font-display text-xl font-semibold text-heading">{titulo}</h3>
          <p className="font-label text-xs uppercase tracking-wider text-accent">{subtitulo}</p>
        </div>
      </div>
      {children}
    </article>
  );
}

const botaoMapa =
  "flex items-center gap-2 rounded-xl bg-surface-alt px-4 py-2 text-sm font-semibold text-heading transition-colors hover:bg-primary hover:text-on-primary";

export function Location() {
  return (
    <section id="localizacao" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-16 sm:py-24">
      <SectionHeading
        subtitulo="Venha nos visitar"
        titulo="Horário de Atendimento & Localização"
        descricao="Ambiente rústico e aconchegante no coração gastronômico de Bento Gonçalves, a capital brasileira do vinho."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-5">
        <div className="flex flex-col gap-6 lg:col-span-2">
          <InfoCard Icone={Clock} titulo="Horário de Funcionamento" subtitulo="Cozinha na brasa">
            <dl className="mt-6 divide-y divide-border">
              {business.horarios.map((h) => (
                <div key={h.dias} className="flex justify-between gap-4 py-3">
                  <dt className="text-text-secondary">{h.dias}</dt>
                  <dd className={`font-label font-semibold ${h.aberto ? "text-primary" : "text-text-tertiary"}`}>
                    {h.horas}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 flex items-center gap-2 font-label text-xs text-text-tertiary">
              <span className="size-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
              Retirada e salão disponíveis no local
            </p>
          </InfoCard>

          <InfoCard Icone={MapPin} titulo="Endereço" subtitulo={business.enderecoAviso}>
            <address className="mt-6 not-italic text-text-secondary">{business.endereco}</address>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={business.mapsUrl} target="_blank" rel="noopener noreferrer" className={botaoMapa}>
                <MapPin className="size-4" aria-hidden="true" />
                Google Maps
              </a>
              <a href={business.wazeUrl} target="_blank" rel="noopener noreferrer" className={botaoMapa}>
                <Navigation className="size-4" aria-hidden="true" />
                Abrir no Waze
              </a>
            </div>
          </InfoCard>
        </div>

        {/* O mapa entra no próximo passo (lg:col-span-3) */}
      </div>
    </section>
  );
}