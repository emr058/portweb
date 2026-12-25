// Tarayıcıda açılan oyunların ve araçların tek listesi: /oyunlar sayfası, ana sayfadaki küçük simgeler ve site haritası buradan okur.
// Yeni ürün eklerken: public/<id>/ klasörü, next.config.ts içindeki ad listesi ve buraya bir satır. Ana sayfadaki büyük kartlar src/data/world.ts içindedir.
export interface Oyun {
  id: string;
  ad: string;
  metin: string;
  eylem: string;
  /** public altındaki 1200x630 paylaşım resmi */
  resim: string;
  /** Kartın zemini resmin alt kenarıyla aynı renk; yazı ve düğme ürünün kendi renkleri */
  zemin: string;
  yazi: string;
  dugme: string;
  dugmeYazi: string;
  tur: "oyun" | "arac";
}

export const oyunlar: readonly Oyun[] = [
  { id: "mekik", ad: "Mekik", tur: "oyun", eylem: "Kilim doku", resim: "/mekik/onizleme.jpg", zemin: "#2d1b23", yazi: "#f6e9d2", dugme: "#b93326", dugmeYazi: "#fff7ea",
    metin: "Renkli mekikleri doğru sırayla salıyorsun, kilim gözünün önünde dokunuyor. Arkadaşının adını bir kilime saklayıp linkini de gönderebilirsin." },
  { id: "geceyarisi", ad: "Gece Yarısı", tur: "arac", eylem: "Gökyüzüne yaz", resim: "/geceyarisi/onizleme.jpg", zemin: "#0b0c12", yazi: "#fff0cf", dugme: "#ffd36b", dugmeYazi: "#20140e",
    metin: "Yazdığın isim gece yarısında havai fişeklerle gökyüzünde beliriyor. Kısa bir not ekleyip linkini yolluyorsun, fişekler onun ekranında patlıyor." },
  { id: "kurakutusu", ad: "Kura Kutusu", tur: "arac", eylem: "Kura çek", resim: "/kurakutusu/onizleme.jpg", zemin: "#17382f", yazi: "#f7f0df", dugme: "#e4572e", dugmeYazi: "#160e09",
    metin: "Yılbaşı hediyesi, sıra, iş bölümü ve takım kurası. Adları yazıp çekiyorsun, herkes kendi linkinden yalnız kendi sonucunu görüyor." },
  { id: "baklava", ad: "Baklava", tur: "oyun", eylem: "Tepsiyi kes", resim: "/baklava/onizleme.jpg", zemin: "#e6e5e1", yazi: "#30291f", dugme: "#3e522d", dugmeYazi: "#fffdf6",
    metin: "Tepsiyi öyle kesiyorsun ki her dilime tek fıstık düşsün. Kesik sayın sınırlı, her gün yeni bir tepsi geliyor." },
  { id: "gozkarari", ad: "Göz Kararı", tur: "oyun", eylem: "Ölçmeye başla", resim: "/gozkarari/onizleme.jpg", zemin: "#123f33", yazi: "#f4f1e3", dugme: "#ffd02e", dugmeYazi: "#1c1b14",
    metin: "Cetvel yok. Çizginin ortasını bul, açıyı tuttur, süreyi içinden say. Her gün herkese aynı beş ölçü geliyor, puanlar karşılaştırılabiliyor." },
  { id: "hepsisicak", ad: "Hepsi Sıcak", tur: "arac", eylem: "Sofrayı planla", resim: "/hepsisicak/onizleme.jpg", zemin: "#f2f3f0", yazi: "#182b48", dugme: "#b32d1b", dugmeYazi: "#fff",
    metin: "Sofraya oturacağın saati seçip yemekleri ekliyorsun, hangisine kaçta başlayacağını söylüyor. Ocak ve fırın sırası karışmıyor." },
  { id: "ikizkum", ad: "İkiz Kum", tur: "oyun", eylem: "Kumu akıt", resim: "/ikizkum/resim/oyun.jpg", zemin: "#053845", yazi: "#fff1dc", dugme: "#f3d3a2", dugmeYazi: "#2a0e18",
    metin: "Bir renge basınca kum iki kavanozda birden akıyor. Hamleler bitmeden ikisini de boşaltman gereken 30 bölüm var." },
  { id: "kumatolyesi", ad: "Kum Atölyesi", tur: "oyun", eylem: "Tablo yap", resim: "/kumatolyesi/onizleme.jpg", zemin: "#1c424a", yazi: "#fff1dc", dugme: "#c8452b", dugmeYazi: "#fff",
    metin: "Eski kumlu boyama setleri gibi kumu döküp fazlasını silkeliyorsun, altından tablo çıkıyor. Kendi fotoğrafından da yapabilirsin." },
];
