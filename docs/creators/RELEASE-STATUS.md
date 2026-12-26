# Yoca Creators — yayın durumu (V6.3.1, 26 Aralık 2026)

Canlıya geçilmedi, reklam açılmadı. Plan: `GO-LIVE.md`.

## Bekleyen onaylar

| Konu | Kimde | Durum |
|---|---|---|
| Altı hizmetin kapsamı ve sözleri | Kullanıcı | Bekliyor |
| On bir konsept fotoğrafın (yapay zekâ, etiketli) yayında kalması | Kullanıcı | Bekliyor |
| Gerçek bildirim hedefleri (e-posta, Telegram) | Kullanıcı | Bekliyor |
| Site yayını | Kullanıcı | Onay yok |
| Reklam platformu ve ölçümü (GA4 kimliği ya da Meta pikseli) | Kullanıcı | Karar yok; ikisi de kurulu değil |
| Reklam başlatma | Kullanıcı | Onay yok |
| Vercel olayının izne bağlanıp bağlanmayacağı | Kullanıcı | Karar yok (şu an çerezsiz, izinsiz de gider) |

## Geçen testler

| Test | Nerede | Sonuç |
|---|---|---|
| Birim testleri | Yerel | 346 geçti |
| Başvuru API testleri (v34 kodlarıyla yazma, okuma, roller, izinler) | Yerel, boş veritabanına v1–v34 sırayla | 29 geçti |
| Sahne kontrolleri (hizmet geçişi, geri dönüş, galeri, çerez kutusu, TR/EN/AZ/AR, hareketi azalt) | Yerel, Chromium 1440×900 ve 390×844 | 47 geçti |
| Kapaklar: yavaş ağ, ilk seçim, hızlı yön değişimi, yüklenemeyen görsel, başvuruya geçiş, geri ve ileri, doğrudan giriş | Yerel, Chromium iki boyut | 18 geçti |
| Ölçüm: tek olay, çift basış, yenileme, geri/ileri, doğrulama hatası, HTTP 503, izin reddi | Yerel test alıcısı | Geçti |
| 03 Lansman, 06 Dijital PR, influencer başvurusu: tek kayıt, doğru hizmet, tek bildirim, doğru bağlantı | yoca-staging, gerçek Chrome | Geçti (V6.2 ve V6.3 turları) |

## Yapılmamış ya da doğrulanamamış

- Gerçek iPhone ve Android; WebKit ve Firefox (bu ortamda kurulamadı).
- GA4 DebugView, Meta Test Events, Vercel Analytics paneli.
- Telegram bildirimi ve bildirim hatası (staging'de anahtar yok; e-posta yalnız yakalama tablosuna yazılıyor).
- Canlı veritabanında v33 ve v34.
