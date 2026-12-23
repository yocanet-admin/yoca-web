# Yoca Creators — mimari kararlar

Durum: 23 Aralık 2026. Dayanak: depo incelemesi (`feature/yoca-creators`, `ec3ab83` üzerinden).

## Mevcut sistemde bulunanlar

| Alan | Bulunan |
|---|---|
| Çatı | Next.js 15.5 App Router, React 19, TypeScript, Tailwind 3, framer-motion |
| Dil | `middleware.ts`: `/{en,tr,az,ar}/…` düz rotaya yönlenir, dil `x-yoca-locale` başlığıyla gelir. Arapça RTL |
| Veritabanı | Supabase Postgres. ORM yok: SQL dosyaları (`supabase/upgrade-vNN-*.sql`), RLS ve `security definer` fonksiyonlar |
| Giriş | Supabase Auth, tarayıcı istemcisi (`lib/adminClient.ts`). Oturum `localStorage` içinde (`yoca-admin-auth`) |
| Yetki | `public.admin_users` (admin, finance, editor) + `panel_role()`. API tarafı `lib/cockpit/auth.ts` |
| E-posta, belge | `lib/notify.ts`, `lib/documents/*` (React PDF, teklif numarası, para hesapları) |
| İzleme | Sentry protokolü (GlitchTip), `audit_log` tetikleyicileri |
| Test | `tests/*.test.ts` ve `tests/integration` (gerçek Postgres, panel ekranları) |

## Kararlar

1. **Creators aynı uygulamanın içinde ayrı bir site.** `app/creators/layout.tsx` kendi üst ve alt alanını, yazı tipini, zeminini taşır. Ana sitenin stilleri değişmez.
2. **Neon ve Drizzle kullanılmayacak.** Plan "uygunsa" diyor; proje Supabase üzerinde. İkinci bir veritabanı, kullanıcıların ve yetkilerin iki yerde tutulması demek olurdu.
3. **İkinci bir giriş sistemi yok.** Creators Console aynı Supabase Auth oturumunu kullanacak. Creators yetkisi ayrı bir tabloda duracak (`creators_members`), `admin_users.role` genişletilmeyecek. Böylece Creators personeli Yoca Admin'e erişim kazanmaz.
4. **Açık konu: oturumun yeri.** Plan, giriş anahtarının `localStorage` içinde tutulmamasını istiyor. Bugünkü Yoca Admin tam olarak bunu yapıyor. İki panelin ortak oturumu için önce Yoca Admin'in güvenli çereze geçmesi gerekir. Bu değişiklik canlı paneli etkiler; Faz E'de ayrı bir adım olarak, sahibin onayıyla yapılacak.
5. **`/creators/admin` rotası** `middleware.ts` eşleştiricisinden çıkarılacak (dil öneki almaz, `/admin` gibi).
6. **Teklif ve PDF** için mevcut `lib/documents` genişletilecek; ikinci bir teklif motoru yazılmayacak.
7. **Medya:** kamuya açık filmler depoda (toplam birkaç MB). Başvuru dosyaları özel Supabase Storage kovasında, kısa süreli imzalı bağlantıyla.
8. **Arama motorları:** Creators yayına kadar `noindex` ve site haritasının dışında.

## Yoca → Creators geçişi

`components/creators/WorldGate.tsx` kök düzende durur ve yalnız iki dünya arasındaki bağlantıları yakalar. Animasyon `gate.ts` içinde, yönlendirici sayfayı değiştirirken üst katmanda oynar.

- Yeni sekme, geri/ileri, yenileme, doğrudan giriş ve "hareketi azalt": normal gezinme.
- Hedef sayfa 3,2 saniyede gelmezse tarayıcı normal şekilde yönlendirilir.
- Katman her durumda 5 saniyede kaldırılır.
