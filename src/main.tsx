import { useState } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./styles/site.css";
import { Header } from "./components/Layout";
import { Hero } from "./sections/Hero";
import { AboutSpace } from "./sections/AboutSpace";
import { Celebrations } from "./sections/Celebrations";
import { PhotoGallery } from "./sections/PhotoGallery";
import { Testimonials } from "./sections/Testimonials";
import { FAQ } from "./sections/FAQ";
import { Contact } from "./sections/Contact";
import { Lightbox, type PhotoSelection } from "./components/Lightbox";
import { useSectionReveal } from "./hooks/useSectionReveal";
import { GalleryInterlude } from "./components/ui/scroll-morph-hero";
import { Footer } from "./components/Footer";
function App() {
  const [selection, setSelection] = useState<PhotoSelection | null>(null);
  useSectionReveal();
  return (
    <>
      <Header />
      <main>
        <Hero />
        <AboutSpace />
        <Celebrations openPhoto={setSelection} />
        <GalleryInterlude />
        <PhotoGallery openPhoto={setSelection} />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      {selection && (
        <Lightbox selection={selection} onDismiss={() => setSelection(null)} />
      )}
    </>
  );
}
const root = document.getElementById("root");
if (root) createRoot(root).render(<App />);
