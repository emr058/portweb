import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { describe, it } from "node:test";
import nextConfig from "../next.config";
import sitemap from "../src/app/sitemap";
import { oyunlar } from "../src/data/oyunlar";
import { games } from "../src/data/world";

const EMOJI_OR_BAD_PUNCT = /[\p{Extended_Pictographic}·→←↗↘↑↓!]/u;

describe("Ana sayfa oyun kartları", () => {
  it("Mekik ve Gece Yarısı üstte, İkiz Kum ve Kum Atölyesi metinleriyle altta durur", () => {
    assert.deepEqual(
      games.map(g => g.id),
      ["mekik", "geceyarisi", "ikizkum", "kumatolyesi"],
    );
    const [mekik, geceyarisi, ikizkum, kumatolyesi] = games;
    assert.equal(ikizkum.href, "/ikizkum");
    assert.equal(ikizkum.name, "İkiz Kum");
    assert.equal(ikizkum.nameWidth, 416);
    assert.equal(kumatolyesi.href, "/kumatolyesi");
    assert.equal(kumatolyesi.name, "Kum Atölyesi");
    assert.equal(kumatolyesi.nameWidth, 651);

    assert.equal(mekik.href, "/mekik");
    assert.equal(mekik.name, "Mekik");
    assert.equal(mekik.line.tr, "Renk renk kilim doku");
    assert.ok(mekik.line.en.length > 0 && mekik.description.tr.length > 0 && mekik.description.en.length > 0);
    assert.ok(Number.isInteger(mekik.nameWidth) && mekik.nameWidth > 0);

    assert.equal(geceyarisi.href, "/geceyarisi");
    assert.equal(geceyarisi.name, "Gece Yarısı");
    assert.equal(geceyarisi.line.tr, "Gökyüzüne mesaj yaz");
    assert.ok(geceyarisi.line.en.length > 0 && geceyarisi.description.tr.length > 0 && geceyarisi.description.en.length > 0);
    assert.ok(Number.isInteger(geceyarisi.nameWidth) && geceyarisi.nameWidth > 0);
  });

  it("yeni kart metinleri iki dilde yazılmıştır; emoji, ok, orta nokta ve ünlem içermez", () => {
    for (const game of games.slice(0, 2)) {
      for (const text of [game.name, game.line.tr, game.line.en, game.description.tr, game.description.en]) {
        assert.ok(text.trim().length > 0, `${game.id} boş metin`);
        assert.ok(!EMOJI_OR_BAD_PUNCT.test(text), `${game.id} istenmeyen işaret içeriyor: ${text}`);
      }
      assert.ok(game.tags.length > 0);
    }
  });

  it("listedeki her ürünün sayfası, resmi, simgesi ve yönlendirmesi vardır", async () => {
    const yollar = new Map((await nextConfig.rewrites!() as { source: string; destination: string }[]).map((r) => [r.source, r.destination]));
    assert.deepEqual(new Set(oyunlar.map((o) => o.id)).size, oyunlar.length);
    for (const game of games) assert.ok(oyunlar.some((o) => o.id === game.id), `${game.id} oyunlar listesinde yok`);
    for (const { id, resim } of oyunlar) {
      assert.equal(yollar.get(`/${id}`), `/${id}/index.html`);
      for (const dosya of [`public/${id}/index.html`, `public${resim}`, games.some((g) => g.id === id) ? `public/${id}/simge.png` : `public/${id}/simge-192.png`]) assert.ok(existsSync(dosya), dosya);
    }
  });

  it("arama için: her yeni ürünün kendi başlığı, tanımı ve kalıcı adresi var, site haritasında duruyor", () => {
    const adresler = sitemap().map((s) => s.url), basliklar = new Set<string>();
    for (const id of ["mekik", "geceyarisi", "kurakutusu", "baklava", "gozkarari", "hepsisicak"]) {
      const html = readFileSync(`public/${id}/index.html`, "utf8"), bir = (kalip: RegExp) => { const l = [...html.matchAll(kalip)]; assert.equal(l.length, 1, `${id}: ${kalip}`); return l[0][1]; };
      const baslik = bir(/<title>([^<]+)<\/title>/g), tanim = bir(/<meta name="description" content="([^"]+)">/g);
      assert.ok(baslik.length <= 60 && tanim.length >= 60 && tanim.length <= 160, `${id}: ${baslik.length}, ${tanim.length}`);
      basliklar.add(baslik);
      assert.equal(bir(/<link rel="canonical" href="([^"]+)">/g), `https://www.emirr.com.tr/${id}`);
      assert.equal(bir(/<meta name="uygulama" content="([^"]+)">/g), id);
      assert.equal(JSON.parse(bir(/<script type="application\/ld\+json">([^<]+)<\/script>/g)).url, `https://www.emirr.com.tr/${id}`);
      assert.ok(!/noindex/.test(html) && adresler.includes(`https://www.emirr.com.tr/${id}`), id);
    }
    assert.equal(basliklar.size, 6);
    assert.ok(adresler.includes("https://www.emirr.com.tr/oyunlar") && !adresler.some((a) => a.endsWith("/kumatolyesi")));
  });

  it("dört oyunun da sahnesi, ad resmi ve simgesi vardır", () => {
    const card = readFileSync("src/components/world/GameCard.tsx", "utf8");
    for (const game of games) {
      assert.match(card, new RegExp(`\\b${game.id}: `), `${game.id} sahnesi yok`);
      assert.ok(existsSync(`public/world/${game.id}-ad.png`), `${game.id} ad resmi yok`);
      assert.ok(existsSync(`public/${game.id}/simge.png`), `${game.id} simgesi yok`);
    }
  });

  it("yeni sahneler az hareket isteyende durur", () => {
    const css = readFileSync("src/components/world/workshop.css", "utf8"), az = css.slice(css.indexOf("prefers-reduced-motion"));
    for (const sinif of [".mekik-shuttle", ".mekik-stitch", ".gy-burst", ".gy-shimmer"]) assert.ok(az.includes(sinif), sinif);
  });
});
