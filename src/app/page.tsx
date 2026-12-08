import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import {
  About,
  Contact,
  Credentials,
  Footer,
  Journey,
  Stack,
  Stats,
  Ticker,
  Work,
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Ticker />
        <Stats />
        <About />
        <Stack />
        <Journey />
        <Credentials />
        <Work />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
