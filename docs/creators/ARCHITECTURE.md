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
7. **Medya:** kamuya açık filmler depoda (beş MP4, toplam 23 MB). Başvuru dosyaları özel Supabase Storage kovasında, kısa süreli imzalı bağlantıyla.
8. **Arama motorları:** Creators yayına kadar `noindex` ve site haritasının dışında.

## Yoca → Creators geçişi

`components/creators/WorldGate.tsx` kök düzende durur ve yalnız iki dünya arasındaki bağlantıları yakalar. Animasyon `gate.ts` içinde, yönlendirici sayfayı değiştirirken üst katmanda oynar.

Süre 1,3 saniye: kararma ve Y'nin ayrılması, büyüme, ilk karenin parçaların içinde görünmesi (460–720 ms), açılma (600–1020) ve karenin sayfadaki yerine oturması (1020–1300). Kapak karesi `/api/creators/opening` adresinden gelir (yatay ve dikey) ve açılış fotoğrafının yerine oturur. Dönüş 370 ms.

- Yeni sekme, geri/ileri, yenileme, doğrudan giriş ve "hareketi azalt": normal gezinme.
- Hedef sayfa 3,2 saniyede gelmezse tarayıcı normal şekilde yönlendirilir.
- Katman her durumda 5 saniyede kaldırılır.

Ana sitenin yeşil sayfa geçişi (`app/template.tsx`) bu geçişte ve Creators içinde kapalıdır (`creators.css`, `html[data-passage]`).

## Formlar ve kayıtlar (V4)

- `POST /api/creators/request` → `creators_requests`. Kurallar tek yerde: `lib/creators/request.ts` (form ve sunucu aynı işlevi kullanır). Cevaplar kod olarak saklanır, panel Türkçesini gösterir.
- Form başına bir anahtar (`submission_key`): tekrar gönderim ikinci kayıt açmaz. Aynı cevaplar 30 dakika içinde yine tek kayıttır. Saatte IP başına 5 gönderim (`hit_rate_limit`).
- Durum listeleri ayrıdır: üretici `new, review, approved, waitlist, rejected`; marka `new, contact, proposal, won, lost`. Geçmişi veritabanı yazar, kimse değiştiremez.

## Medya belgesi (V4)

- `lib/creators/site.ts`: sitedeki filmlerin tamamı tek JSON belge. `creators_site` sürümleri tutar (bir taslak, bir yayında, eskiler arşiv). Yayımlanmış sürüm yoksa ya da veritabanına ulaşılamazsa yerleşik belge (`BUILT_IN`) kullanılır.
- Her film `kind: concept | real` taşır. Sayfadaki konsept yazısı bu alandan çıkar. Gerçek film onaylı izin (`creators_consents`) olmadan yayımlanmaz; denetim veritabanındadır.
- Yeni video yeni film kimliği alır: izin, altyazı, odak ve eşleşme eski videodan devralınmaz.
- "Aynı an, iki bakış" yalnız iki film de görünür, aynı türde ve aynı `shoot` adını taşıyorsa çıkar. Yoksa bölüm ve menü bağlantısı kalkar.
- Dosyalar `creators-media` özel deposunda. Ziyaretçi `/media/creators/<dosya>` adresinden alır; adres yalnız yayındaki sürümde görünen dosyalar için çalışır.
- Bir anda tek film oynar: `components/creators/turns.ts`.

## V8: influencer ve PR ajansı

- **Fotoğraflar** medya belgesinin parçası (`photos`, `lib/creators/photos.ts`): dokuz yer, her birinde tür, köken, masaüstü ve mobil odak, dört dilde açıklama. Taslak, önizleme, yayın ve geri alma filmlerle aynı. Köken ziyaretçiye gönderilmez. Eski belgelerde `photos` yoktur, yerleşik fotoğraflar kullanılır. Öne çıkan film açılışı etkilemez.
- **Gerçek fotoğraf** da `creators_consents` onayı ister (`creators_visible_films` v34'te fotoğrafları da sayar). İzin kalkınca yerleşik fotoğraf döner.
- **Hizmet kodları**: marka `influencer, pr, launch, ambassador, ugc, digitalpr, unsure`; influencer ilgisi `influencer, pr, event, ambassador, ugc`. İstemci, sunucu, panel ve veritabanı kısıtı aynı listeyi kullanır. Eski kayıtlar ve eski `?service=` adresleri geçerlidir.
- **Şema**: `supabase/upgrade-v34-creators-agency.sql` (yalnız kısıt ve işlev; veri değişmez, tekrar çalıştırılabilir), geri dönüş `rollback-v34-creators-agency.sql`.
- Filmlerle ilgili aşağıdaki ve yukarıdaki kurallar panelde ve Projeler bölümünde geçerlidir; açılışta oynatıcı yoktur.

## Creators Admin (V4)

- `/admin/creators`: aynı oturum, aynı `AdminShell`, kendi menüsü. Yönetici her şeyi, içerik editörü yalnız medya ve Akademi'yi görür; finans hiçbirini.
- Yetki her istekte sunucuda (`creatorsAdmin`) ve veritabanında (RLS) ayrı ayrı denetlenir.
