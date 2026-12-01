import { useRef, type PointerEvent } from "react";
import burger640 from "../assets/hero-burger-640.webp";
import burger1024 from "../assets/hero-burger-1024.webp";
import { heroChips } from "../data/hero";

const INCLINACAO_MAX = 10; // graus

const posicoes = [
  "-left-6 top-[8%] sm:top-[13%]",
  "-right-6 top-[16%] sm:top-[23%]",
  "-left-6 bottom-[20%] sm:bottom-[17%]",
  "-right-6 bottom-[8%]",
];

export function FloatingBurger() {
  const imgRef = useRef<HTMLImageElement>(null);

  function inclinar(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType !== "mouse" || !imgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const caixa = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - caixa.left) / caixa.width - 0.5;
    const y = (e.clientY - caixa.top) / caixa.height - 0.5;

    imgRef.current.style.setProperty("--ry", `${x * INCLINACAO_MAX * 2}deg`);
    imgRef.current.style.setProperty("--rx", `${-y * INCLINACAO_MAX * 2}deg`);
  }

  function voltar() {
    imgRef.current?.style.setProperty("--rx", "0deg");
    imgRef.current?.style.setProperty("--ry", "0deg");
  }

  return (
    <div
      onPointerMove={inclinar}
      onPointerLeave={voltar}
      className="relative isolate mx-auto w-[68%] max-w-[440px] animate-float motion-reduce:animate-none"
    >
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -z-10 size-[130%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,119,0,0.18)_0%,rgba(255,119,0,0.05)_60%,transparent_70%)]"
      />

      <img
        ref={imgRef}
        src={burger1024}
        srcSet={`${burger640} 640w, ${burger1024} 1024w`}
        sizes="(min-width: 768px) 440px, 68vw"
        width={1024}
        height={1024}
        alt="Hambúrguer artesanal com dois blends, queijo derretido e bacon"
        fetchPriority="high"
        className="h-auto w-full rounded-md shadow-[0_0_60px_-10px_rgba(255,119,0,0.45),0_20px_40px_-15px_rgba(0,0,0,0.8)] ring-1 ring-primary/10 transition-transform duration-300 ease-out [transform:perspective(800px)_rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))]"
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