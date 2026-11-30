import burger640 from "../assets/hero-burger-640.webp";
import burger1024 from "../assets/hero-burger-1024.webp";
import { heroChips } from "../data/hero";

const posicoes = [
  "-left-6 top-[8%]",
  "-right-6 top-[16%]",
  "-left-6 bottom-[20%]",
  "-right-6 bottom-[8%]",
];

export function FloatingBurger() {
  return (
    <div className="relative isolate mx-auto w-[68%] max-w-[500px]">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[150%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,119,0,0.22)_0%,transparent_65%)]"
      />

      <img
        src={burger1024}
        srcSet={`${burger640} 640w, ${burger1024} 1024w`}
        sizes="(min-width: 768px) 500px, 68vw"
        width={1024}
        height={1024}
        alt="Hambúrguer artesanal com dois blends, queijo derretido e bacon"
        fetchPriority="high"
        className="h-auto w-full rounded-md shadow-[0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10"
      />

      {heroChips.map(({ texto, Icone }, i) => (
        <span
          key={texto}
          className={`absolute ${posicoes[i]} flex items-center gap-1.5 rounded-full border border-border bg-surface/90 px-3 py-1.5 font-label text-[10px] font-medium text-text-secondary shadow-lg backdrop-blur sm:text-xs`}
        >
          <Icone className="size-3.5 text-primary" aria-hidden="true" />
          {texto}
        </span>
      ))}
    </div>
  );
}