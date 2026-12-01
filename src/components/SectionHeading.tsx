import { Flame } from "lucide-react";

type Props = {
  subtitulo: string;
  titulo: string;
  descricao?: string;
  centralizado?: boolean;
};

export function SectionHeading({ subtitulo, titulo, descricao, centralizado = false }: Props) {
  return (
    <div className={centralizado ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <span
        className={`flex items-center gap-1.5 font-label text-[10px] font-medium uppercase tracking-widest text-accent sm:text-xs ${centralizado ? "justify-center" : ""}`}
      >
        <Flame className="size-3.5 text-primary" aria-hidden="true" />
        {subtitulo}
      </span>

      <h2 className="mt-3 font-display text-[1.75rem] leading-9 font-bold tracking-tight text-heading sm:text-[2.5rem] sm:leading-[3rem]">
        {titulo}
      </h2>

      {descricao && <p className="mt-3 text-text-secondary">{descricao}</p>}
    </div>
  );
}