import { defineConfig, loadEnv } from "vite";
import { photoSrcSet } from "./src/data/photos.ts";
import { venue } from "./src/data/venue.ts";
export default defineConfig(({ command, mode }) => ({
  plugins: [
    {
      name: "venue-metadata",
      transformIndexHtml() {
        return [
          ...(command === "serve" ||
          loadEnv(mode, ".", "VERCEL_").VERCEL_ENV === "preview"
            ? [{ tag: "meta", attrs: { name: "robots", content: "noindex" } }]
            : []),
          {
            tag: "link",
            attrs: {
              rel: "preload",
              as: "image",
              imagesrcset: photoSrcSet("espaco-lounge-lago")!,
              imagesizes: "(max-width: 760px) 88vw, 49vw",
              fetchpriority: "high",
            },
            injectTo: "head",
          },
          {
            tag: "script",
            attrs: { type: "application/ld+json" },
            children: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "EventVenue",
              name: venue.name,
              url: venue.url,
              telephone: venue.phone,
              hasMap: venue.maps,
              sameAs: [venue.instagram, venue.facebook],
              address: {
                "@type": "PostalAddress",
                streetAddress: venue.street,
                addressLocality: venue.city,
                addressRegion: venue.state,
                postalCode: venue.postalCode,
                addressCountry: "BR",
              },
            }),
            injectTo: "head",
          },
        ];
      },
    },
  ],
}));
