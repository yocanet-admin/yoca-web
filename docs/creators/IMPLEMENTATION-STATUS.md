# Yoca Creators — durum (V7)

Dal: `feature/yoca-creators-v4` (önceki: `-v3`, `-v2`, `feature/yoca-creators`). Canlı siteye, canlı veritabanına ve alan adlarına dokunulmadı.

| Bölüm | Durum |
|---|---|
| İlk ekran: tek mesaj, tek büyük film, örnek seçimi | Tamam |
| Aynı ürün, farklı fikirler: her filmin adı, fikri ve önerilen kullanımı; film sayfanın üstünde açılır, kapanınca aynı yere dönülür | Tamam |
| Aynı an, iki bakış | Hazır, gizli: eşleşen gerçek çekim bekliyor |
| Ölçüm: `creators_submit` (kaydedilen form başına bir kez) ve UTM | Tamam, önizleme veritabanı bağlanınca uçtan uca denenecek |
| Hizmetler, Akademi (üç rehber, dört dil) | Tamam |
| Başvuru ve marka talebi (`creators_requests`) | Tamam |
| Kararsız marka: `?service=unsure`; iki hizmet birden ve `data.unsure` ile saklanır, panelde “Henüz karar vermedi” yazar. Veritabanı değişmez | Tamam |
| Creators Admin: genel bakış, başvurular, talepler, medya, Akademi | Tamam |
| `supabase/upgrade-v33-creators.sql` | Yerelde ve yoca-staging’de çalıştırıldı (25 Ara 2026). Canlıda çalıştırılmadı |
| Gerçek çekimler | Bekliyor: Cleova serisi, üç film (`ASSET-BRIEF.md`) |

## Önizlemeyi test veritabanına bağlama

Creators bir önizlemede yalnız doğrulanmış test projesine (`yoca-staging`, `lfszdzebopyhaxdmtogd`) bağlanır. Adres eksikse, canlı projeyi ya da başka bir projeyi gösteriyorsa okuma, yazma, yükleme ve bildirim **bağlantı kurulmadan** durur; site yerleşik filmlerle açılır, panel yalnız görünüm olur (`lib/creators/environment.ts`). Genel Yoca bölümleri kendi ayarlarını kullanmaya devam eder.

| Değişken | Kapsam | Değer nereden |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Preview, yalnız `feature/yoca-creators-v4` | yoca-staging, Project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | aynı | yoca-staging, anon / publishable |
| `SUPABASE_SERVICE_ROLE_KEY` | aynı, Sensitive | yoca-staging, service_role / secret |
| `NOTIFY_RESEND_ENDPOINT` | aynı | yoca-staging, `staging_capture_email`: e-postalar yalnız test tablosuna yazılır |

25 Ara 2026: dört değişken tanımlandı. İki anahtar, ana dala birleşmiş `insights-group-publish` dalından bu dala taşındı.

`RESEND_API_KEY` ve `TELEGRAM_BOT_TOKEN` önizlemeye girilmez. Girilse bile canlı dışında bildirim yalnız test yakalama adreslerine gider (`mayNotify`).

Doğrulama: yeni dağıtımda `/api/creators/environment` şunu göstermeli: `creators: open`, `database: test`, `storage: creators-media`. Anahtar göstermez, bağlantı açmaz.

yoca-staging ücretsiz planda kullanılmayınca uyur; panelden “Resume project” ile açılır.

## Ölçüm

`lib/creators/measure.ts`: form yalnız sunucu kaydı doğruladığında, form başına bir kez `creators_submit { form, campaign }` gönderir. `campaign`, geliş adresindeki `utm_source/utm_medium/utm_campaign`. Ad, telefon, e-posta ve serbest metin gönderilmez. Kampanya bilgisi bellekte durur, oturum boyunca saklanması ve Google Analytics'e gitmesi isteğe bağlı çerez iznine bağlıdır. Reklam pikseli yok.

Üç giriş: genel marka `/tr/creators`, doğrudan teklif `/tr/creators/request-proposal`, üretici `/tr/creators/apply`. Üretici ve marka kayıtları `form` değeriyle ayrılır (`creator`, `brand-…`). Korumalı önizleme adresi reklam hedefi olamaz.

Reklam adresi örneği: `/tr/creators/apply?utm_source=meta&utm_medium=paid&utm_campaign=creators-ocak`

## Yayına giderken sıra

1. Önizlemede iki form, durum ve not, medya değişimi ve geri alma denenir.
2. Onaydan sonra canlı veritabanında **önce** v33, **sonra** kod. Tersi olursa site yerleşik filmlerle açılır, formlar kaydedilemediğini söyler.
3. Geri alma: `supabase/rollback-v33-creators.sql` bütün Creators kayıtlarını siler, önce dışa aktarın.

## Testler

- `npx tsx --test tests/*.test.ts` (Creators: `tests/creators.test.ts`)
- `tests/integration/setup-db.sh`, `start.sh`, sonra `npx tsx tests/integration/creators/api.mjs`: formlar, roller, geçmiş, izinler, dosyalar, sürümler, Akademi
- `tests/integration/creators/closed.mjs`: test projesine bağlı olmayan önizleme hiçbir Creators bağlantısı açmaz

## Bilinen sınırlar

- Yönetim oturumu tarayıcıda tutulur (mevcut yapı). `/admin/creators/*` adresinin HTML'i herkese aynı boş çerçeveyi verir; kayıtlar yalnız sunucuda rolü doğrulanan isteklere döner.
- Yayındaki bir dosyanın imzalı adresi 2 saat geçerlidir. İzin geri çekilince film siteden hemen kalkar, o ana kadar açılmış adres süresi dolana kadar çalışabilir.
- Panelden yüklenen dosyalar silinmez, eski sürümler onları kullanır.
