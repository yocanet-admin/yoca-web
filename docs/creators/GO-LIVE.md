# Yoca Creators — canlıya geçiş planı

Bu belge bir hazırlıktır. Hiçbir adımı çalıştırılmadı. Yayın ve reklam başlatma iki ayrı karardır; ikisine de onay verilmedi.

Kaynak: dal `feature/yoca-creators-v4`. Canlı proje `niopjfgucjbigelqzame`, test projesi `yoca-staging`.

## 0. Yayından önce karar verilecekler

- [ ] Sitedeki altı hizmet sözünün (IMPLEMENTATION-STATUS, “Yayın öncesi doğrulanacaklar”) ekipçe verileceği onaylandı.
- [ ] Yapay zekâ ile üretilmiş on bir konsept fotoğrafın etiketli haliyle yayında kalması onaylandı.
- [ ] Bildirimlerin gideceği e-posta ve Telegram grubu canlı panelde (Ayarlar) doğru.
- [ ] Google Analytics kullanılacaksa `NEXT_PUBLIC_GA4_ID` (yalnız Production) ve GA4'te `generate_lead` anahtar olay olarak işaretlenecek. Kullanılmayacaksa bu adım atlanır.
- [ ] Meta pikseli kurulmayacaksa marka reklamları form dönüşümüne göre optimize edilemez; kurulacaksa ayrı iş olarak açılır (karşılıklar: `Lead`, `CreatorApplication`).

## 1. Veritabanı (canlı proje, SQL Editor)

Sıra önemlidir: **önce veritabanı, sonra kod.** Tersi olursa site yerleşik fotoğraflarla açılır ve formlar “kaydedilemedi” der; veri kaybı olmaz.

1. Yedek: Supabase → Database → Backups'ta bugünün yedeğinin varlığını doğrula.
2. `supabase/upgrade-v33-creators.sql` dosyasını çalıştır. Yeni tablolar: `creators_requests`, `creators_notes`, `creators_events`, `creators_site`, `creators_consents`, `creators_academy`; özel depo `creators-media`. Var olan hiçbir tabloyu değiştirmez.
3. `supabase/upgrade-v34-creators-agency.sql` dosyasını çalıştır (yeni hizmet kodları, fotoğraflar için görünürlük işlevi).
4. Doğrula: `select count(*) from creators_requests;` → 0. `select id, public from storage.buckets where id = 'creators-media';` → `public = false`.
5. Creators Admin'e girecek kişilerin rolü: mevcut yönetici listesi geçerlidir; ayrıca işlem gerekmez.

V6 ile V6.3 arasındaki işler (sahne, kapaklar, ölçüm) veritabanı değişikliği gerektirmez.

## 2. Kod

1. `feature/yoca-creators-v4` → `main` için PR aç; farkı gözden geçir.
2. Vercel Production ortam değişkenleri: yeni zorunlu değişken yok. `NOTIFY_RESEND_ENDPOINT` ve `NOTIFY_TELEGRAM_API` Production'da **tanımlı olmamalı** (yalnız test yakalama içindir).
3. PR'ı birleştir; Vercel canlı dağıtımını bekle. Alan adı ve DNS değişmez.

## 3. Yayın sonrası kontrol (ilk 30 dakika)

- [ ] `yoca.net/tr/creators` açılıyor; ilk ekran, galeri, altı hizmet, üç kapak, kapanış.
- [ ] `/api/creators/environment` → `stage: production`, `creators: open`.
- [ ] Kendi adresinle bir marka talebi (03 Lansman) ve bir influencer başvurusu gönder; her biri panelde tek kayıt, doğru liste ve hizmet.
- [ ] Bildirim e-postası ve Telegram mesajı geldi; içindeki bağlantı doğru kaydı açıyor.
- [ ] Vercel Analytics → Events: `creators_submit`, `form = brand-launch` ve `form = creator` ayrı görünüyor. GA4 kuruluysa DebugView'da `generate_lead` (service = launch) ve `creator_application_submit`.
- [ ] Panel → Medya: on bir fotoğraf yuvası görünüyor; bir taslak aç, önizle, vazgeç.
- [ ] Vercel → Logs: `/api/creators/*` için hata yok.
- [ ] Deneme kayıtlarını panelde “test” notuyla işaretle (silme yok; durumunu kapat).
- [ ] TR, EN, AZ, AR ana sayfaları ve bir telefonda ilk ekran.

## 4. Geri dönüş

| Durum | Adım | Veri |
|---|---|---|
| Sayfada görsel ya da davranış sorunu | Vercel → Deployments → önceki canlı dağıtım → Promote (Instant Rollback) | Kayıtlar durur; tablolar yerinde kalır |
| Yalnız V6.x sahnesinden vazgeçmek | `main` üzerinde ilgili commit'leri `git revert` (V6: `b7ccda9`…, V6.3: son commit) | Etkilenmez |
| Formları geçici kapatmak | Önceki dağıtıma dön; tablolar kalsın | Gelen kayıtlar korunur |
| Creators'ı tümüyle kaldırmak | Önce `creators_requests`, `creators_notes`, `creators_consents` dışa aktar; sonra `rollback-v34-creators-agency.sql`, ardından `rollback-v33-creators.sql` | **Bütün Creators kayıtları silinir** |

Veritabanı geri alması yalnız son satırda gerekir; ilk üç durumda tablolar yerinde bırakılır.

## 5. Reklamdan önce (ayrı karar)

- [ ] Açık alan adındaki adres reklam hedefi olarak kullanılacak (Vercel giriş korumalı önizleme adresi asla).
- [ ] Marka kampanyalarının dönüşümü yalnız marka talebi: GA4 `generate_lead` (ya da Vercel `creators_submit` içinde `form` “brand-” ile başlayanlar). Influencer başvurusu marka dönüşümüne eklenmez.
- [ ] Dönüşüm, reklam panelinin kendi test aracında bir gerçek gönderimle görüldü.
- [ ] Reklam adreslerinde `utm_source`, `utm_medium`, `utm_campaign` kısa ve kişisel bilgi içermeyen etiketler.
