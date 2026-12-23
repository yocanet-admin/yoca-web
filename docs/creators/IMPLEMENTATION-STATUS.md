# Yoca Creators — durum

Dal: `feature/yoca-creators-v2` (V1: `feature/yoca-creators`). Canlıya, veritabanına, alan adına dokunulmadı.

| Faz | Durum | Not |
|---|---|---|
| A — İnceleme ve mimari | Tamam | `ARCHITECTURE.md`. Araştırma: Whalar, Insense, Billion Dollar Boy ana sayfaları (metin düzeyinde) |
| B — Yaratıcı temel | V2, onay bekliyor | "Aynı an, iki bakış": geçiş, açılış, iki bakış ekranı, altı fotoğraf |
| C — Kamu sitesi | Kısmen | Ana sayfa, başvuru ve brief sayfaları dört dilde. Diğer alt sayfalar yok |
| D — Veritabanı ve başvurular | Başlamadı | |
| E — Console temeli | Başlamadı | Oturum kararı onay bekliyor (`ARCHITECTURE.md`, karar 4) |
| F — Operasyon modülleri | Başlamadı | |
| G — Kalite ve yayın | Başlamadı | |

## Sıradaki adımlar

1. Alt sayfalar: üreticiler, markalar, influencer, UGC, akademi, SSS, iletişim.
2. `supabase/upgrade-v33-creators.sql` (yalnız test veritabanında denenir).
3. Formların Creators tablolarına taşınması. Şimdilik mevcut iletişim kaydına düşerler.

## Bilinen sınırlar

- Gerçek çekim ve film yok; fotoğraflar yapay zekâ üretimi (`ASSET-BRIEF.md`).
- Planın altı ayrı videosundan 01 (geçiş) canlı animasyon olarak var. 02–06 üretilmedi.
