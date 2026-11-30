import { Header } from "./components/Header";
import { whatsappLink } from "./lib/whatsapp";

function App() {
  return (
    <>
      <Header />
      <main className="min-h-[200vh] p-8">
        <span className="font-label text-xs font-medium uppercase tracking-widest text-accent">
          Seleção artesanal
        </span>
        <h1 className="font-display text-4xl font-extrabold text-heading mt-2">
          O Verdadeiro Hambúrguer <span className="text-primary">Gourmet</span>
        </h1>
        <p className="text-text-secondary mt-4">
          Sabor rústico, carne nobre grelhada no calor da brasa.
        </p>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block rounded-2xl bg-primary px-6 py-3 font-semibold text-on-primary hover:bg-primary-hover"
        >
          Pedir no WhatsApp
        </a>
      </main>
    </>
  );
}

export default App;