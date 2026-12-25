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

## Hareket (kütüphanesiz)

- **Açılış** (`creators.css`, `cr-rise`): başlık satırları 500 ms içinde yükselir, kadraj işaretleri yerine oturur. Ziyaret başına bir kez, her şey ilk çizimde görünürdür.
- **Kontak baskı** (`Opening.tsx`): kaydırma payı `--p`. Fotoğraf yalnız `transform` ve `clip-path` ile küçülür, oranı değişmez. Kaydırma kilitlenmez. Telefonda fotoğraf yerinde kalır; altındaki ana kare daralır, iki küçük kare kenarlardan açılır.
- **Hizmetler** (`Services.tsx`): işaret satırdan satıra kayar, fotoğraf maskeyle değişir. Her ad bir düğmedir. Seçim tarayıcı geçmişinde durur, geri dönünce aynı hizmet açıktır.
- **Başvuru geçişi** (`Way.tsx`): tarayıcının View Transitions özelliği. Yoksa, sayfa 600 ms içinde gelmezse ya da hareket azaltılmışsa normal gezinme olur.
- "Hareketi azalt": üç kare hazır durur, hiçbir içerik kaybolmaz. JavaScript kapalıyken de aynı.

## Fotoğraf

- `Pic.tsx`: AVIF ve WebP, dört genişlik; açılışta telefon için ayrı dikey kadraj. İlk fotoğraf hemen, kalanı görünmeye yaklaşınca yüklenir.
- Yapay zekâ görseli her yerde "Konsept görsel · Yapay zekâ" yazısını taşır. Kişilere ad, takipçi sayısı ya da Yoca temsili yazılmaz.

## Metin kuralları (Türkçe)

- Marka alanları “siz”, influencer alanları ve rehberler “sen”. Bir metinde ikisi karışmaz.
- “İş birliği” kullanılmaz; eski ifadeleri `tests/creators.test.ts` arar.
- Gönderim için paylaşım, dijital PR için haber çıkışı garantisi verilmez. Başvuru temsil, ürün ya da ücretli proje sözü değildir.
- Fiyat, süre, sınırsız revizyon, sonuç ya da rakam yazılmaz.
