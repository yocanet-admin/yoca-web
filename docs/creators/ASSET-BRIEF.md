# Yoca Creators — fotoğraflar ve filmler (V8)

## Fotoğraflar

Projede açılışa uygun, kullanım hakkı açık bir etkinlik fotoğrafı yoktu. Aşağıdaki dokuz fotoğraf 25 Aralık 2026'da ChatGPT görsel üretimiyle yapıldı (sahibinin mevcut aboneliği, ek ödeme yok). Kişiler gerçek değildir, hiçbiri müşteri işi değildir. Köken panelde her fotoğrafın **Kaynak** alanında yazar.

| Dosya (`public/creators/photo`) | Oran | Yer | Sahne |
|---|---|---|---|
| `opening` | 16:9 | Açılış, masaüstü; kontak baskının orta karesi | Lansmanda sohbet eden iki kişi, solda koyu perde |
| `opening-tall` | 4:5 | Açılış, telefon | Aynı sahnenin dikey kadrajı |
| `campaign` | 4:5 | Influencer kampanyaları | Gün ışıklı stüdyoda monitöre bakan iki kişi |
| `mailer` | 3:2 | PR ve ürün gönderimi | Kiremit rengi kâğıtta kobalt kupa |
| `launch` | 3:2 | Lansman; telefonda kontak baskının ana karesi | Alacakaranlıkta galeriye giriş, fotoğrafçı |
| `ambassador` | 4:5 | Marka elçiliği (brifte yoktu, eklendi) | Atölyede kumaş seçen iki kişi |
| `ugc` | 4:5 | UGC ve içerik prodüksiyonu | Üçayaktaki telefona fular bağlayan adam |
| `press` | 4:5 | Dijital PR (brifte yoktu, eklendi) | Sabah ışığında dergiler, not defteri |
| `creator` | 4:5 | Influencer daveti ve başvurusu | Stüdyosunda oturan kadın, masada fotoğraf makinesi |

Yeni boyutlar: PNG'leri bir klasöre koyup `node scripts/creators-photos.mjs <klasör>`, sonra `lib/creators/photos.ts` içindeki genişlik, yükseklik, odak ve açıklamalar. Panelden değiştirmek için: Creators Admin → Medya → Fotoğraflar → **Fotoğrafı değiştir** → kaynak, izin, odak, açıklama → **Önizle** → **Yayımla**. Geri dönüş: Sürümler → **Taslağa al**.

### Gerçek çekim gelirse (prompt değil, çekim listesi)

Yukarıdaki tabloyla aynı oranlar, uzun kenar en az 1700 piksel, JPG. Açılışta yüzler sağda ve sol yarı koyu. Kişi başına yazılı kullanım izni; izin onaylanmadan panel yayımlamaz.

## Filmler (V7, ziyaretçiye gösterilmiyor)

V8'de sayfalar film yüklemez. Dosyalar ve panel kayıtları duruyor. Projeler bölümü yalnız izni onaylı gerçek çekimi gösterir. Aşağısı eski üretimin kaydıdır.

Sitedeki iki film (Cleova serisi) yapay zekâyla üretildi. Kişiler ve sesler gerçek değildir. Her film sayfada "Konsept film · Yapay zekâ" etiketiyle durur; gerçek müşteri yorumu ya da yayınlanmış iş gibi sunulmaz.

| Dosya (`public/creators/film`) | Boyut | Süre | Kullanım | Söz |
|---|---|---|---|---|
| `flow.mp4`, `flow-tall.mp4` | 2784×864, 864×980 | 13,5 sn, sessiz, döngü | Nasıl çalışıyoruz: geniş ekran ve telefon. `.webp` ilk kare, `-still.webp` hareket istemeyenler için son durum | |
| `cleova-door.mp4` | 720×1280 | 8,4 sn | Evden çıkarken, ilk ekranda açılışta oynar. Cümle araları kısaltıldı | "Evden çıkmadan önce üç şeye bakıyorum. Anahtarım tamam. Gözlüğüm tamam. Güneş kremim de tamam." |
| `cleova-pouch.mp4` | 720×1280 | 9,4 sn | Çantaya sığar mı?, ikinci örnek. Tüp keseye girince biter | "Şuna bak, ne kadar küçük! Elli mililitre. Avucuma sığıyor. Bunu çantama atıyorum." |
| `cleova-table.mp4` | 720×1280 | 8 sn | Gizli (panelden açılabilir): telefonun ve etiketin yönü tutmuyor | "Gün ışığı yeter, telefonum da karşımda. Etiketi kameraya doğru tutuyorum. Bak, rahatça okunuyor." |
| `tip-window.webp` | 600×450 | | Üretici başvurusunda “Çekim ipucu”; yüz ve ürün yok | |
| `cleova-*-still.webp` | 720×900 | | “Aynı ürün, farklı fikirler” bölümü, filmin başka bir anı | |
| `bag.mp4` | 1080×1920 | 8 sn | Gizli (panelden geri açılabilir) | "Şu küçücük çantaya neler sığıyor, göstereyim." |
| `coffee.mp4` | 1080×1920 | 5,2 sn | Gizli (panelden geri açılabilir) | "Buzlu kahvemi bugün böyle hazırlıyorum." |
| `product.webp` | 960×1200 | | Marka formu (geniş ekran) | |

