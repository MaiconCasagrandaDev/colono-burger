import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MenuHighlights } from "./components/MenuHighlights";
import { HowToOrder } from "./components/HowToOrder";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuHighlights />
        <HowToOrder />
      </main>
    </>
  );
}

export default App;