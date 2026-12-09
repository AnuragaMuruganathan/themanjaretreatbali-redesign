import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Rooms from "@/components/home/Rooms";
import Facilities from "@/components/home/Facilities";
import Activities from "@/components/home/Activities";
import Gallery from "@/components/home/Gallery";
import Reviews from "@/components/home/Reviews";
import Contact from "@/components/home/Contact";
import { ScrollRefresh } from "@/components/Motion";
import { HashScroll } from "@/components/NavLink";

export default function Home() {
  return (
    <>
      <ScrollRefresh />
      <HashScroll />
      <Hero />
      <About />
      <Rooms />
      <Facilities />
      <Activities />
      <Gallery />
      <Reviews />
      <Contact />
    </>
  );
}
