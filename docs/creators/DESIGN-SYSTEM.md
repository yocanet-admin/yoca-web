# Yoca Creators — tasarım sistemi (V4)

**Fikir: ürünü anlatan insanı görelim.** İlk karede bir üretici ziyaretçiye bakıp konuşur. Yazı filmin yanında durur, üstüne binmez; filtre yok. Kamera arkası ikinci bölümdedir.

## Renk

| Ad | Değer | Kullanım |
|---|---|---|
| Lime | `#A2FF00` | Ana çağrı, odak, Academy şeridi |
| Siyah | `#0A0A0A`, `#141210` | Yazı, altyazı, kapanış |
| Kırık beyaz | `#F6F3EC` | Ana zemin |
| Havlu mavisi | `#C9DDE8` | İki bakış |
| Kum | `#E4DCCB` | Hizmetler |

Lime zeminde yazı siyahtır. Açık zeminde lime yazı kullanılmaz.

## Yazı

- Başlık: **Archivo**, ağırlık 610, genişlik 90 (SIL OFL 1.1). Yalnız bu kesim gönderilir (iki dosya, 28 KB).
- Arapça başlık: **Noto Kufi Arabic**, ağırlık 650 (SIL OFL 1.1).
- Metin: Manrope (Yoca ile ortak).

## Logo

`public/creators/brand/`: yatay, dikey, kompakt ve "Powered by" imzası; koyu ve açık zemin için.

## Hareket

- Filmler sessiz başlar; duraklat, ses ve altyazı düğmesi var. Ekrandan çıkınca durur.
- "Hareketi azalt" ya da "veri tasarrufu" açıksa ilk kare ve oynat düğmesi kalır, film indirilmez.
- İki bakış: dikey film tezgâhtaki telefonun içinden büyür (0,55 sn) ve aynı andan devam eder. Ses ve duraklatma tercihi korunur.
- Uzun kaydırma kilidi yok.

## Oynatıcı (V4.1)

- Dikey film her zaman kendi oranında ve tam görünür. Üzerine yazı ya da düğme konmaz, kenarına siyah ya da bulanık dolgu eklenmez.
- Açılış filmi (`layout="open"`): hemen altında tek satır (konsept bilgisi, oynat, ses, altyazı, tam ekran), onun altında altyazı için sabit iki satırlık yer. Altyazı değişince düğmeler ve sayfa kımıldamaz.
- Filme dokunmak ya da son düğme tam ekran açar. Aynı oynatıcı büyür, an ve altyazı korunur; Esc ya da düğme kapatır.
- Telefonda sıra: başlık, açıklama, iki düğme, söylenen satır, film, düğme satırı. İlk satır film başlamadan da görünür; altyazı kapatılınca yeri korunur. Geniş ekranda sol metin, sağ film.
- Örnek kartları (`layout="under"`) ve karşılaştırma siyah şeridi korur.
- Karşılaştırmada yalnız seçili açı görünür. Kaydırma geçişi bitince ikinci yüz arkada kalmaz.
- Nasıl çalışıyoruz (`Flow.tsx`): film kenardan kenara. Geniş ekranda beş açıklama durakların altında; telefonda filmin hemen altında yalnız o adımın açıklaması ve beş numara, yükseklik sabit. Film soldan sağa aktığı için geniş ekranda sıra her dilde soldan sağa. Film çalışırken adım seçmek oradan sürdürür, dururken yalnız o anı gösterir. Hareket istemeyen ziyaretçi son durumu ve beş açıklamayı görür.
- Başlık yazısı erken yüklenir, yedek yazı aynı genişliktedir; film yer değiştirmez.

## Metin kuralları (Türkçe)

- Ortak alanlar tarafsız, marka alanları “siz”, üretici başvurusu ve rehberler “sen”. Bir metinde ikisi karışmaz. Form metinleri `form`, markaya özel karşılıkları `form.brand` altında.
- Adlar: Influencer Marketing, influencer kampanyası, marka elçiliği, UGC içerik üretimi. “İş birliği” kullanılmaz. Eski ifadeleri `tests/creators.test.ts` arar.
- Örnek videoların tanıtım cümlesi yalnız koddaki iki film gösterilirken çıkar; medya değişirse genel cümle gelir. Yapay zekâ notu yalnız konsept filmler için yazılır.
- Üst menü: geniş ekranda iki düğme, 768 pikselden dar ekranda “Başla” iki yolu açar, form sayfalarında yalnız diğer yol görünür.
- Okuma süresi metnin kelime sayısından hesaplanır (dakikada 210 kelime, üç dakikanın altında saniyesiyle).
