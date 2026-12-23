# Yoca Creators — tasarım sistemi

**Fikir:** Yoca koyu ve sistemli; Creators aydınlık, yüksek sesli ve hareketli. Ortak bağ lime rengi ve logonun eğik karesi.

## Renk

| Ad | Değer | Kullanım |
|---|---|---|
| Lime | `#A2FF00` | Marka bağı, ana vurgu |
| Siyah | `#0A0A0A` | Yazı, çubuk, plaka |
| Kırık beyaz | `#F6F3EC` | Ana zemin |
| Krem | `#EADFCB` | İkinci zemin |
| Grafit | `#2B2A28` | Teknoloji sahnesi |
| Domates | `#FF4A1C` | UGC bölümü, odak çerçevesi |
| Pembe | `#FFB3D9` | Üretici dünyası |
| Mor | `#7A5CFF` | Akademi |
| Gök, kehribar | `#9FD8FF`, `#FFC93C` | Film zeminleri |

Yazı lime, pembe, domates, gök ve kehribar üstünde her zaman siyahtır.

## Yazı

- Başlık: **Archivo** (SIL OFL 1.1), değişken genişlik 62–125, ağırlık 880. Türkçe ve Azerbaycanca harfler tam (ə dahil).
- Arapça başlık: **Noto Kufi Arabic** (SIL OFL 1.1).
- Metin: Manrope (Yoca ile ortak).
- Kinetik kural: harfler imlece yaklaştıkça genişler, seçili hizmet 72'den 104 genişliğe açılır.

## Logo

`public/creators/brand/`: yatay, dikey, kompakt ve "Powered by" imzası; koyu ve açık zemin için. YOCA çizimleri özgün dosyadan aynen alındı, CREATORS logonun eğimiyle (%8,45) kesilmiş plakada durur. Bütün yazılar çizgiye çevrildi.

## Hareket

- Üst çubukta tek düğme bütün filmleri ve kendiliğinden hareketi durdurur (WCAG 2.2.2).
- "Hareketi azalt" ve "veri tasarrufu" açıksa filmler oynamaz, afiş karesi görünür.
- Filmler yalnız ekrandayken yüklenir ve oynar.
