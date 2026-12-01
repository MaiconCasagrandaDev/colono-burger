import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { HowToOrder } from "./components/HowToOrder";
import { Location } from "./components/Location";
import { MenuHighlights } from "./components/MenuHighlights";
import { WhatsAppButton } from "./components/WhatsAppButton";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuHighlights />
        <HowToOrder />
        <Location />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;