import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { photoPreviewUrl, photos, type PhotoId } from "../data/photos";

const CylinderTunnelGallery = lazy(
  () => import("../components/ui/cylinder-tunnel-gallery"),
);
const tunnelPhotos = [
  "espaco-lounge-lago",
  "noivos-arco-flores-vermelhas",
  "noiva-carro-classico",
  "cerimonia-gramado",
  "noiva-retrato-veu-flores",
  "ponte-madeira-quiosque",
  "noivos-danca-decoracao-noturna",
  "decoracao-mesa-flores",
  "noivos-beijo-na-ponte",
  "altar-decorado-flores",
  "noivos-celebracao-convidados",
  "ensaio-casal-varanda",
  "caminho-jardim",
  "noivos-gazebo-noite",
  "noivo-entrada-musicos",
  "ensaio-gestante-casal-01",
  "noiva-ponte-iluminada-noite",
  "troca-votos-casamento",
  "noivos-saida-cerimonia-palmeiras",
  "gazebo-jardim",
  "noivos-retrato-buque-colorido",
  "noivos-ponte-preto-e-branco",
  "noivos-beijo-cerimonia",
  "fotografo-registra-cerimonia",
] as const satisfies readonly PhotoId[];
const images = tunnelPhotos.map((id) => ({
  src: photoPreviewUrl(id),
  alt: photos[id].caption,
}));

export function GalleryTunnel() {
  const root = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    if (typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "160px 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const reservedHeight = (
    <div className="gallery-tunnel-placeholder" aria-hidden="true" />
  );
  return (
    <div ref={root}>
      {ready ? (
        <Suspense fallback={reservedHeight}>
          <CylinderTunnelGallery mode="auto" images={images} />
        </Suspense>
      ) : (
        reservedHeight
      )}
    </div>
  );
}
