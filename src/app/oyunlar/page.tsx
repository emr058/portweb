import type { CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { oyunlar } from "@/data/oyunlar";
import { siteConfig } from "@/data/site";
import { salesMetadata } from "@/lib/sales-metadata";
import "./oyunlar.css";

const description = "Kilim dokuma, baklava kesme, kum ve göz kararı ölçme oyunları, yılbaşı kurası ve yemek planlayıcı. Tarayıcıda açılır, ücretsizdir, üyelik istemez.";

export const metadata: Metadata = salesMetadata({ path: "/oyunlar", title: "Ücretsiz tarayıcı oyunları ve küçük araçlar", description, image: "oyunlar" });

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Oyunlar ve araçlar",
  description,
  itemListElement: oyunlar.map((oyun, index) => ({ "@type": "ListItem", position: index + 1, name: oyun.ad, url: `${siteConfig.url}/${oyun.id}` })),
};

// Oyunlar sitenin menüsü olmadan açılan ayrı sayfalardır (public/<id>); next/link onları site sayfası sanıp ön yüklemeye çalışır, bu yüzden düz bağlantı kullanılır.
export default function OyunlarPage() {
  return (
    <div className="sales" lang="tr">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <header className="sales-hero">
        <h1>Oyunlar ve araçlar</h1>
        <p className="sales-lead">Hepsi tarayıcıda açılıyor, ücretsiz ve üyelik istemiyor. Telefon uygulamasına en çok istenenden başlayacağım.</p>
      </header>
      <ul className="oyunlar-liste">
        {oyunlar.map((oyun, index) => (
          <li key={oyun.id}>
            <a href={`/${oyun.id}`} className="oyunlar-kart" style={{ "--zemin": oyun.zemin, "--yazi": oyun.yazi, "--dugme": oyun.dugme, "--dugme-yazi": oyun.dugmeYazi } as CSSProperties}>
              <Image src={oyun.resim} width={1200} height={630} alt="" sizes="(min-width: 1152px) 540px, (min-width: 768px) 46vw, 92vw" priority={index < 2} />
              <span className="oyunlar-govde">
                <h2>{oyun.ad}</h2>
                <p>{oyun.metin}</p>
                <span className="oyunlar-ac">{oyun.eylem}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="oyunlar-not">Bu sayfalarda üyelik ve çerez yok. Açılma, oynama, bitirme, geri gelme, link yollama ve uygulama isteme sayılarını isimsiz tutarım. Yazdığın adlar cihazında kalır, link gönderirsen linkin içinde gider. Seçtiğin fotoğraf cihazından çıkmaz.</p>
    </div>
  );
}
