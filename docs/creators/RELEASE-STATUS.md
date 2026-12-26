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

## Yayın provası bulguları (26 Aralık)

**Bildirim bağlantısı.** Bağlantı artık ortamın kendi panelinden üretilir (`adminBase`, `lib/creators/environment.ts`): canlıda `yoca.net`, önizlemede dalın sabit adresi (`VERCEL_BRANCH_URL`, istenirse `CREATORS_ADMIN_URL`). Önizlemenin kendi adresi yoksa bağlantı hiç eklenmez; canlıya düşülmez. Bağlantıda yalnız kayıt kimliği vardır.

**Bildirim hatası** (yerel test alıcısı, servis HTTP 500): kayıt tek satır olarak kalır, durumu `error` olur, panelde Genel bakış uyarısında ve kayıt ayrıntısındaki “Ekip bildirimi” satırında görünür. Aynı formun yeniden gönderimi ikinci kayıt açmaz. Yeniden gönderme yolu ve kuyruk yoktur. Önerilen en küçük çözüm: kayıt ayrıntısına yalnız yöneticinin görebildiği “Bildirimi yeniden gönder” düğmesi; mevcut `notifyCreators` işlevini aynı kayıt için çağırır, yeni kayıt açmaz, sonucu `notify_status` alanına yazar.

**Ölçüm.** Vercel Analytics betiği önizlemede yüklenir; adresi `/_vercel/insights` değil, dağıtıma özgü gizlenmiş bir yoldur (`/<kod>/script.js`, `/view`, `/event`). Sayfa görüntüleme ve `creators_submit` istekleri HTTP 200 döner. Çerez seçimi bu istekleri değiştirmez: seçim yapılmadan, “Yalnızca Zorunlu” ve “Tümünü Kabul Et” sonrasında aynı istekler gider. GA4 kimliği olmadığı için kabul sonrasında da Google isteği ve `_ga` çerezi oluşmaz.

Ret sonrası Vercel ölçümünü durdurmak için önerilen değişiklik (uygulanmadı): `components/ui/VercelAnalytics.tsx` içinde `beforeSend`, kayıtlı tercih `analytics: false` ise `null` döndürür; `lib/creators/measure.ts` içindeki `track` çağrısı da `allowed()` koşuluna alınır. Seçim yapılmamış ziyaretçi için davranış ayrıca karara bağlanmalıdır. Başvuru kaydı ölçümden bağımsızdır.

## Yapılmamış ya da doğrulanamamış

- Gerçek iPhone ve Android; WebKit ve Firefox (bu ortamda kurulamadı).
- GA4 DebugView, Meta Test Events, Vercel Analytics paneli.
- Telegram bildirimi ve bildirim hatası (staging'de anahtar yok; e-posta yalnız yakalama tablosuna yazılıyor).
- Canlı veritabanında v33 ve v34.
