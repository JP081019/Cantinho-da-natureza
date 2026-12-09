import { defineConfig, loadEnv } from "vite";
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
