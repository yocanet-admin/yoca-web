# Yoca Creators — filmler ve görseller (V3)

Sitedeki filmler yapay zekâyla üretildi (23 Aralık 2026). Kişiler gerçek değildir. Her film sayfada "Konsept film, yapay zekâ" etiketiyle durur; gerçek müşteri yorumu ya da yayınlanmış iş gibi sunulmaz.

| Dosya (`public/creators/film`) | Boyut | Süre | Kullanım | Söz |
|---|---|---|---|---|
| `opening.mp4` | 1080×1920 | 13,5 sn, döngü | Açılış | "Güneş kreminde ilk neye bakıyorsun? Ben dokusuna. Bak, şu kadarını elimin üstüne alıyorum. Yayınca böyle görünüyor. Bu da Cleova'nın güneş kremi." |
| `room.mp4` | 1920×1080 | 6 sn, sessiz | İki bakış, kamera arkası | |
| `phone.mp4` | 1080×1920 | 6 sn | İki bakış, yayına hazır | Açılışın ikinci planı |
| `bag.mp4` | 1080×1920 | 8 sn | Moda örneği | "Şu küçücük çantaya neler sığıyor, göstereyim." |
| `coffee.mp4` | 1080×1920 | 5,2 sn | Yeme içme örneği | "Buzlu kahvemi bugün böyle hazırlıyorum." |
| `product.webp` | 960×1200 | | Nasıl çalışıyoruz, formlar | |

## Üretim yolu

1. Ürün: Cleova Solvera SPF50, stüdyo fotoğrafı `DSCF1357.JPG` (sahibinin onayıyla). Kahve ambalajı "Kuşluk" bizim tasarımımız, gerçek bir marka değil. Çanta markasız.
2. Durağan kareler ChatGPT'de, ürün fotoğrafı referans verilerek. İlk karenin ana kopyası 2160×3840.
3. Video: Vercel AI Gateway, `google/veo-3.1-fast-generate-001`, 1080p, sesli. Yedi çekim, 5,70 $. Bir çekim (kahve, paket bozuldu) reddedilip yeniden alındı.
4. Etiket: üretilen videoda küçük yazılar bozulduğu için tüpün ön yüzü kare kare izlenip gerçek ambalajdan yerleştirildi. İkinci planın ilk yarım saniyesinde etiket üretim hâlindedir.
5. Konuşma, yazıya dökülerek metinle karşılaştırıldı. Eşleşen anlar `films.ts` içinde (`MARKS`).

## Gerçek çekim gelince: editörün yolu

1. Creators Admin → Medya → ilgili film → **Videoyu değiştir**. Kapak kendiliğinden oluşur; istenirse videoyu durdurup "Bu kareyi kapak yap".
2. "Gerçek çekim" seçili kalır. İzni veren kişi, kapsam ve bitiş tarihi yazılır, durum **Onaylandı** yapılır.
3. Alternatif açıklama ve altyazı dil dil girilir (.srt yapıştırılabilir). Odak noktası seçilir.
4. Kamera arkası da geldiyse iki filme aynı **Çekim adı** yazılır, gerekirse zaman kayması girilir. Gelmediyse kamera arkası taslaktan çıkarılır.
5. **Sitede göster** işaretlenir → **Önizle** (mobil ve masaüstü) → **Yayımla**. Geri dönmek için Sürümler → **Taslağa al**.

## Çekimden gereken dosyalar

| Dosya | Biçim |
|---|---|
| Açılış filmi | Dikey 9:16, 1080×1920, MP4 (H.264), 10–15 sn, en çok 50 MB. Yüz, ürün ve el kadrajın içinde |
| Aynı anın telefondaki kaydı | Dikey 9:16, MP4, sesli |
| Aynı anın kamera arkası (varsa) | Yatay 16:9, 1920×1080, MP4. Telefon kadrajda, iki kayıt aynı çekimden |
| En az iki örnek | Dikey 9:16, MP4, farklı üretici ve ürün |
| Altyazı | Film başına tr, en, az, ar (.srt olabilir) |
| İzin | Kişi başına yazılı kullanım izni: kişi, mecra, süre. Ürün ve müzik hakkı ayrıca |

iPhone kaydı MOV/HEVC gelirse MP4 (H.264) olarak dışa aktarılmalı; panel diğerini açıklayarak reddeder.
