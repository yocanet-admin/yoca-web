# Yoca Creators — canlıya geçiş planı

Bu belge bir hazırlıktır. Hiçbir adımı çalıştırılmadı. Site yayını ve reklam başlatma iki ayrı karardır; ikisine de onay verilmedi. Geçen testler ve bekleyen onaylar `RELEASE-STATUS.md` dosyasındadır.

Kaynak: dal `feature/yoca-creators-v4`. Canlı proje `niopjfgucjbigelqzame`, test projesi `yoca-staging`.

## 0. Yayın öncesi kayıt

| Alan | Değer |
|---|---|
| Yayınlanacak, test edilmiş commit | `4159723` (dal `feature/yoca-creators-v4`). Sonraki commit'ler yalnız belge ise bu geçerlidir; kod değişirse testler yinelenir ve bu satır güncellenir. |
| Test edilen önizleme dağıtımları (yoca-staging, 26 Aralık 2026) | Üç form ve izin durumları: `dpl_CSfxDUBvgFGTvTJZYVRKAo1QYFdX` (commit `3913c30`). Panel bağlantısı ve “Bildirimi yeniden gönder”: `dpl_FAwcPCGZTWyC4Y4Rx1R7W2Cuc31k` (commit `4159723`, son kod). İki commit arasındaki fark yalnız bildirim metni ve bir panel notudur; o fark yerelde denendi. |
| O an canlıda olan dağıtım (geri dönüş hedefi) | `dpl_21dAAfrL1cCyuDHfYJfce7aAn1h5` — `main`, commit `ec3ab83`, 23 Aralık 2026. 26 Aralık'ta okundu; yayın günü Vercel → Deployments → Production “Current” satırıyla yeniden karşılaştırılır. |
| Geri dönüş sorumlusu ve ulaşılacağı kanal | **Açık** — kullanıcı belirleyecek |
| Veritabanı yedeği | **Açık** — canlı projede yedeğin varlığı ve tarihi yayın günü doğrulanacak (canlı projeye bu hazırlıkta bakılmadı) |
| Yayın saati ve izleme süresi | **Açık** |

“Açık” yazan satırlar dolmadan başlanmaz.

## 1. Kararlar ve bekleyen onaylar

Verilmiş kararlar (26 Aralık 2026):

- Altı hizmetin tamamı sunuluyor: influencer kampanyaları, PR ve ürün gönderimi, lansman ve etkinlik iletişimi, marka elçiliği, UGC ve içerik prodüksiyonu, dijital PR.
- Marka talebi de influencer başvurusu da ekibe **e-posta ve Telegram** ile bildirilir.
- GA4 ve Meta Pixel sıfırdan, birlikte kurulur. Önceki “piksel kurma” kararı bu planla değişti.
- On bir etiketli konsept fotoğraf önizlemede korunuyor.

Bekleyenler (her biri ayrı onay):

- [ ] Bildirim hedefleri: canlı paneldeki (Ayarlar) e-posta adresi ve Telegram grubu. Bu hazırlıkta canlı ayarlar okunmadı; kullanıcı doğrulayacak.
- [ ] GA4: hangi Google hesabında açılacağı; mülk ve akış kullanıcıyla birlikte kurulacak.
- [ ] Meta: hangi işletme portföyünde açılacağı; veri kaynağı kullanıcıyla birlikte kurulacak.
- [ ] Aydınlatma metnindeki yeni ölçüm cümlesi ve çerez kutusu metni (hukuki gözden geçirme).
- [ ] Canlı veritabanında v33, v34, v35.
- [ ] Site yayını.
- [ ] Gerçek alıcılara deneme bildirimi.
- [ ] Reklam başlatma.

## 2. Veritabanı (canlı proje)

Sıra: **yedek → şema (v33, v34, v35) → doğrulama sorguları → kod → iki deneme kaydı → trafik.** Ölçüm kimlikleri ve reklam en sondadır (5. bölüm).

