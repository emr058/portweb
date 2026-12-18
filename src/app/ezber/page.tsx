import type { Metadata } from "next";
import Image from "next/image";
import { SectionTitle } from "@/components/sales/parts";
import { legal } from "@/data/legal";
import { siteConfig } from "@/data/site";

const url = `${siteConfig.url}/ezber`;
const title = "Ezber: sure ve dua ezberleme uygulaması";
const description = "Kısa sureleri ve namaz dualarını küçük derslerle ezberleyin. Namaz vakitleri, kıble ve Kur'an meali de içinde. Ücretsiz, reklamsız, hesapsız.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website", locale: "tr_TR", url, title, description, siteName: siteConfig.name,
    images: [{ url: `${siteConfig.url}/ezber/simge.png`, width: 256, height: 256, alt: "Ezber uygulama simgesi" }],
  },
};

/** Gizlilik metni değişince güncellenir. */
const UPDATED = "18 Aralık 2026";

const features = [
  { title: "Kısa dersler", text: "13 kısa sure ve 8 dua, kolaydan zora. Unuttuklarınız doğru zamanda yeniden karşınıza gelir." },
  { title: "Namaz", text: "Şehrinize göre vakitler, sessiz bildirim, kılınan ve kazaya kalan namazların takibi, tesbihat." },
  { title: "Kur'an ve meal", text: "114 surenin Arapçası. Türkçe, İngilizce ve Rusça meal." },
  { title: "Kıble", text: "Pusula güvenilir değilse yanlış yön göstermez, sizi uyarır." },
];

const questions = [
  { q: "Ezber ücretli mi?", a: "Hayır. Bütün sureler ve dualar açık, reklam yok." },
  { q: "Hatırlatma gelmiyor, ne yapmalıyım?", a: "iPhone'da Ayarlar, Bildirimler, Ezber bölümünden izni açın. Sonra uygulamayı bir kez açıp kapatın. Odak modu da bildirimin sesini kapatabilir." },
  { q: "Vakitler camidekinden neden farklı?", a: "Vakitler seçtiğiniz şehre göre telefonda hesaplanır ve yaklaşıktır. Camideki vakti esas alın." },
  { q: "Kıble yanlış görünüyor", a: "Telefonu metalden, arabadan ve mıknatıslı kılıftan uzaklaştırın, havada birkaç kez 8 çizin. Camideyseniz mihrabı esas alın." },
  { q: "Namaz takibine ara verebilir miyim?", a: "Evet. “Namazını kıldın mı?” ekranında “Bir süre ara ver”e dokunun. Hazır olunca Vakitler'den “Takibe devam et”i seçin. Aradaki günler kazaya eklenmez." },
  { q: "Telefon değiştirirsem ilerlemem gelir mi?", a: "Ezber'de hesap ve dışa aktarma yok. Kayıtlar eski telefonda kalır. Telefonunuzun yedeğinden dönerseniz gelebilir, ama bunun için söz veremeyiz." },
  { q: "Metinde bir hata gördüm", a: "Lütfen yazın. Surenin adını ve ayet numarasını eklerseniz hemen kontrol ederiz." },
];

