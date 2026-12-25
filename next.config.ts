import type { NextConfig } from "next";

// Kendi başına sayfa olan oyunlar ve araçlar (public/<ad>). Telefona eklenenlerin bir de çevrimdışı dosyası vardır; Gece Yarısı linkten bir kez açılır, eklenmez.
const telefonda = ["mekik", "kurakutusu", "baklava", "gozkarari", "hepsisicak"];

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200],
    imageSizes: [16, 32, 48, 64, 96, 128, 160, 256],
    minimumCacheTTL: 31536000,
  },
  async rewrites() {
    return [
      // İkiz Kum kendi başına bir sayfadır (public/ikizkum); sitenin menüsü ve altlığı olmadan açılır.
      { source: "/kumatolyesi", destination: "/kumatolyesi/index.html" }, // Kum Atölyesi: aynı şekilde kendi başına sayfa
      { source: "/ikizkum", destination: "/ikizkum/index.html" },
      { source: "/ikizkum/b/:bolum(\\d{1,2})", destination: "/ikizkum/b/:bolum/index.html" },
      ...[...telefonda, "geceyarisi"].map((ad) => ({ source: `/${ad}`, destination: `/${ad}/index.html` })),
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "DENY",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
        ],
      },
      {
        // Demo dosyaları yalnızca bu sitenin /temalar/<id> görüntüleyicisinde çerçevelenebilir.
        source: "/temalar/:id/:file*",
        headers: [{ key: "X-Frame-Options", value: "SAMEORIGIN" }],
      },
      {
        source: "/(.*)\\.(jpg|jpeg|png|gif|ico|svg|webp|avif)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/(.*)\\.(js|css)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      // Oyunu internetsiz açan dosya: hep yenisi alınsın ve oyunun kendi adresinde de çalışabilsin. Yukarıdaki js kuralından sonra gelmeli.
      ...["ikizkum", ...telefonda].map((oyun) => ({
        source: `/${oyun}/cevrimdisi.js`,
        headers: [
          { key: "Cache-Control", value: "no-cache" },
          { key: "Service-Worker-Allowed", value: `/${oyun}` },
        ],
      })),
    ];
  },
};

export default nextConfig;
