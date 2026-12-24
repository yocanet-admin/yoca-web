# Yoca Creators — tasarım sistemi (V5)

**Fikir: marka ne satın alacağını, Yoca'nın fikre ne kattığını ilk ekranda görsün.** Solda teklif, ortada tek film, yanında o filmin sorusu, fikri ve önerilen kullanımı. Başka örnek seçilince üçü birlikte değişir. Ana sayfa markaya, `/apply` üreticiye konuşur.

## Renk

| Ad | Değer | Kullanım |
|---|---|---|
| Lime | `#A2FF00` | İlk ekrandaki tek yeşil düğme (teklif), odak, üretici alanı |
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
- Telefonda sıra: başlık, açıklama, teklif, film ve yanında örnek seçimi, söylenen satır, etiket, düğmeler, fikir. Ürün ilk ekranda görünür. Geniş ekranda teklif, film ve fikir yan yana.
- “Örnekleri izle” açık filmi görünür alana getirir ve baştan oynatır; hareket istemeyen ziyaretçide film yalnız bu istekle oynar.
- Örnek değişince ses ve altyazı tercihi korunur. Aynı anda tek film oynar.
- Karşılaştırmada yalnız seçili açı görünür. Kaydırma geçişi bitince ikinci yüz arkada kalmaz.
- Nasıl çalışıyoruz (`Flow.tsx`): film kenardan kenara. Geniş ekranda beş açıklama durakların altında; telefonda filmin hemen altında yalnız o adımın açıklaması ve beş numara, yükseklik sabit. Film soldan sağa aktığı için geniş ekranda sıra her dilde soldan sağa. Film çalışırken adım seçmek oradan sürdürür, dururken yalnız o anı gösterir. Hareket istemeyen ziyaretçi son durumu ve beş açıklamayı görür.
- Başlık yazısı erken yüklenir, yedek yazı aynı genişliktedir; film yer değiştirmez.

## Metin kuralları (Türkçe)

- Ortak alanlar tarafsız, marka alanları “siz”, üretici başvurusu ve rehberler “sen”. Bir metinde ikisi karışmaz. Form metinleri `form`, markaya özel karşılıkları `form.brand` altında.
- Adlar: Influencer Marketing, influencer kampanyası, marka elçiliği, UGC video üretimi. “İş birliği” kullanılmaz. Eski ifadeleri `tests/creators.test.ts` arar.
- Önerilen kullanım öneridir; yayın, müşteri sonucu ya da performans gibi yazılmaz. Yapay zekâ notu yalnız konsept filmlerin yanında çıkar.
- Yayın hesabı ile reklam kullanımı ayrı kararlardır. Fiyat, süre, sınırsız revizyon ya da sonuç sözü verilmez.
- Üst menü: Örnekler, Hizmetler, Akademi ve üretici girişi her genişlikte görünür. Üretici formunda onun yerine teklif bağlantısı durur.
- Okuma süresi metnin kelime sayısından hesaplanır (dakikada 210 kelime, üç dakikanın altında saniyesiyle).
