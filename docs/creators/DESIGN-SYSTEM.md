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

## Oynatıcı (V4)

- Dikey film her zaman tam görünür (9:16). Üzerine yazı ya da düğme konmaz; konsept bilgisi, altyazı ve düğmeler filmin yanındaki ya da altındaki siyah alandadır.
- Altyazıya iki satırlık yer her zaman ayrılır, düğmeler kımıldamaz. Kısa ve geniş ekranda düğmeler filmin altına iner.
- İlk ekran başlığı geniş ekranda iki satırdır (`hero.lines`); satır genişliği dile göre `--fit` ile ayarlanır.
