# Yoca Creators — tasarım sistemi (V8)

**Fikir: İstanbul'da bir lansman gecesi.** Ana sayfa bir kültür dergisinin kapağı gibi açılır, ilk kaydırmada kontak baskıya dönüşür. Ürün tutan tek yüz, oynatıcı, telefon maketi, yuvarlak kart ızgarası ve kayan yazı yok. V7'nin sayfa parçaları `components/creators/archive/` içinde durur, hiçbir sayfa onları çağırmaz.

## Renk

| Ad | Değer | Kullanım |
|---|---|---|
| Lime | `#A2FF00` | Marka başvurusu, kadraj işaretleri, seçili hizmetin işareti, kapanışın marka yarısı |
| Siyah | `#0A0A0A` | Açılış, kontak baskı, alt alan, yazı |
| Kırık beyaz | `#F6F3EC` | Hizmetler, formlar, influencer düğmesi |
| Kum | `#E4DCCB` | Influencer daveti |

Lime zeminde yazı siyahtır. Açık zeminde lime yazı kullanılmaz.

## Yazı

- Başlık: **Archivo**, ağırlık 780, genişlik 66 (SIL OFL 1.1), kesilmiş iki dosya (`archivo-narrow-latin*.woff2`). Türkçe ve Azerbaycanca başlıklarda satır aralığı daha geniştir (Ğ, İ, Ə üst üste binmez).
- Arapça başlık: **Noto Kufi Arabic**, ağırlık 700, daha küçük ve daha geniş satır aralığı.
- Metin: Manrope (Yoca ile ortak).

## Üç ölçek

1. Açılış: kenardan kenara etkinlik sahnesi. Yüzler sağda, başlık solda. Arapçada da fotoğraf dönmez, yazı koyu tarafta kalır.
2. Hizmetler: yakın detay. Büyük adlar listesi ve tek değişen fotoğraf.
3. Influencer: çevresel portre, kâğıt blok fotoğrafın köşesine biner.

## Hareket (V5.1): kadrajdan başvuruya

Tek işaret, dört iş: ince lime köşe fotoğrafı çerçeveler, üç karenin altına çizgi olur, seçili hizmeti gösterir, formda kullanılan alanın çizgisine döner. Ek kütüphane yok: Motion (11.18) yalnız ana sitede kullanılıyor, Creators CSS, Web Animations ve küçük bir kaydırma hesabıyla çalışıyor.

1. **Kontak baskı, geniş ekran** (`Opening.tsx`, hesap `scroll.ts`). 0–0,3: başlık satırları sırayla, eşikte başlayıp kendiliğinden biten 300 ms'lik hareketle çıkar (okuyan nerede durursa dursun yarım harf kalmaz), fotoğraf yüzlerin çevresinde daralmaya başlar. 0,3–0,8: yan kareler açıklığı iç kenardan dışarı doldurur; üç kare hep aynı eksende ve aynı yükseklikte. 0,8–1: çizgi üç karenin altına yayılır, adlar yerleşir. Geri kaydırınca aynı yol. Kaydırma kilitlenmez, hiçbir kare esnetilmez (`tests/creators.test.ts` sınar).
2. **Kontak baskı, telefon.** Kapak olduğu gibi gider. Lime köşesi çıkarken benzeri sokak karesinde belirir, çizgiye uzar, fotoğraf onu izleyerek açılır. Alttaki iki kare ortadan zıt yönlere açılır.
3. **Hizmetler** (`Services.tsx`). İşaret 240 ms. Fotoğraf iki adımda değişir: yeni fotoğrafın rengi eskisini örter, sonra fotoğraf seçim yönünde açılır. Hızlı seçimde son seçim geçerlidir, yarım kalan geçiş düşer. Gelmemiş fotoğrafın yerinde renk durur. Kaydırmak seçimi değiştirmez.
4. **Başvuru** (`Way.tsx`, `carry.ts`). Sayfayı her zaman yönlendirici değiştirir. Aynı fotoğraf ekrandaysa 420 ms'de formdaki yerine oturur; değilse düğmenin rengi yatay şerit olur ve ilk alanın çizgisine iner. 600 ms'de gelmeyen sayfa, yeni sekme, eski tarayıcı ve azaltılmış hareket: normal bağlantı.

- Açılış köşeleri 14 px'ten bir kez yerleşir; hemen kaydıranda giriş üç kat hızlanır. Geri gelişte sayfa durağan açılır.
- `--p` yalnız kapağa, `--line`, `--open`, `--pair` yalnız kontak baskıya yazılır; değer değişmezse yazılmaz (stil hesabı).
- "Hareketi azalt" ve JavaScript'siz: son yerleşim hazır durur.
- Form: alan çizgisi odakta gecikmesiz lime olur. Seçili kutuda lime köşe ve onay işareti. Teşekkürün altındaki çizgi yalnız sunucu kaydı doğrulayınca bir kez çizilir.

**Kaynaklar:** greensock/gsap-skills (başlangıç–bitiş aralığı, temizlik ve performans kuralları), greensock/react (temizlik), motiondivision/motion (kurulu sürüm, burada gerek kalmadı), anthropics/skills frontend-design, codrops/ScrollAnimationsGrid (kareler arası boşluk; kod alınmadı), vercel-labs/agent-skills web-design-guidelines (odak, dokunma, animasyon). Yüklü becerilerden: Scrolltide "tek döngü, her vuruş bir aralık" ve giriş eğrisi; Yoca Motion Studio'daki scroll-animation "geliş bir kez oynar, geri dönüş durağan".

## Fotoğraf

