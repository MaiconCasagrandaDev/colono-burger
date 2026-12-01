import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { MenuHighlights } from "./components/MenuHighlights";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <MenuHighlights />
      </main>
    </>
  );
}

export default App;