Şema kurulmadan kod yayınlanırsa var olan kayıtlar etkilenmez; ama o süre içinde gönderilen **yeni talepler kaydedilemez ve kaçar** (ziyaretçi “kaydedilemedi” mesajını görür, bilgileri formda kalır, sunucuda iz kalmaz). Bu yüzden şema doğrulanmadan Creators'a trafik (menü bağlantısı, kampanya, reklam) açılmaz.

1. Yedek: Supabase → Database → Backups'ta bugünün yedeğinin varlığını doğrula.
2. `supabase/upgrade-v33-creators.sql` dosyasını çalıştır. Altı yeni tablo: `creators_requests`, `creators_notes`, `creators_events`, `creators_site`, `creators_consents`, `creators_academy`; özel depo `creators-media`. Var olan tabloları değiştirmez.
3. `supabase/upgrade-v34-creators-agency.sql` dosyasını çalıştır (yeni hizmet kodları; fotoğraflar için görünürlük işlevi).
4. `supabase/upgrade-v35-creators-notify.sql` dosyasını çalıştır: `creators_requests.notify_channels` sütunu (e-posta ve Telegram sonucu ayrı ayrı) ve yalnız sunucunun çağırabildiği iki işlev (`creators_notify_claim`, `creators_notify_done`). Yalnız ekleme yapar; var olan satırlar `{}` ile kalır. Tekrar çalıştırılabilir. Geri alma: `rollback-v35-creators-notify.sql` (sütunu ve iki işlevi kaldırır, kayıtlar ve özet durum yerinde kalır).
5. Doğrulama. Sıfır kayıt tek başına başarı ölçütü değildir; şunların hepsi görülmelidir:
   - Altı tablo var: `select table_name from information_schema.tables where table_schema = 'public' and table_name like 'creators_%' order by 1;` → 6 satır.
   - v34 kısıtı yerinde: `select pg_get_constraintdef(oid) from pg_constraint where conrelid = 'public.creators_requests'::regclass and pg_get_constraintdef(oid) like '%digitalpr%';` → 1 satır.
   - v35 yerinde: `select count(*) from information_schema.columns where table_name = 'creators_requests' and column_name = 'notify_channels';` → 1; `select has_function_privilege('anon', 'public.creators_notify_claim(uuid,text,text)', 'execute');` → `false`.
   - Depo özel: `select public from storage.buckets where id = 'creators-media';` → `false`.
   - Yazma ve okuma, kod yayınlandıktan hemen sonra, trafik açılmadan: siteden bir marka talebi (03 Lansman) ve bir influencer başvurusu gönder; panelde doğru listede ve `launch` hizmetiyle görün. Bu iki satır, şemanın v34 kodlarıyla yazıp okuduğunun kanıtıdır.

Test ortamında görülen: boş bir veritabanına şema ve v1–v34 dosyaları sırayla uygulanıyor (`tests/integration/setup-db.sh`), ardından API testleri v34 kodlarıyla (`launch`, `digitalpr`) yazıp okuyor. `yoca-staging` üzerinde v33 ve v34 25 Aralık 2026'da çalıştırıldı; o günden beri gönderilen talepler bu kodlarla yazılıp panelde okunuyor.

v35, `yoca-staging` üzerinde 26 Aralık 2026'da çalıştırıldı; yerelde uygulama, geri alma ve yeniden uygulama denendi. Kod v35'ten önce yayınlanırsa talepler yine kaydedilir ve bildirim gider; yalnız kanal ayrıntısı yazılmaz ve “Bildirimi yeniden gönder” görünmez.

V6–V6.3.1 işleri (sahne, kapaklar) veritabanı değişikliği gerektirmez.

## 3. Kod ve ortam değişkenleri

