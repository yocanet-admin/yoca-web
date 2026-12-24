# Yoca Creators — filmler ve görseller (V4.2)

Açılış filmi 3D animasyondur, telefon ekranlarındaki iki video yapay zekâyla üretildi. Kişiler gerçek değildir. Her film sayfada "Konsept film · Yapay zekâ" etiketiyle durur; gerçek müşteri yorumu ya da yayınlanmış iş gibi sunulmaz.

| Dosya (`public/creators/film`) | Boyut | Süre | Kullanım | Söz |
|---|---|---|---|---|
| `story.mp4` | 1080×1920 | 13 sn, döngü | Açılış: ürün, çekim, yayın, buluşma | İlk iki sahnede aşağıdaki iki söz, sonrası yalnız ortam sesi |
| `flow.mp4`, `flow-tall.mp4` | 2784×864, 864×980 | 13,5 sn, sessiz, döngü | Nasıl çalışıyoruz: geniş ekran ve telefon. `.webp` ilk kare, `-still.webp` hareket istemeyenler için son durum | |
| `bag.mp4` | 1080×1920 | 8 sn | Moda örneği, açılışta telefon ekranı | "Şu küçücük çantaya neler sığıyor, göstereyim." |
| `coffee.mp4` | 1080×1920 | 5,2 sn | Yeme içme örneği, açılışta telefon ekranı | "Buzlu kahvemi bugün böyle hazırlıyorum." |
| `product.webp` | 960×1200 | | Marka formu, sayfa sonu | |

V4.1'in açılış, oda ve telefon filmleri (`opening`, `room`, `phone`) siteden kaldırıldı. Geri dönüş: `79b5487` commit'i.

"Aynı an, iki bakış" gizli: aynı çekime ait ikinci açı yok. Panelden aynı çekim adıyla iki film girilince kendiliğinden döner.

## Üretim yolu

1. Sahne: Blender 5.3 (Cycles). Masa, ışık, telefon, kahve paketi, çanta ve kutu bizim modelimiz. Güneş kremi gerçek ürün: etiket stüdyo fotoğrafından (`DSCF1357.JPG`, sahibinin onayıyla), ölçü 50 ml tüpe göre 11 cm.
2. Ürünler masaya kare kare (saniyede 12 poz) gelir. Telefon ekranları sonradan tam çözünürlükte yerleştirildi. Ekrandaki arayüz bizim çizimimiz; sayı, kullanıcı adı ya da platform logosu yok.
3. Kahve markası "kavra" bizim tasarımımız, gerçek bir marka değil. `coffee.mp4` içindeki paket kare kare izlenip yeni ambalajla değiştirildi; ışık ve kıvrımlar korunuyor.
4. Çanta ve kahve videoları: Vercel AI Gateway, `google/veo-3.1-fast-generate-001` (V3'te üretildi). V4.2 için yapay zekâ harcaması yok.
5. Nasıl çalışıyoruz: tek sahne, beş durak. Ürün gerçek Cleova tüpü (aynı stüdyo fotoğrafı, 11 cm). Masa 12 birimde bir kendini tekrar eder; telefon kamerası sağa devam ederek başa döner. Zamanlar render'dan gelir: `lib/creators/flow.json`, film değişirse birlikte değişir. Seçilen üreticinin elindeki kahve paketi kadraj dışında, kenarda kalan şeridi boyandı.
6. İlk iki altyazı söylenen sözdür, son ikisi görüntüyü anlatır.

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