V4.1'in açılış, oda ve telefon filmleri (`opening`, `room`, `phone`) siteden kaldırıldı. Geri dönüş: `79b5487` commit'i. V4.2'nin 3D açılış filmi (`story`) V5'te kaldırıldı: içinde ikinci bir telefon çerçevesi vardı. Geri dönüş: `871034e`.

"Aynı an, iki bakış" gizli: aynı çekime ait ikinci açı yok. Panelden aynı çekim adıyla iki film girilince kendiliğinden döner.

## Üretim yolu

1. Sahne: Blender 5.3 (Cycles). Masa, ışık, telefon, kahve paketi, çanta ve kutu bizim modelimiz. Güneş kremi gerçek ürün: etiket stüdyo fotoğrafından (`DSCF1357.JPG`, sahibinin onayıyla), ölçü 50 ml tüpe göre 11 cm.
2. Ürünler masaya kare kare (saniyede 12 poz) gelir. Telefon ekranları sonradan tam çözünürlükte yerleştirildi. Ekrandaki arayüz bizim çizimimiz; sayı, kullanıcı adı ya da platform logosu yok.
3. Kahve markası "kavra" bizim tasarımımız, gerçek bir marka değil. `coffee.mp4` içindeki paket kare kare izlenip yeni ambalajla değiştirildi; ışık ve kıvrımlar korunuyor.
4. Çanta ve kahve videoları: Vercel AI Gateway, `google/veo-3.1-fast-generate-001` (V3'te üretildi). V4.2 için yapay zekâ harcaması yok.
5. Cleova serisi: Creatify. Kareler Nano Banana 3, video Seedance 2.0, referans gerçek tüp fotoğrafı. Türkçe ses ElevenLabs V4; video modelinin bozduğu ses yerine temiz kayıt cümle cümle dudak zamanına oturtuldu ve yazıya dökülerek doğrulandı. Telefondaki marka işareti silindi.
6. Nasıl çalışıyoruz: tek sahne, beş durak. Ürün gerçek Cleova tüpü (aynı stüdyo fotoğrafı, 11 cm). Masa 12 birimde bir kendini tekrar eder; telefon kamerası sağa devam ederek başa döner. Zamanlar render'dan gelir: `lib/creators/flow.json`, film değişirse birlikte değişir. Telefonlardaki iki kişi Cleova filmlerinden.

## Gerçek çekim gelince: editörün yolu

1. Creators Admin → Medya → **Öne çıkan film** (ilk gerçek çekim örneklerden önce gelir) ya da ilgili örnek → **Videoyu değiştir**. Kapak kendiliğinden oluşur; istenirse videoyu durdurup "Bu kareyi kapak yap".
2. "Gerçek çekim" seçili kalır. İzni veren kişi, kapsam ve bitiş tarihi yazılır, durum **Onaylandı** yapılır.
3. Kısa başlık, fikir, önerilen kullanım, alternatif açıklama ve altyazı dil dil girilir (.srt yapıştırılabilir). Odak noktası seçilir.
4. Kamera arkası da geldiyse iki filme aynı **Çekim adı** yazılır, gerekirse zaman kayması girilir. Gelmediyse kamera arkası taslaktan çıkarılır.
5. **Sitede göster** işaretlenir → **Önizle** (mobil ve masaüstü) → **Yayımla**. Geri dönmek için Sürümler → **Taslağa al**.

## Çekimden gereken dosyalar

| Dosya | Biçim |
|---|---|
| Öne çıkan film | Dikey 9:16, 1080×1920, MP4 (H.264), 10–15 sn, en çok 50 MB. Yüz, ürün ve el kadrajın içinde |
| Aynı anın telefondaki kaydı | Dikey 9:16, MP4, sesli |
| Aynı anın kamera arkası (varsa) | Yatay 16:9, 1920×1080, MP4. Telefon kadrajda, iki kayıt aynı çekimden |
| En az iki örnek | Dikey 9:16, MP4, farklı üretici ve ürün |
| Altyazı | Film başına tr, en, az, ar (.srt olabilir) |
| İzin | Kişi başına yazılı kullanım izni: kişi, mecra, süre. Ürün ve müzik hakkı ayrıca |

iPhone kaydı MOV/HEVC gelirse MP4 (H.264) olarak dışa aktarılmalı; panel diğerini açıklayarak reddeder.

## Cleova UGC serisi: filmler gelince

Çekim dosyaları ve takip tablosu ekipte. Film 01 açılış için ilk adaydır, seçim çekim görülünce yapılır.

1. Üç film taslağa yüklenir: biri **Öne çıkan film**, ikisi **Örnekler**. İlk iki saniyede yüz ve etiket, anlatım, ürünün görünürlüğü ve son plan karşılaştırılır.
2. Ek not: “Cleova · UGC video serisi” ve Yoca'nın projedeki gerçek rolü. Sonuç verisi yazılmaz.
3. Üç Cleova konsept filminde **Sitede göster** kapatılır, silinmez. Geri dönüş: aynı kutu ya da Sürümler.
4. Film 03'ün telefon ve kamera arkası kayıtları aynı **Çekim adı** ile “Aynı an, iki bakış”a girer. Biri eksikse bölüm gizli kalır.
5. Konsept kişiler ilk ekrandan, iki formdan ve geçişten kendiliğinden kalkar (`api.mjs` 21. adım sınar). **Kalkmadığı tek yer:** “Nasıl çalışıyoruz?” animasyonunun telefon ekranları (`flow*.mp4`, `.webp`). O sahne yeni kişilerle yeniden render edilmeli.


Kısaltılmamış filmler: `c9ad264` commit'i.
