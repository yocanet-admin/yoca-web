# Yoca Creators — yayın durumu (yayın hazırlığı turu, 26 Aralık 2026)

Canlıya geçilmedi, canlı veritabanına dokunulmadı, gerçek alıcıya mesaj gitmedi, reklam açılmadı, harcama yapılmadı. Plan: `GO-LIVE.md`.

Test edilen kod: commit `4159723`, dal `feature/yoca-creators-v4`.

## Kararlar ve bekleyen onaylar

| Konu | Durum |
|---|---|
| Altı hizmetin sunulması | **Karar verildi** |
| Marka ve influencer başvurularının e-posta ve Telegram ile bildirilmesi | **Karar verildi**, kod hazır |
| GA4 ve Meta Pixel'in birlikte kurulması | **Karar verildi**, kod hazır; hesaplar kurulmadı |
| On bir konsept fotoğraf (yapay zekâ, etiketli) | Önizlemede korunuyor |
| Bildirim hedefleri (e-posta adresi, Telegram grubu) | Kullanıcı doğrulayacak; canlı ayarlar okunmadı |
| GA4 için Google hesabı | Kullanıcı seçecek (açık hesapta Yoca mülkü yok) |
| Meta için işletme portföyü | “Yoca” portföyü var; kullanıcı onaylayacak |
| Geri dönüş sorumlusu, yedek, yayın saati | Açık |
| Aydınlatma metni ve çerez kutusu metni | Hukuki gözden geçirme bekliyor |
| Vercel Analytics'in ana sitede de izne bağlanması | Karar yok (şu an yalnız Creators'ta izne bağlı) |
| Ana site alt bilgisine “Çerez tercihleri” bağlantısı | Karar yok (şu an yalnız Creators'ta) |
| Canlı veritabanında v33, v34, v35 | Onay yok |
| Site yayını | Onay yok |
| Gerçek alıcılara deneme bildirimi | Onay yok |
| Reklam başlatma | Onay yok |

## Bu turda yapılanlar

**Bildirim.** E-posta ve Telegram sonucu kayıtta ayrı tutulur (`notify_channels`, v35): gönderildi, gönderilemedi (servis reddetti), sonuç belirsiz (zaman aşımı, 5xx), gönderilmedi (kapalı ya da ayarlı değil). Mesajda yalnız tür, hizmet, dil ve ortamın kendi paneline bağlantı vardır; ad, e-posta, telefon, hesap ve form metni iki kanalda da yoktur. Panelde kayıt ayrıntısında, yalnız yöneticinin kullanabildiği “Bildirimi yeniden gönder” düğmesi yalnız başarısız kanalı gönderir. Kanal veritabanında tek adımda ayrılır; çift basış, ikinci sekme ya da ikinci yönetici ikinci mesaj üretmez. Yeni kayıt, geçmiş satırı ya da ölçüm olayı oluşmaz. Otomatik tekrar yoktur. Belirsiz Telegram sonucu elle de yinelenmez (iki kez gitmesin diye); belirsiz e-posta ilk denemenin anahtarıyla yinelenir, servis ilkini aldıysa ikinciyi atar.

**İzin ve ölçüm.** Çerez kutusunda analiz ve pazarlama ayrı seçilir. Seçim yapılmadan ve “Yalnızca Zorunlu” ile hiçbir isteğe bağlı ölçüm başlamaz. Analiz izni: GA4 ve (Creators sayfalarında) Vercel Analytics. Pazarlama izni: Meta Pixel. Eski “kabul” kaydı pazarlama izni sayılmaz. Creators alt bilgisindeki “Çerez tercihleri” ile izin geri alınır; o andan sonra olay gitmez, servis çerezleri silinir. Başvuru her tercihte kaydedilir; izinsiz gönderilen başvuru sonradan bildirilmez. Gerçek servisler yalnız production derlemesinde yüklenir; önizleme ve yerel ortam aynı çağrıları tarayıcı içindeki yerel alıcıya yazar, dışarı istek çıkmaz. Ana siteye etkiler: `GO-LIVE.md`, 3. bölüm.

## Test sonuçları

Üç ayrı düzey ayrı yazıldı: **test tablosuna yazma** (yoca-staging yakalama tablosu ya da yerel alıcı), **servis kabulü** (Resend, Telegram, Google, Meta'nın isteği kabul etmesi), **gerçek teslim** (gelen kutusu, Telegram grubu, platform paneli).

| Test | Nerede | Sonuç |
|---|---|---|
| Birim testleri (kanal özeti, yeniden gönderme kuralı, izin okuma, Creators yolu dahil) | Yerel | 349 geçti |
| Başvuru API testleri, boş veritabanına v1–v35 sırayla | Yerel | 29 geçti |
| v35: uygulama, geri alma, yeniden uygulama; işlevler ziyaretçiye ve oturum açmış kullanıcıya kapalı | Yerel | Geçti |
| Bildirim kanalları ve yeniden gönderme (aşağıdaki tablo) | Yerel test alıcısı | 28 geçti |
| Paneldeki düğme: görünme, çift basış, sonuç metni | Yerel, Chromium | Geçti |
| İzin matrisi ve dönüşüm sayımı (aşağıdaki tablo) | Yerel, Chromium, yerel alıcı | 23 geçti |
| 03 Lansman, 06 Dijital PR, influencer: tek kayıt, tek e-posta, doğru panel bağlantısı, izin durumuna göre olaylar | yoca-staging, gerçek Chrome | Geçti (aşağıda) |
| “Bildirimi yeniden gönder”, çift basış | yoca-staging, gerçek Chrome | Geçti: tek yeni e-posta, kayıt ve geçmiş sayısı aynı |

Önceki turların testleri (sahne 47, kapaklar 18) bu turda yeniden çalıştırılmadı; o dosyalara dokunulmadı.

### yoca-staging'de üç kayıt

| Form | İzin durumu | Kayıt | E-posta | Telegram | Panel bağlantısı | Ölçüm (yerel alıcı ve ağ) |
|---|---|---|---|---|---|---|
| 03 Lansman | Seçim yapılmadı | 1 (`04b29e50…`) | Test tablosuna 1 yazıldı | Gönderilmedi: staging'de bot anahtarı yok | Staging paneli, doğru kayıt ve hizmet | GA4, Meta, Vercel: hiçbiri. Sayfa görüntüleme isteği de yok |
| 06 Dijital PR | Yalnız analiz | 1 (`dadea240…`) | Test tablosuna 1 yazıldı | Gönderilmedi (aynı neden) | Staging paneli | GA4 `generate_lead` (`digitalpr`) 1, Vercel `/event` HTTP 200 1, Meta yok |
| Influencer | Analiz ve pazarlama | 1 (`8d24b5b3…`) | Test tablosuna 1 yazıldı | Gönderilmedi (aynı neden) | Staging paneli, başvurular listesi | GA4 `creator_application_submit` 1, Meta `CreatorApplication` 1, Vercel `/event` 1; `generate_lead` ve `Lead` yok |

Her formda düğmeye iki kez basıldı; tek istek ve tek kayıt oluştu. “Reddedildi” ve “yalnız pazarlama” durumları staging'de sayfa düzeyinde denendi (reddedildi: hiçbir şey başlamadı; yalnız pazarlama: yalnız Meta sayfa görüntüleme, Vercel isteği yok); bu iki durumda başvuru gönderimi yerelde denendi. Başvurudan sonra yenileme staging'de ek olay üretmedi. Hiçbir durumda Google ya da Meta'ya istek çıkmadı ve çerez oluşmadı (önizleme yerel alıcı kullanır). Lansman kaydının e-posta sonucu yeniden gönderme denemesi için elle “gönderilemedi” yapıldı, düğmeyle yeniden “gönderildi” oldu.

### İzin matrisi (yerel)

| Durum | Başvuru | GA4 | Vercel | Meta |
|---|---|---|---|---|
| Seçim yok | Kaydedildi | Yok | Yok | Yok |
| Reddedildi | Kaydedildi | Yok | Yok | Yok |
| Yalnız analiz | Kaydedildi | 1 | 1 | Yok |
| Yalnız pazarlama | Kaydedildi | Yok | Yok | 1 |
| Tümü | Kaydedildi | 1 | 1 | 1 |
| Eski “kabul” kaydı | Kaydedildi | 1 | 1 | Yok |
| İzin başvurudan sonra verildi | Kaydedildi | Geriye dönük olay yok | Yok | Yok |
| İzin geri alındı, sonra başvuru | Kaydedildi | Yok | Yok | Yok |

Ek dönüşüm üretmeyenler: çift basış, yenileme, geri ve ileri, doğrulama hatası, HTTP 429 (saatlik sınır), HTTP 503 (veritabanı kapalı). Olaylarda ad, adres, hesap, form metni ve kayıt kimliği yok.

### Bildirim durumları (yerel test alıcısı)

| Durum | Kayıtta | Yeniden gönder |
|---|---|---|
| İki kanal da çalışıyor (marka, influencer) | E-posta gönderildi, Telegram gönderildi; birer mesaj | Düğme yok; istek gelse de bir şey gitmez |
| E-posta reddedildi (4xx) | E-posta gönderilemedi, Telegram gönderildi | Aynı anda üç istek: tek e-posta, Telegram yok |
| Telegram reddedildi (4xx) | Telegram gönderilemedi, e-posta gönderildi | İki istek: tek Telegram mesajı, e-posta yok |
| Telegram belirsiz (502) | Telegram sonuç belirsiz | Gönderilmez; panel grubu kontrol etmeyi söyler |
| E-posta belirsiz (servis aldı, yanıt gecikti) | E-posta sonuç belirsiz | Aynı anahtarla yinelenir; ikinci e-posta oluşmaz |
| E-posta 500, teslim yok | E-posta sonuç belirsiz | Eksik tek e-posta gider |
| Bildirimler kapalı | İkisi de gönderilmedi | Gönderilecek bir şey yok |
| Oturumsuz ya da yönetici olmayan | — | Reddedilir (401 / 403) |

## Doğrulanmayanlar

Bunlar geçmiş sayılmaz:

- **Servis kabulü ve gerçek teslim:** Resend'in gerçek kabulü, gelen kutusuna teslim, Telegram Bot API'nin kabulü, gruba teslim. Staging'de e-posta yalnız yakalama tablosuna yazılır; Telegram hiç denenemez (anahtar yalnız canlıda). Telegram yolu yalnız yerel test alıcısında denendi.
- **GA4 DebugView, Meta Test Events, Vercel Analytics paneli:** üçü de doğrulanmadı. GA4 mülkü ve Meta veri kaynağı yok; gerçek `gtag` ve `fbq` çağrıları hiç çalışmadı, yalnız yerel alıcıya yazılan karşılıkları görüldü. Vercel için yalnız isteğin HTTP 200 döndüğü görüldü.
- Gerçek betiklerle izin geri alma (GA `ga-disable`, Meta `consent revoke`, çerez silme) yalnız kod olarak var; canlı kimliklerle denenmedi.
- Canlı CSP ile `connect.facebook.net` ve `www.facebook.com` istekleri.
- Gerçek iPhone ve Android; WebKit ve Firefox (bu ortamda kurulamadı).
- Canlı veritabanında v33, v34, v35; canlı bildirim ayarları.