1. `feature/yoca-creators-v4` → `main` için PR aç; farkı gözden geçir.
2. Vercel ortam değişkenleri, **yalnız Production kapsamında**:
   - `NEXT_PUBLIC_GA4_ID` — GA4 web akışının ölçüm kimliği (`G-…`).
   - `NEXT_PUBLIC_META_PIXEL_ID` — Meta veri kaynağının (Pixel) sayısal kimliği.
   - İkisi de gizli değildir ama Preview ve Development kapsamına **eklenmez**. Eklenirse de çalışmaz: gerçek servisler yalnız production derlemesinde yüklenir; diğer ortamlar yerel alıcı kullanır (`lib/measurement.ts`).
   - `NOTIFY_RESEND_ENDPOINT` ve `NOTIFY_TELEGRAM_API` Production'da **tanımlı olmamalı** (yalnız test yakalama içindir).
   - Bildirim için `RESEND_API_KEY` ve `TELEGRAM_BOT_TOKEN` Production'da zaten tanımlı; değerlerine bakılmadı. Hedef adres ve grup panelde Ayarlar'dadır.
3. Kimlikler eklenmeden yayınlanırsa site çalışır; GA4 ve Meta yüklenmez, çerez kutusunda pazarlama seçeneği görünmez.
4. PR'ı birleştir; Vercel canlı dağıtımını bekle. Alan adı ve DNS değişmez.

### Ana Yoca sitesini etkileyen ortak değişiklikler

Bu dal yalnız Creators'ı değil, ortak bileşenleri de değiştirir. Yayınla birlikte ana sitede şunlar olur:

| Değişiklik | Ana sitedeki etkisi |
|---|---|
| Çerez kutusu (`components/ui/CookieConsent.tsx`) | Üçüncü bir seçenek gelir: “Tercihleri seç” (Analiz, Pazarlama ayrı). Pixel kimliği tanımlıysa metin pazarlamayı da anlatır. Dört dilde. |
| Kayıtlı tercih (`yoca_consent`) | Yeni biçim `{ analytics, marketing }`. Eski kayıt (`analytics` tek başına) geçerli kalır, pazarlama izni **sayılmaz**; kutu bu ziyaretçilere yeniden gösterilmez. |
| Meta Pixel | Pazarlama izni veren ziyaretçide sitenin her sayfasında yüklenir ve sayfa görüntülemeyi bildirir. Dönüşüm olayı yalnız Creators formlarından gider. |
| GA4 | Yükleme yolu aynı (izinle, tek betik); kimlik artık yalnız production derlemesinde okunur. İzin geri alınınca durur ve çerezleri silinir. |
| Vercel Web Analytics | Ana sitede **değişmedi** (çerezsiz, izinsiz sayar). Yalnız Creators sayfalarında analiz iznine bağlandı. Tutarlılık için ana sitede de izne bağlanması ayrı bir karardır; bağlanırsa ana site sayıları düşer. |
| CSP (`next.config.mjs`) | `connect.facebook.net` (betik) ve `www.facebook.com` (istek, görsel) eklendi. |
| Aydınlatma Metni (`app/privacy/page.tsx`) | Site ölçümü maddesine Meta Pixel, Creators'taki izin koşulu ve tercihin nasıl değiştirileceği eklendi. |
| “Çerez tercihleri” bağlantısı | Yalnız Creators alt bilgisinde. Ana sitenin alt bilgisine eklenmedi; pazarlama izni ana sitede de verilebildiği için eklenmesi önerilir (ayrı karar). |

## 4. Site yayını kabul ölçütleri (ilk 30 dakika)

