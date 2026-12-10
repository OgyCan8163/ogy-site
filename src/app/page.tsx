import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { About, Contact, Footer, Journey, Stack, Stats, Work } from "@/components/Sections";
import { BuildingStrip } from "@/components/SideProjects";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <BuildingStrip />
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
