import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { About, Contact, Footer, Journey, Stack, Stats, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Work />
        <Stack />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
