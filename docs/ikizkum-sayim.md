# İkiz Kum sayımı

`/ikizkum` oyununu kaç kişinin açtığını ve nereye kadar oynadığını isimsiz sayar.

Akış: oyun → `POST /api/ikizkum` (yalnız bilinen olay adları geçer) → Supabase `ikizkum_say` → o günün toplamı bir artar.

## Kurulum (bir kez)

1. Supabase > SQL Editor'de `supabase/migrations/002_ikizkum_sayim.sql` dosyasını çalıştırın. Yeni anahtar gerekmez, site başvuru formunun `SUPABASE_URL` ve `SUPABASE_SERVICE_ROLE_KEY` değişkenlerini kullanır.
2. Deneyin. Yanıt 204 ise sayım çalışıyor, 503 ise tablo açılmamış ya da veritabanına ulaşılamıyordur (proje durmuş olabilir, bkz. `web-satis.md`). `deneme` olayı özette görünmez.

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST -H "Origin: https://www.emirr.com.tr" -d '["deneme"]' https://www.emirr.com.tr/api/ikizkum
```

Tablo açılmadan da oyun çalışır. Gitmeyen olaylar oyuncunun tarayıcısında bekler, oyun yeniden açılınca yollanır.

## Sayılara bakma

Supabase > Table Editor > `ikizkum_ozet`. Her satırda toplam, bugün ve son 7 gün yazar.

| Olay | Ne zaman |
|---|---|
| `acti` | Oyun ilk kez açılınca |
| `oynadi` | İlk hamlede |
| `dort-dakika` | İlk altı saatte toplam 4 dakika oynanınca |
| `dondu` | İlk hamleden en az altı saat sonra, başka bir günde yeniden oynanınca |
| `yolladi` | Bölüm linki paylaşılınca ya da kopyalanınca |
| `linkle` | Arkadaş linkiyle gelen bölümde hamle yapılınca |
| `gecti-1` … `gecti-30` | O bölüme kadar hepsi bitince |

## Ne saklanır, ne saklanmaz

- Saklanan: gün, olay adı, adet.
- Saklanmayan: isim, cihaz kimliği, IP adresi, tarayıcı bilgisi, çerez. Vercel ve Supabase'in kendi istek günlükleri bunun dışındadır.
- Oyunun tarayıcı kaydında hangi olayların gittiği durur (`ikizkum1-sayim`). Her olay o tarayıcıdan bir kez gider.
- Oyunun Koleksiyon ekranında bunu söyleyen bir satır vardır.

## Bilinen sınırlar

- Sayılan şey tarayıcıdır. Aynı kişi iki cihazda oynarsa iki sayılır. Tarayıcı kaydını silen yeniden sayılır.
- iPhone'da ana ekrandan açılan oyunun kaydı Safari'ninkinden ayrıdır. Oyundaki "Telefona ekle" düğmesiyle eklenirse ilerleme ve giden olaylar da taşınır, kişi ikinci kez sayılmaz. Doğrudan Safari'nin menüsünden eklenirse yeni tarayıcı sayılır.
- Tarayıcı kayıt tutmaya izin vermiyorsa o kişi hiç sayılmaz.
- Kendini belli eden otomatik tarayıcılar sayılmaz. Arama motoru botları `acti` sayısına karışabilir, bu yüzden asıl bakılacak satır "Oynayan"dır.
- Biri uca elle istek atıp sayıları şişirebilir.

## Değişiklik yapınca

- Oyunun sayfaları `public/ikizkum/` altında hazır durur, elle düzenlenmez.
- Olay eklerken üç yer birlikte değişir: oyun, `src/lib/ikizkum-sayim.ts` içindeki liste ve özet görünümü.
- `npm test` ucu dener. `PGLITE_FROM=… node supabase/tests/ikizkum.mjs` veritabanı dosyasını gerçek PostgreSQL motorunda dener.
