import { originAllowed } from "@/lib/applications/handler";
import { storeConfig } from "@/lib/applications/store";

// İkiz Kum'un isimsiz sayımı. Oyundan yalnız olay adları gelir, veritabanında o günün toplamı artar.
// IP adresi ve tarayıcı bilgisi okunmaz, kaydedilmez. Kurulum ve sonuçlar: docs/ikizkum-sayim.md
const EVENT = /^(acti|oynadi|linkle|dort-dakika|dondu|yolladi|deneme|gecti-([1-9]|[12]\d|30))$/;
const MAX_BODY = 1000;

const reply = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function handleCount(req: Request): Promise<Response> {
  const cfg = storeConfig();
  if (!cfg) return reply(503);
  if (!originAllowed(req)) return reply(403);

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413);
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400);
  }
  const olaylar = Array.isArray(body) ? [...new Set(body.filter((e): e is string => typeof e === "string" && EVENT.test(e)))] : [];
  if (olaylar.length === 0) return reply(400);

  try {
    const res = await fetch(`${cfg.url}/rest/v1/rpc/ikizkum_say`, {
      method: "POST",
      // Yeni Supabase anahtarları (sb_...) JWT değildir, yalnız apikey başlığında gider.
      headers: { apikey: cfg.key, "Content-Type": "application/json", ...(cfg.key.startsWith("sb_") ? {} : { Authorization: `Bearer ${cfg.key}` }) },
      body: JSON.stringify({ olaylar }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (res.ok) return reply(204);
    console.error("[ikizkum] sayım yazılamadı:", res.status);
  } catch (error) {
    console.error("[ikizkum] sayım yazılamadı:", error instanceof Error ? error.name : "bilinmeyen hata");
  }
  return reply(503); // Oyun olayı saklar, sonraki açılışta yeniden dener.
}
