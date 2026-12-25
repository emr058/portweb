import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import nextConfig from "../next.config";

for (const oyunAdi of ["ikizkum", "mekik", "kurakutusu", "baklava", "gozkarari", "hepsisicak"]) {
const oku = (ad: string) => readFileSync(new URL(`../public/${oyunAdi}/${ad}`, import.meta.url));

describe(`${oyunAdi} telefona ekleme`, () => {
  it("çevrimdışı dosyası önbelleğe takılmaz ve oyunun adresinde çalışabilir", async () => {
    const kurallar = await nextConfig.headers!();
    const js = kurallar.findIndex((k) => k.source.includes("(js|css)"));
    const oyun = kurallar.findIndex((k) => k.source === `/${oyunAdi}/cevrimdisi.js`);
    // Aynı başlığı iki kural yazarsa sondaki geçerli olur.
    assert.ok(js >= 0 && oyun > js, "oyunun kuralı genel js kuralından sonra gelmeli");
    const deger = Object.fromEntries(kurallar[oyun].headers.map((h) => [h.key, h.value]));
    assert.deepEqual(deger, { "Cache-Control": "no-cache", "Service-Worker-Allowed": `/${oyunAdi}` });
    assert.ok(oku("cevrimdisi.js").length > 0);
  });

  it("uygulama tanımı doğru adresi açar, simgeleri yerinde ve doğru boyda", () => {
    const tanim = JSON.parse(oku("uygulama.webmanifest").toString("utf8"));
    assert.equal(tanim.start_url, `/${oyunAdi}`);
    assert.equal(tanim.scope, `/${oyunAdi}`);
    for (const simge of tanim.icons as { src: string; sizes: string }[]) {
      const dosya = simge.src.replace(`/${oyunAdi}/`, "");
      assert.ok(existsSync(new URL(`../public/${oyunAdi}/${dosya}`, import.meta.url)), simge.src);
      const png = oku(dosya);
      assert.equal(`${png.readUInt32BE(16)}x${png.readUInt32BE(20)}`, simge.sizes, simge.src);
    }
  });
});
}
