# Yoca Creators — durum (V4)

Dal: `feature/yoca-creators-v4` (önceki: `-v3`, `-v2`, `feature/yoca-creators`). Canlı siteye, canlı veritabanına ve alan adlarına dokunulmadı.

| Bölüm | Durum |
|---|---|
| İlk ekran, aynı an iki bakış, oynatıcı, örnekler | Tamam |
| Hizmetler, Akademi (üç rehber, dört dil) | Tamam |
| Başvuru ve marka talebi (`creators_requests`) | Tamam |
| Creators Admin: genel bakış, başvurular, talepler, medya, Akademi | Tamam |
| `supabase/upgrade-v33-creators.sql` | Yazıldı, yalnız yerel test veritabanında çalıştırıldı |
| Gerçek çekimler | Bekliyor (`ASSET-BRIEF.md`) |

## Yayına giderken sıra

1. Test projesinde (staging) v26–v33 sırayla çalıştırılır. Dalın önizlemesine test projesinin üç değişkeni girilir.
2. Önizlemede iki form ve medya değişimi denenir.
3. Onaydan sonra canlı veritabanında **önce** v33 çalıştırılır, **sonra** kod yayımlanır. Tersi olursa site yerleşik filmlerle açılır, formlar "kaydedilemedi" der, kayıt kaybolmuş gibi başarı göstermez.
4. Geri alma: `supabase/rollback-v33-creators.sql`. Bütün Creators kayıtlarını siler, önce dışa aktarın.

## Önizleme koruması

Kendi test veritabanı tanımlanmamış bir Vercel önizlemesi canlı veritabanına bağlanır. Creators oradan yazmaz: formlar önizleme olduğunu söyler, panel salt okunur olur (`previewOnLive()`, `lib/creators/server.ts`).

## Testler

- `npx tsx --test tests/*.test.ts` (Creators: `tests/creators.test.ts`)
- `tests/integration/setup-db.sh`, `start.sh`, sonra `npx tsx tests/integration/creators/api.mjs`: formlar, roller, geçmiş, izinler, dosyalar, sürümler, Akademi

## Bilinen sınırlar

- Yönetim oturumu tarayıcıda tutulur (mevcut yapı). `/admin/creators/*` adresinin HTML'i herkese aynı boş çerçeveyi verir; kayıtlar yalnız sunucuda rolü doğrulanan isteklere döner.
- Yayındaki bir dosyanın imzalı adresi 2 saat geçerlidir. İzin geri çekilince film siteden hemen kalkar, o ana kadar açılmış adres süresi dolana kadar çalışabilir.
- Panelden yüklenen dosyalar silinmez, eski sürümler onları kullanır.
