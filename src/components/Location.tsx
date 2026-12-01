import { ArrowRight, Clock, Flame, MapPin, Navigation, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { business } from "../data/business";
import mapa from "../assets/mapa.webp";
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

        <div className="group relative min-h-80 overflow-hidden rounded-3xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10 lg:col-span-3">
          <img
            src={mapa}
            alt=""
            width={1310}
            height={819}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover transition-transform duration-500 [filter:invert(1)_hue-rotate(180deg)_brightness(0.85)_contrast(0.9)] group-hover:scale-105"
          />

          <span className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-full flex-col items-center">
            <span className="flex items-center gap-1.5 rounded-full bg-surface px-3 py-1.5 font-label text-xs font-semibold text-heading shadow-lg ring-1 ring-primary/30">
              <Flame className="size-3.5 text-primary" aria-hidden="true" />
              Colono Burger
            </span>
            <span className="mt-1 size-4 rounded-full border-4 border-primary bg-background shadow-[0_0_20px_rgba(255,119,0,0.6)]" />
          </span>

          <span className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-2xl bg-background/85 px-4 py-3 backdrop-blur">
            <span className="flex items-center gap-2 font-label text-xs text-text-secondary">
              <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
              Bento Gonçalves<span className="hidden sm:inline"> - Serra Gaúcha</span>
            </span>
            <span className="flex shrink-0 items-center gap-1 font-label text-xs font-semibold text-primary">
              Abrir no mapa
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </span>
          </span>

          <a
            href={business.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abrir a localização no Google Maps"
            className="absolute inset-0"
          />

          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener noreferrer"
            className="absolute top-3 right-3 rounded bg-background/70 px-2 py-0.5 text-[10px] text-text-tertiary hover:text-heading"
          >
            © OpenStreetMap contributors
          </a>
        </div>
      </div>
    </section>
  );
}