- [ ] `yoca.net/tr/creators` açılıyor: ilk ekran, galeri, altı hizmet, üç kapak, kapanış.
- [ ] `/api/creators/environment` → `stage: production`, `creators: open`.
- [ ] 2.5'teki iki deneme kaydı: her biri panelde tek kayıt, doğru liste ve hizmet.
- [ ] Bildirim e-postası ve Telegram mesajı onaylanan hedefe geldi (gerçek alıcıya deneme ayrı onay ister); mesajda yalnız tür, hizmet ve bağlantı var; bağlantı doğru kaydı açıyor. Panelde kayıt ayrıntısı “E-posta: Gönderildi · Telegram: Gönderildi” gösteriyor.
- [ ] Bir kanal başarısızsa kayıt ayrıntısında “Bildirimi yeniden gönder” çıkıyor; yalnız o kanalı gönderiyor.
- [ ] Panel → Medya: on bir fotoğraf yuvası görünüyor; bir taslak aç, önizle, vazgeç.
- [ ] Vercel → Logs: `/api/creators/*` için hata yok.
- [ ] Çerez kutusu: seçim yapılmadan ve “Yalnızca Zorunlu” ile Google, Meta ve (Creators'ta) Vercel isteği yok; `_ga`, `_fbp` çerezi yok.
- [ ] İç raporlama: analiz izni verilmiş bir denemede Vercel Analytics → Events'te `creators_submit`, `form = brand-launch` ve `form = creator` ayrı görünüyor. Bu yalnız iç rapordur; reklam kabulü sayılmaz. İzin vermeyenlerin başvuruları burada görünmez; gerçek sayı paneldeki kayıtlardır.
- [ ] Deneme kayıtları panelde “test” notuyla işaretlendi (silme yok).
- [ ] TR, EN, AZ, AR ana sayfaları ve gerçek bir telefonda ilk ekran.

## 5. Ölçüm kurulumu ve reklam kabul ölçütleri (ayrı karar, site yayınından sonra)

Site yayınının geçmesi reklamın açılabileceği anlamına gelmez.

### 5.1 Hesaplar (kullanıcıyla birlikte)

26 Aralık'ta kullanıcının Chrome'unda yalnız bakıldı, hiçbir şey oluşturulmadı:

- Google Analytics: açık olan Google hesabında Yoca adında hesap ya da mülk **yok** (başka işlere ait hesaplar var). Hangi Google hesabının kullanılacağı açık.
- Meta: “Yoca” adında bir işletme portföyü **var** (0 reklam hesabı, 2 sayfa, 2 kişi). İçindeki veri kaynaklarına bakılmadı. Bu portföyün kullanılacağı kullanıcıdan onay bekliyor.

Kurulacaklar: GA4 mülkü “Yoca Web” (saat dilimi İstanbul, para birimi TRY) ve `yoca.net` web akışı; Meta'da web veri kaynağı “Yoca Web Pixel”. Hesap oluşturma ve sözleşme kabulü kullanıcıya aittir. GA4'te gelişmiş ölçümün form etkileşimi seçeneği kapatılır (formu kod bildirir; iki kez sayılmasın). Meta'da otomatik gelişmiş eşleştirme **kapalı** kalır (form bilgisi taşınmaz).

### 5.2 Olaylar

| Form | GA4 (analiz izni) | Meta (pazarlama izni) | Vercel (analiz izni) |
|---|---|---|---|
| Marka talebi | `generate_lead` · `service`, `campaign` | `Lead` · `content_category = brand`, `content_name = hizmet kodu` | `creators_submit` · `form = brand-{hizmet}` |
| Influencer başvurusu | `creator_application_submit` · `campaign` | `CreatorApplication` (özel olay) | `creators_submit` · `form = creator` |

Her kayıt için, sunucu kaydı onayladıktan sonra, servis başına bir olay. Ad, e-posta, telefon, sosyal hesap, kayıt kimliği ve form metni hiçbirine gitmez. İzin yokken gönderilen başvuru sonradan bildirilmez.

### 5.3 Reklam hedefini ayırma

- **Google (GA4 → Google Ads):** GA4 → Yönetici → Etkinlikler'de yalnız `generate_lead` “önemli etkinlik” olarak işaretlenir. `creator_application_submit` işaretlenmez ya da ayrı işaretlenip Google Ads'e **aktarılmaz**. Google Ads'te marka kampanyasının dönüşüm hedefi yalnız içe aktarılan `generate_lead` olur (kampanya düzeyinde hedef seçimi).
- **Meta:** Marka kampanyası “Potansiyel müşteriler” hedefiyle, dönüşüm olayı `Lead` seçilerek kurulur. Influencer başvurusu için Events Manager'da `CreatorApplication` olayından ayrı bir özel dönüşüm tanımlanır; yalnız influencer toplama kampanyasında kullanılır. `Lead` hiçbir influencer başvurusunda tetiklenmez.
- İki tür aynı kampanyanın hedefine birlikte konmaz.

### 5.4 Kabul ölçütleri

- [ ] `NEXT_PUBLIC_GA4_ID` ve `NEXT_PUBLIC_META_PIXEL_ID` yalnız Production'da tanımlı.
- [ ] **Marka dönüşümü, platformların kendi panelinde görüldü:** canlıda analiz ve pazarlama izniyle bir marka talebi gönderildi; GA4 DebugView'da `generate_lead` (`service = launch`), Meta Test Events'te `Lead` bir kez alındı.
- [ ] **Influencer olayı ayrıca test edildi:** bir başvuru gönderildi; `creator_application_submit` ve `CreatorApplication` ayrı olay olarak görüldü; `generate_lead` ve `Lead` sayısı artmadı.
- [ ] İzin verilmeden gönderilen bir denemede iki panelde de olay yok.
- [ ] Marka kampanyalarının optimizasyon hedefi yalnız marka dönüşümü (5.3).
- [ ] Reklam hedefi açık alan adındaki adres (Vercel giriş korumalı önizleme adresi asla).
- [ ] Reklam adreslerinde `utm_source`, `utm_medium`, `utm_campaign` kısa ve kişisel bilgi içermeyen etiketler.

## 6. Geri dönüş (standart)

Standart geri dönüş **yalnız uygulamayı** eski sürüme alır. Tablolar, kayıtlar ve medya yerinde kalır; SQL çalıştırılmaz.

1. Vercel → Deployments → 0. bölümde yazılan önceki canlı dağıtım (`dpl_21dAAfrL1cCyuDHfYJfce7aAn1h5`, yayın günü doğrulanmış haliyle) → Promote (Instant Rollback). Yapan: 0. bölümdeki geri dönüş sorumlusu.
2. `yoca.net` eski haliyle açıldığını doğrula.
3. Geri dönüş anına kadar gelen Creators kayıtları veritabanında durur; panel eski sürümde yoksa kayıtlar Supabase'den okunur.
4. v33–v35 yerinde kalır; eski uygulama bu tabloları kullanmaz, v35 sütunu eski kodu etkilemez.
5. Yalnız ölçümü kapatmak için geri dönüş gerekmez: Production'daki `NEXT_PUBLIC_GA4_ID` / `NEXT_PUBLIC_META_PIXEL_ID` silinip yeniden dağıtılır.
6. Sorun giderilince yeniden yayın, aynı şemayla yapılır.

Yalnız bir sürümden vazgeçmek için `main` üzerinde ilgili commit'ler `git revert` edilir; veritabanı yine değişmez.

## 7. Creators'ı tümüyle kaldırmak (olağan geri dönüş değildir)

Bu, geri dönüş değil kalıcı bir kaldırmadır: `rollback-v35-creators-notify.sql`, `rollback-v34-creators-agency.sql` ve `rollback-v33-creators.sql` (bu sırayla) bütün Creators kayıtlarını siler. Ayrı bir karar ve ayrı bir plan ister; bu belge onu çalıştırmayı kapsamaz. O plan en az şunları içermelidir:

- **Altı tablonun tamamının yedeği:** `creators_requests`, `creators_notes`, `creators_events`, `creators_site`, `creators_consents`, `creators_academy`. Yalnız bir kısmını almak geçmişi, medya sürümlerini ve Akademi'yi kaybettirir.
- **Özel depodaki dosyalar:** `creators-media` içindeki her dosya, yollarıyla birlikte.
- **İlişkiler:** notların ve geçmişin taleplere, izinlerin medya kayıtlarına, medya belgesindeki adreslerin depodaki dosyalara bağlandığı kimlikler korunarak.
- **İzole geri yükleme testi:** yedek boş bir test projesine yüklenir; kayıt sayıları, bir talebin notları ve geçmişi, bir medya sürümünün dosyaları açılarak doğrulanır. Bu test geçmeden silme yapılmaz.
