import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MenuHighlights } from "./components/MenuHighlights";
import { HowToOrder } from "./components/HowToOrder";
import { Location } from "./components/Location";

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
    </>
  );
}

export default App;