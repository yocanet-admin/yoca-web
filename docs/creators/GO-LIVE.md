# Yoca Creators — canlıya geçiş planı

Bu belge bir hazırlıktır. Hiçbir adımı çalıştırılmadı. Site yayını ve reklam başlatma iki ayrı karardır; ikisine de onay verilmedi. Geçen testler ve bekleyen onaylar `RELEASE-STATUS.md` dosyasındadır.

Kaynak: dal `feature/yoca-creators-v4`. Canlı proje `niopjfgucjbigelqzame`, test projesi `yoca-staging`.

## 0. Yayın öncesi kayıt (doldurulacak)

| Alan | Değer |
|---|---|
| Yayınlanacak, test edilmiş commit | ……… (staging'de denenen son commit; RELEASE-STATUS.md) |
| O an canlıda olan dağıtımın kimliği (`dpl_…`) | ……… (Vercel → Deployments → Production, Current) |
| Geri dönüş sorumlusu ve ulaşılacağı kanal | ……… |
| Yayın saati ve izleme süresi | ……… |

Bu tablo dolmadan başlanmaz. Önceki dağıtım kimliği olmadan geri dönüş aranarak yapılır; o yüzden önce yazılır.

## 1. Bekleyen onaylar (kullanıcı kararı)

- [ ] Sitedeki altı hizmetin kapsamı (IMPLEMENTATION-STATUS, “Yayın öncesi doğrulanacaklar”) ekipçe verilecek.
- [ ] Yapay zekâ ile üretilmiş on bir konsept fotoğraf etiketli haliyle yayında kalacak.
- [ ] Gerçek bildirim hedefleri: canlı paneldeki (Ayarlar) e-posta adresi ve Telegram grubu doğru.

## 2. Veritabanı (canlı proje)

Sıra: **önce şema, sonra kod, en son form trafiği.**

Şema kurulmadan kod yayınlanırsa var olan kayıtlar etkilenmez; ama o süre içinde gönderilen **yeni talepler kaydedilemez ve kaçar** (ziyaretçi “kaydedilemedi” mesajını görür, bilgileri formda kalır, sunucuda iz kalmaz). Bu yüzden şema doğrulanmadan Creators'a trafik (menü bağlantısı, kampanya, reklam) açılmaz.

1. Yedek: Supabase → Database → Backups'ta bugünün yedeğinin varlığını doğrula.
2. `supabase/upgrade-v33-creators.sql` dosyasını çalıştır. Altı yeni tablo: `creators_requests`, `creators_notes`, `creators_events`, `creators_site`, `creators_consents`, `creators_academy`; özel depo `creators-media`. Var olan tabloları değiştirmez.
3. `supabase/upgrade-v34-creators-agency.sql` dosyasını çalıştır (yeni hizmet kodları; fotoğraflar için görünürlük işlevi).
4. Doğrulama. Sıfır kayıt tek başına başarı ölçütü değildir; şunların hepsi görülmelidir:
   - Altı tablo var: `select table_name from information_schema.tables where table_schema = 'public' and table_name like 'creators_%' order by 1;` → 6 satır.
   - v34 kısıtı yerinde: `select pg_get_constraintdef(oid) from pg_constraint where conrelid = 'public.creators_requests'::regclass and pg_get_constraintdef(oid) like '%digitalpr%';` → 1 satır.
   - Depo özel: `select public from storage.buckets where id = 'creators-media';` → `false`.
   - Yazma ve okuma, kod yayınlandıktan hemen sonra, trafik açılmadan: siteden bir marka talebi (03 Lansman) ve bir influencer başvurusu gönder; panelde doğru listede ve `launch` hizmetiyle görün. Bu iki satır, şemanın v34 kodlarıyla yazıp okuduğunun kanıtıdır.

Test ortamında görülen: boş bir veritabanına şema ve v1–v34 dosyaları sırayla uygulanıyor (`tests/integration/setup-db.sh`), ardından API testleri v34 kodlarıyla (`launch`, `digitalpr`) yazıp okuyor. `yoca-staging` üzerinde v33 ve v34 25 Aralık 2026'da çalıştırıldı; o günden beri gönderilen talepler bu kodlarla yazılıp panelde okunuyor.

V6–V6.3.1 işleri (sahne, kapaklar, ölçüm) veritabanı değişikliği gerektirmez.

## 3. Kod

1. `feature/yoca-creators-v4` → `main` için PR aç; farkı gözden geçir.
2. Vercel Production ortam değişkenleri: yeni zorunlu değişken yok. `NOTIFY_RESEND_ENDPOINT` ve `NOTIFY_TELEGRAM_API` Production'da **tanımlı olmamalı** (yalnız test yakalama içindir).
3. PR'ı birleştir; Vercel canlı dağıtımını bekle. Alan adı ve DNS değişmez.

## 4. Site yayını kabul ölçütleri (ilk 30 dakika)

- [ ] `yoca.net/tr/creators` açılıyor: ilk ekran, galeri, altı hizmet, üç kapak, kapanış.
- [ ] `/api/creators/environment` → `stage: production`, `creators: open`.
- [ ] 2.4'teki iki deneme kaydı: her biri panelde tek kayıt, doğru liste ve hizmet.
- [ ] Bildirim e-postası ve Telegram mesajı onaylanan hedefe geldi; içindeki bağlantı doğru kaydı açıyor.
- [ ] Panel → Medya: on bir fotoğraf yuvası görünüyor; bir taslak aç, önizle, vazgeç.
- [ ] Vercel → Logs: `/api/creators/*` için hata yok.
- [ ] İç raporlama: Vercel Analytics → Events'te `creators_submit`, `form = brand-launch` ve `form = creator` ayrı görünüyor. Bu yalnız iç rapordur; reklam kabulü sayılmaz.
- [ ] Deneme kayıtları panelde “test” notuyla işaretlendi (silme yok).
- [ ] TR, EN, AZ, AR ana sayfaları ve gerçek bir telefonda ilk ekran.

## 5. Reklam kabul ölçütleri (ayrı karar, site yayınından sonra)

Site yayınının geçmesi reklamın açılabileceği anlamına gelmez.

- [ ] Reklam platformu seçildi ve onun ölçümü kuruldu (GA4 için `NEXT_PUBLIC_GA4_ID`; Meta için piksel ayrı bir iştir, şu an kurulu değildir).
- [ ] **Marka dönüşümü, seçilen reklam platformunun kendi panelinde görüldü:** gerçek bir marka talebi gönderildi ve GA4 DebugView'da `generate_lead` (`service = launch`) ya da Meta Test Events'te `Lead` alındı.
- [ ] **Influencer olayı ayrıca test edildi:** bir başvuru gönderildi; `creator_application_submit` (Meta: `CreatorApplication`) ayrı olay olarak görüldü ve marka dönüşümü sayılmadı.
- [ ] Marka kampanyalarının optimizasyon hedefi yalnız marka dönüşümü.
- [ ] Reklam hedefi açık alan adındaki adres (Vercel giriş korumalı önizleme adresi asla).
- [ ] Reklam adreslerinde `utm_source`, `utm_medium`, `utm_campaign` kısa ve kişisel bilgi içermeyen etiketler.

## 6. Geri dönüş (standart)

Standart geri dönüş **yalnız uygulamayı** eski sürüme alır. Tablolar, kayıtlar ve medya yerinde kalır; SQL çalıştırılmaz.

1. Vercel → Deployments → 0. bölümde yazılan önceki canlı dağıtım → Promote (Instant Rollback).
2. `yoca.net` eski haliyle açıldığını doğrula.
3. Geri dönüş anına kadar gelen Creators kayıtları veritabanında durur; panel eski sürümde yoksa kayıtlar Supabase'den okunur.
4. Sorun giderilince yeniden yayın, aynı şemayla yapılır.

Yalnız bir sürümden vazgeçmek için `main` üzerinde ilgili commit'ler `git revert` edilir; veritabanı yine değişmez.

## 7. Creators'ı tümüyle kaldırmak (olağan geri dönüş değildir)

Bu, geri dönüş değil kalıcı bir kaldırmadır: `rollback-v34-creators-agency.sql` ve `rollback-v33-creators.sql` bütün Creators kayıtlarını siler. Ayrı bir karar ve ayrı bir plan ister; bu belge onu çalıştırmayı kapsamaz. O plan en az şunları içermelidir:

- **Altı tablonun tamamının yedeği:** `creators_requests`, `creators_notes`, `creators_events`, `creators_site`, `creators_consents`, `creators_academy`. Yalnız bir kısmını almak geçmişi, medya sürümlerini ve Akademi'yi kaybettirir.
- **Özel depodaki dosyalar:** `creators-media` içindeki her dosya, yollarıyla birlikte.
- **İlişkiler:** notların ve geçmişin taleplere, izinlerin medya kayıtlarına, medya belgesindeki adreslerin depodaki dosyalara bağlandığı kimlikler korunarak.
- **İzole geri yükleme testi:** yedek boş bir test projesine yüklenir; kayıt sayıları, bir talebin notları ve geçmişi, bir medya sürümünün dosyaları açılarak doğrulanır. Bu test geçmeden silme yapılmaz.