- `Pic.tsx`: AVIF ve WebP, dört genişlik; açılışta telefon için ayrı dikey kadraj. İlk fotoğraf hemen, kalanı görünmeye yaklaşınca yüklenir.
- Yapay zekâ görseli her yerde "Konsept görsel · Yapay zekâ" yazısını taşır. Kişilere ad, takipçi sayısı ya da Yoca temsili yazılmaz.

## Metin kuralları (Türkçe)

- Marka alanları “siz”, influencer alanları ve rehberler “sen”. Bir metinde ikisi karışmaz.
- “İş birliği” kullanılmaz; eski ifadeleri `tests/creators.test.ts` arar.
- Gönderim için paylaşım, dijital PR için haber çıkışı garantisi verilmez. Başvuru temsil, ürün ya da ücretli proje sözü değildir.
- Fiyat, süre, sınırsız revizyon, sonuç ya da rakam yazılmaz.


## V6 — Sahne (ana sayfa)

Ana sayfa beş sahnelik bir kaydırma deneyimidir. Dosyalar: `components/creators/stage/Home.tsx` (işaretleme, sunucuda), `components/creators/stage/Motion.tsx` (tek `requestAnimationFrame` döngüsü), `app/creators/stage.css`. Formlar, üst menü, alt bilgi, panel ve veri katmanı değişmedi.

| Sahne | Kaydırma anı |
|---|---|
| 1. Açılış | Lime çizgi pencereye açılır; başlık pencerenin yanında dolu, üstünde kontur. Kaydırınca pencere tüm ekranı kaplar, sonra altı hizmet fotoğrafının oluşturduğu kavisin orta kartına iner. |
| 2. Cümle | Ajansın tek cümlesi kelime kelime yanar. |
| 3. Hizmetler | Sabit sahne: fotoğraflar deste gibi üst üste düşer, her hizmet sahneyi kendi rengiyle doldurur, dev kontur ad arkadan geçer, sayaç döner. `#service-…` adresleri doğru adıma iner. |
| 4. Üreticiye çağrı | Telefon çerçevesinde portre, çevresinde farklı hızlarda süzülen konu etiketleri. |
| 5. Kapanış | Kaydırma hızına göre akan hizmet bandı, büyüyen iki kapı, harf harf yükselen CREATORS. |

Kurallar:
- Kaydırmanın kendisine dokunulmaz; sahneler kaydırma konumunun yumuşatılmış kopyasından hesaplanır. Yeni bağımlılık yoktur.
- `.st-on` sınıfı yalnız hareket istenirken eklenir. Betiksiz ya da “hareketi azalt” açıkken sayfa düz bir belgedir: kapak, hizmet listesi, çağrı, iki kapı.
- Sel renkleri `Home.tsx` içindeki `FLOOD` tablosundadır; açık zeminlerde yazı siyaha döner.
- Yapay zekâ görselleri her sahnede etiketlidir.
- Kaynaklar: Scrolltide (tek döngü, aralık aritmetiği, ölçerek sığdırılan yazı), MotionSites (Reelmark kavisi, Wild Pill açılan pencere, Orvante yanan cümle, Smoothie Slider renk seli), Yoca Motion Studio (sabit sahne + sayaç, akan bant, mıknatıs düğme).

### V6.1

- **Hizmetler tek sayıdan üretilir.** Açık hizmet, kaydırma konumunun yuvarlanmış halidir; renk, metin, bağlantı, sayaç ve fotoğraf yalnız bu sayıyı izler. Her hizmet kendi rengini, metnini ve bağlantısını taşıyan tam bir katmandır; fotoğraf destesi kendi kutusunda (maske) hareket eder ve hiçbir metnin üzerinden geçmez.
- **Geri dönüş.** Başvuruya giderken konum `history.state.crY` içine yazılır; dönüşte ilk boyamadan önce konum ve hizmet birlikte kurulur, giriş animasyonu oynamaz.
- **Kendi kapağını yap.** Dördüncü sahnede portre bir dergi kapağıdır (`Cover.tsx`): YOCA CREATORS başlığı, portre, altında kategori şeridi. Üç konu vurgu rengini ve şerit yazısını değiştirir; formu doldurmaz.
- **Telefonda galeri.** Ortada bir hizmet, altında tam adı ve bağlantısı; komşular kenardan görünür. Dokunma, kaydırma ve ok tuşları ortadaki hizmeti değiştirir.
- **Çerez kutusu.** Geniş ekranda kutu açıkken 01–06 kontrolleri kutunun gerçek yüksekliği kadar yukarı çıkar.

### V6.2

- **Renk dairesi yalnız arka planı açar.** Metin tek katmandır ve hiçbir karede kesilmez: eski hizmetin metni çekilir, renk ve fotoğraf değişir, yeni metin kendi renginin üzerinde gelir. Her kare o anki sayıyı kovalar; yarıda kalan animasyon olmaz.
- **Tek kapak.** Elde tek portre olduğu için dördüncü sahnede yalnız Moda kapağı vardır; kategori düğmeleri kaldırıldı.

### V6.3

- **Üç kapak.** Moda (`creator`), Güzellik (`coverBeauty`) ve Seyahat (`coverTravel`) kapakları medya belgesinin fotoğraf yuvalarıdır; panelde Medya sayfasından değiştirilir. Konu seçimi fotoğrafı, şeridi ve vurgu rengini tek adımda değiştirir; başvuruya kategori aktarmaz. Fotoğrafı olmayan yuvanın düğmesi çıkmaz.
- **İki dönüşüm.** Marka talebi ve influencer başvurusu ayrı olaylardır (`lib/creators/measure.ts`).
