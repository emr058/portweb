import { countApplications, gte, since, storeConfig } from "@/lib/applications/store";

// Ücretsiz Supabase projesi bir hafta az kullanılırsa uyur; o zaman başvuru formu da İkiz Kum sayımı da durur.
// Vercel bu ucu her gün altı kez çağırır (vercel.json), uç da formun kullandığı sayım sorgusunu yollar.
// Adres herkese açık olduğu için girdi almaz, yalnız okur, veri döndürmez. Ayrıntı: docs/web-satis.md
const DAY = 24 * 3_600_000;

const reply = (status: number) => new Response(null, { status, headers: { "Cache-Control": "no-store" } });

export async function keepAwake(): Promise<Response> {
  const cfg = storeConfig();
  if (!cfg) return reply(503);
  try {
    // "Az kullanım" sınırı açıklanmıyor; tek sorgu yerine üç küçük sorgu payı artırır.
    await Promise.all([1, 7, 30].map(days => countApplications(cfg, gte("created_at", since(days * DAY)))));
    return reply(204);
  } catch (error) {
    console.error("[uyanik] veritabanına ulaşılamadı:", error instanceof Error ? error.message : "bilinmeyen hata");
    return reply(503);
  }
}