export default function EzberPage() {
  const mail = <a href={`mailto:${legal.email}?subject=Ezber`}>{legal.email}</a>;
  return (
    <div className="sales ezber-page" lang="tr">
      <header className="sales-hero sales-hero-split">
        <div className="sales-hero-copy">
          <Image src="/ezber/simge.png" alt="" width={72} height={72} className="ezber-icon" priority />
          <h1>Ezber</h1>
          <p className="sales-lead">Kısa sureleri ve namaz dualarını her gün birkaç dakikada ezberleyin. Ücretsiz, reklamsız, hesap açmadan.</p>
          <p className="ezber-status">iPhone sürümü App Store için hazırlanıyor.</p>
          <nav className="ezber-nav" aria-label="Sayfa bölümleri">
            <a className="btn btn-ghost" href="#gizlilik">Gizlilik</a>
            <a className="btn btn-ghost" href="#destek">Destek</a>
          </nav>
        </div>
        <div className="sales-hero-visual ezber-shots">
          <Image src="/ezber/yol.jpg" alt="Ezber'de Yol ekranı: sureler bir tespih gibi sıralı, altta derse başla düğmesi" width={721} height={1568} sizes="(max-width: 480px) 40vw, 230px" priority />
          <Image src="/ezber/okuma.jpg" alt="Felak suresinin Arapçası, okunuşu ve Türkçe meali" width={721} height={1568} sizes="(max-width: 480px) 40vw, 230px" priority />
        </div>
      </header>

      <section className="sales-section" aria-labelledby="neler">
        <SectionTitle id="neler" title="Neler var?" />
        <div className="sales-grid sales-grid-tight">
          {features.map(item => (
            <article key={item.title} className="sales-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="sales-section" id="gizlilik" aria-labelledby="gizlilik-baslik">
        <SectionTitle id="gizlilik-baslik" title="Gizlilik">Son güncelleme: {UPDATED}.</SectionTitle>
        <div className="legal-doc">
          <p>Ezber&apos;de hesap, reklam ve takip yok. İşaretledikleriniz telefonunuzda kalır, bize gönderilmez.</p>
          <h3>Telefonunuzda saklananlar</h3>
          <ul>
            <li>Çalıştığınız sure ve dualar, ders ilerlemeniz, seriniz ve puanlarınız.</li>
            <li>Namaz işaretleriniz, kaza sayılarınız ve tesbihatta kaldığınız yer.</li>
            <li>Seçtiğiniz şehir, hatırlatma saatleri ve diğer ayarlar.</li>
            <li>Kur&apos;an&apos;da kaldığınız yer.</li>
          </ul>
          <p>Bunları biz göremeyiz. Uygulamayı silerseniz telefondaki kayıtlar da silinir. Telefonunuzu yedekliyorsanız kayıtlar Apple&apos;ın yedeğine girebilir. O yedeği siz yönetirsiniz.</p>
          <h3>İzinler</h3>
          <ul>
            <li>Bildirim izni yalnız siz isterseniz kullanılır. Hatırlatmalar telefonunuzda hazırlanır.</li>
            <li>Konum, kamera, mikrofon, rehber ve fotoğraf izni istenmez. Vakitler ve kıble, listeden seçtiğiniz şehre göre hesaplanır.</li>
            <li>Kıble ekranı telefonun pusulasını ve hareket sensörünü kullanır. Bu bilgi kaydedilmez.</li>
          </ul>
          <h3>Paylaşım kartları</h3>
          <p>Bir kart ancak siz paylaşırsanız telefonunuzdan çıkar. Nereye gideceğini siz seçersiniz.</p>
          <h3>Çocuklar</h3>
          <p>Ezber genel kullanıcı içindir. Çocuklar dahil kimseden kişisel bilgi toplamaz.</p>
          <h3>Sorumlu ve iletişim</h3>
          <p>{legal.controller}, {legal.city}. {mail}</p>
          <p>Bize e-posta yazarsanız adresinizi ve mesajınızı yalnız size yanıt vermek için kullanırız. Silinmesini istediğinizde sileriz. KVKK kapsamındaki sorularınızı da aynı adrese yazabilirsiniz.</p>
        </div>
      </section>

      <section className="sales-section" id="destek" aria-labelledby="destek-baslik">
        <SectionTitle id="destek-baslik" title="Destek">Sorunuz burada yoksa bize yazın.</SectionTitle>
        <div className="legal-doc">
          {questions.map(item => (
            <div key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
          <h3>Bize ulaşın</h3>
          <p>{mail}</p>
        </div>
      </section>

      <section className="sales-section" aria-labelledby="kaynaklar">
        <SectionTitle id="kaynaklar" title="Kaynaklar" />
        <div className="legal-doc">
          <ul>
            <li>Kur&apos;an metni: <a href="https://tanzil.net">Tanzil Project</a>, CC BY 3.0. Metin değiştirilmeden kullanılır.</li>
            <li>Mealler: <a href="https://quranenc.com">QuranEnc.com</a>, Rowwad Çeviri Merkezi (Türkçe 1.0.4, İngilizce 1.0.22, Rusça 1.0.1).</li>
            <li>Tecvit işaretleri: <a href="https://github.com/cpfair/quran-tajweed">cpfair/quran-tajweed</a>, CC BY 4.0.</li>
            <li>Namaz dualarının Arapça yazımı: Diyanet Elif-Ba (2024), s. 26–28.</li>
          </ul>
        </div>
      </section>
    </div>
  );
}
