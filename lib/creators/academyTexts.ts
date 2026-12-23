import type { Locale } from '@/types';

type Words = { title: string; summary: string; body: string };
/** The first three Academy articles. Same structure in every language: short guide, worked example, checklist. */
export const ACADEMY_TEXTS: Array<Record<Locale, Words> & { slug: string }> = [
  {
    slug: 'ilk-ugc-portfolyosu',
    tr: {
      title: 'İlk UGC portfolyonu nasıl hazırlarsın?',
      summary: 'Marka işin olmadan, evdeki üç ürünle gösterilebilir bir portfolyo kur.',
      body: `Marka senden önce tek bir şeyi görmek ister: ürünü nasıl anlattığını. Bunun için geçmiş iş birliğine gerek yok. Evde zaten kullandığın ürünlerle çekilmiş üç kısa video yeterli bir başlangıç.

## Üç video, üç farklı iş

1. **Ürün demosu.** Ürün ne yapıyor, nasıl kullanılıyor? Yüzünden çok ellerin görünsün.
2. **Kameraya konuşma.** Neden kullandığını kendi cümlelerinle anlat. Ezberleme, üç madde not al.
3. **Tarif ya da rutin.** Ürünü gününün içinde göster: sabah kahvesi, spor çantası, akşam bakımı.

Her video 15–30 saniye olsun ve ilk üç saniyede konu anlaşılsın.

## Örnek: evdeki diş macunuyla demo

- **0–3 sn:** Lavaboda tüpü kapaksız gösterirsin. “Bu kapak beni her sabah uğraştırıyordu.”
- **3–12 sn:** Yeni tüpü tek elle açarsın. Yakın çekim, sadece el ve tüp.
- **12–18 sn:** Fırçaya sıkarsın, miktarı gösterirsin.
- **18–22 sn:** Kameraya dönersin. “Tek elle açılması yetti.”

Bu çekim bir pencere ve bir telefonla yarım saatte biter. Portfolyoda altına şunu yaz: “Kendi çalışmam, marka iş birliği değildir.”

## Nasıl sunarsın?

Tek bir bağlantı ver. Drive klasörü ya da basit bir sayfa olabilir. Her videonun altına formatını ve neyi gösterdiğini bir satırla ekle. Dosya adları açık olsun: \`ad-soyad_demo_dis-macunu.mp4\`.

Takipçi sayını başa koyma. UGC’de videoyu marka kendi hesabında kullanır, kitleni değil çekimini satın alır.

## Kontrol listesi

- Üç video var, üçü de farklı formatta
- Her biri 15–30 saniye ve dikey
- İlk üç saniyede konu belli
- Ses anlaşılır, yazısız izlenince de konu anlaşılıyor
- Marka iş birliği olmayan çekimler öyle yazılmış
- Bağlantı giriş yapmadan açılıyor
- E-posta adresin sayfada görünüyor`,
    },
    en: {
      title: 'How do you put together your first UGC portfolio?',
      summary: 'No brand work yet? Build something worth showing with three products you own.',
      body: `Before anything else a brand wants to see how you explain a product. You do not need past collaborations for that. Three short videos with things you already use at home are enough to start.

## Three videos, three different jobs

1. **Product demo.** What does it do and how is it used? Show your hands more than your face.
2. **Talking to camera.** Say why you use it in your own words. Do not learn lines, note three points.
3. **Recipe or routine.** Show the product inside your day: morning coffee, gym bag, evening care.

Keep each video between 15 and 30 seconds and make the subject clear in the first three.

## Example: a demo with your own toothpaste

- **0–3 s:** You show the tube at the sink, cap off. “This cap annoyed me every single morning.”
- **3–12 s:** You open the new tube with one hand. Close-up, only the hand and the tube.
- **12–18 s:** You squeeze some on the brush and show how much.
- **18–22 s:** You look at the camera. “Opening it with one hand was all I wanted.”

With a window and a phone this takes half an hour. Write under it: “My own work, not a brand collaboration.”

## How to present it

Give one link. A Drive folder or a simple page is fine. Add one line under each video with its format and what it shows. Use clear file names: \`name-surname_demo_toothpaste.mp4\`.

Do not lead with your follower count. In UGC the brand uses the video on its own channels. It buys your filming, not your audience.

## Checklist

- Three videos in three different formats
- Each one vertical and 15–30 seconds long
- The subject is clear within three seconds
- The sound is clear, and the video also makes sense without sound
- Work without a brand is labelled as your own
- The link opens without signing in
- Your email address is on the page`,
    },
    az: {
      title: 'İlk UGC portfolionu necə hazırlayırsan?',
      summary: 'Brend işin olmadan, evdəki üç məhsulla göstərməyə dəyər portfolio qur.',
      body: `Brend hər şeydən əvvəl məhsulu necə danışdığını görmək istəyir. Bunun üçün keçmiş əməkdaşlıq lazım deyil. Evdə onsuz da istifadə etdiyin məhsullarla çəkilmiş üç qısa video başlanğıc üçün kifayətdir.

## Üç video, üç fərqli iş

1. **Məhsul nümayişi.** Məhsul nə edir, necə istifadə olunur? Üzündən çox əllərin görünsün.
2. **Kameraya danışmaq.** Niyə istifadə etdiyini öz sözlərinlə de. Əzbərləmə, üç qeyd götür.
3. **Resept və ya gündəlik vərdiş.** Məhsulu gününün içində göstər: səhər qəhvəsi, idman çantası, axşam qulluğu.

Hər video 15–30 saniyə olsun və mövzu ilk üç saniyədə aydın olsun.

## Nümunə: evdəki diş pastası ilə nümayiş

- **0–3 san:** Əlüzyuyanda tübü qapaqsız göstərirsən. “Bu qapaq hər səhər məni yorurdu.”
- **3–12 san:** Yeni tübü bir əllə açırsan. Yaxın plan, yalnız əl və tüb.
- **12–18 san:** Fırçaya sıxırsan, miqdarı göstərirsən.
- **18–22 san:** Kameraya baxırsan. “Bir əllə açılması mənə bəs etdi.”

Bu çəkiliş bir pəncərə və bir telefonla yarım saata bitir. Altına yaz: “Öz işimdir, brend əməkdaşlığı deyil.”

## Necə təqdim edirsən?

Bir link ver. Drive qovluğu və ya sadə bir səhifə ola bilər. Hər videonun altına formatını və nəyi göstərdiyini bir sətirlə yaz. Fayl adları aydın olsun: \`ad-soyad_demo_dis-pastasi.mp4\`.

İzləyici sayını önə çəkmə. UGC-də brend videonu öz kanallarında istifadə edir. O, auditoriyanı yox, çəkilişini alır.

## Yoxlama siyahısı

- Üç fərqli formatda üç video var
- Hər biri şaquli və 15–30 saniyədir
- Mövzu ilk üç saniyədə aydındır
- Səs aydındır, səssiz baxanda da mövzu başa düşülür
- Brendsiz işlərin üstündə bu yazılıb
- Link giriş etmədən açılır
- E-poçt ünvanın səhifədə görünür`,
    },
    ar: {
      title: 'كيف تُعدّ أول ملف أعمال UGC؟',
      summary: 'ابنِ ملف أعمال يستحق العرض بثلاثة منتجات من منزلك، حتى قبل أول عمل مع علامة.',
      body: `تريد العلامة أن ترى قبل كل شيء كيف تشرح المنتج. لا تحتاج إلى تعاون سابق من أجل ذلك. ثلاثة فيديوهات قصيرة بمنتجات تستخدمها أصلًا في المنزل بداية كافية.

## ثلاثة فيديوهات لثلاث مهام

1. **عرض المنتج.** ماذا يفعل وكيف يُستخدم؟ أظهر يديك أكثر من وجهك.
2. **الحديث إلى الكاميرا.** قل لماذا تستخدمه بكلماتك. لا تحفظ نصًا، بل دوّن ثلاث نقاط.
3. **وصفة أو روتين.** أظهر المنتج داخل يومك: قهوة الصباح أو حقيبة الرياضة أو العناية المسائية.

ليكن كل فيديو بين 15 و30 ثانية، وليتضح الموضوع في أول ثلاث ثوانٍ.

## مثال: عرض بمعجون أسنانك

- **0–3 ث:** تُظهر الأنبوب عند المغسلة من دون غطاء. «هذا الغطاء كان يزعجني كل صباح.»
- **3–12 ث:** تفتح الأنبوب الجديد بيد واحدة. لقطة قريبة لليد والأنبوب فقط.
- **12–18 ث:** تضع المعجون على الفرشاة وتُظهر الكمية.
- **18–22 ث:** تنظر إلى الكاميرا. «يكفيني أنه يُفتح بيد واحدة.»

يكفيك هاتف ونافذة ونصف ساعة. واكتب تحته: «عمل شخصي وليس تعاونًا مع علامة.»

## كيف تقدّمه؟

أعطِ رابطًا واحدًا، مجلد Drive أو صفحة بسيطة. أضف تحت كل فيديو سطرًا يذكر نوعه وما يعرضه. واجعل أسماء الملفات واضحة.

لا تبدأ بعدد المتابعين. في UGC تستخدم العلامة الفيديو في قنواتها، فهي تشتري تصويرك لا جمهورك.

## قائمة التحقق

- ثلاثة فيديوهات بثلاثة أنواع مختلفة
- كل فيديو عمودي ومدته 15–30 ثانية
- الموضوع واضح خلال ثلاث ثوانٍ
- الصوت واضح، والفيديو مفهوم من دون صوت أيضًا
- الأعمال من دون علامة مكتوب عليها أنها شخصية
- الرابط يفتح من دون تسجيل دخول
- بريدك الإلكتروني ظاهر في الصفحة`,
    },
  },
  {
    slug: 'briefi-cekim-planina-donusturmek',
    tr: {
      title: 'Marka briefini çekim planına dönüştürmek',
      summary: 'Bir sayfalık briefi, çekim günü elinde tutacağın kısa bir listeye çevir.',
      body: `Brief ne istendiğini söyler, nasıl çekileceğini söylemez. Aradaki boşluğu çekimden önce doldurursan aynı videoyu iki kez çekmezsin.

## Önce dört şeyi bul

- **Tek mesaj.** İzleyen aklında ne tutacak? Birden fazlaysa markaya hangisinin öncelikli olduğunu sor.
- **Zorunlu olanlar.** Söylenecek cümle, gösterilecek detay, yazılacak etiket.
- **Yasak olanlar.** Sağlık iddiası, rakip marka, kullanılamayacak müzik.
- **Teslim.** Kaç video, hangi süre, hangi oran, hangi tarih, nerede kullanılacak.

Eksik olanı çekimden önce yazılı sor. Kullanım süresi ve reklamda kullanım en sık unutulan iki sorudur.

## Mesajı sahnelere böl

Her sahne tek bir iş yapsın: dikkat çek, göster, kanıtla, bitir. Dört ya da beş sahne 20–30 saniyelik bir video için yeterlidir.

## Örnek: termos markası

**Briefte yazan:** “Termosumuz kahveyi sıcak tutar. Genç çalışanlar. 1 video, 25 sn, 9:16. Dökülmez demeyin.”

Bunu şu listeye çevirirsin:

1. **Dikkat (0–3 sn):** Masada soğumuş kahve bardağı. “Toplantı bitti, kahvem de bitti.”
2. **Göster (3–10 sn):** Sabah mutfakta termosa dolum, kapağı kapatma. Yakın çekim.
3. **Kanıtla (10–19 sn):** Aynı gün masada kapağı açma, buhar. Saat kadrajda görünsün, kesme yapma.
4. **Bitir (19–25 sn):** Bir yudum, kameraya bakış. “Öğleden sonra hâlâ sıcaktı.”

**Dikkat:** “Dökülmez” deme, termosu ters çevirme. **Sor:** Kaç saat ifadesi kullanılabilir mi?

Her sahneyi iki kez çek: biri konuşmalı, biri sessiz. Kurguda seçeneğin olur.

## Kontrol listesi

- Tek mesaj bir cümleyle yazıldı
- Zorunlu ve yasak listesi ayrı
- Her sahnenin işi, süresi ve yeri belli
- Ürün temiz, yedeği var
- Ölçü, süre ve teslim tarihi yazılı
- Kullanım yeri ve süresi soruldu
- Plan çekimden önce markaya gösterildi`,
    },
    en: {
      title: 'Turning a brand brief into a shot plan',
      summary: 'Turn a one-page brief into a short list you can hold on the day of the shoot.',
      body: `A brief says what is wanted, not how to film it. Fill that gap before the shoot and you will not film the same video twice.

## Find four things first

- **One message.** What should people remember? If there are several, ask the brand which comes first.
- **Must have.** A sentence to say, a detail to show, a tag to write.
- **Must not.** Health claims, competitors, music you cannot use.
- **Delivery.** How many videos, how long, which ratio, which date, used where.

Ask for whatever is missing in writing before you film. How long the video may be used, and whether it will run as an ad, are the two questions people forget most.

## Split the message into scenes

Give each scene one job: catch, show, prove, close. Four or five scenes are enough for 20–30 seconds.

## Example: a thermos brand

**The brief says:** “Our thermos keeps coffee hot. Young professionals. 1 video, 25 s, 9:16. Do not say it is leak-proof.”

You turn it into this list:

1. **Catch (0–3 s):** A cold cup of coffee on a desk. “Meeting over, coffee over.”
2. **Show (3–10 s):** Filling the thermos in the kitchen in the morning, closing the lid. Close-up.
3. **Prove (10–19 s):** Opening it at the desk the same day, steam. Keep a clock in the frame and do not cut.
4. **Close (19–25 s):** A sip, a look at the camera. “Still hot in the afternoon.”

**Watch out:** do not say “leak-proof” and do not turn it upside down. **Ask:** may we name a number of hours?

Film every scene twice, once with speech and once silent. You will be glad of the choice when you edit.

## Checklist

- The one message is written as a single sentence
- Must have and must not are separate lists
- Every scene has a job, a length and a place
- The product is clean and there is a spare
- Ratio, length and delivery date are in writing
- You asked where and how long the video will be used
- The brand saw the plan before the shoot`,
    },
    az: {
      title: 'Brend brifini çəkiliş planına çevirmək',
      summary: 'Bir səhifəlik brifi çəkiliş günü əlində tutacağın qısa siyahıya çevir.',
      body: `Brif nə istənildiyini deyir, necə çəkiləcəyini demir. Bu boşluğu çəkilişdən əvvəl doldursan, eyni videonu iki dəfə çəkməzsən.

## Əvvəlcə dörd şeyi tap

- **Tək mesaj.** İzləyən nəyi yadda saxlayacaq? Bir neçədirsə, hansının əsas olduğunu brenddən soruş.
- **Mütləq olanlar.** Deyiləcək cümlə, göstəriləcək detal, yazılacaq etiket.
- **Olmaz.** Sağlamlıq iddiası, rəqib brend, istifadə oluna bilməyən musiqi.
- **Təhvil.** Neçə video, hansı müddət, hansı nisbət, hansı tarix, harada istifadə olunacaq.

Çatışmayanı çəkilişdən əvvəl yazılı soruş. İstifadə müddəti və reklamda istifadə ən çox unudulan iki sualdır.

## Mesajı səhnələrə böl

Hər səhnə bir iş görsün: diqqət çək, göstər, sübut et, bitir. 20–30 saniyəlik video üçün dörd-beş səhnə kifayətdir.

## Nümunə: termos brendi

**Brifdə yazılıb:** “Termosumuz qəhvəni isti saxlayır. Gənc işçilər. 1 video, 25 san, 9:16. Axıtmır deməyin.”

Bunu belə siyahıya çevirirsən:

1. **Diqqət (0–3 san):** Masada soyumuş qəhvə. “İclas bitdi, qəhvəm də bitdi.”
2. **Göstər (3–10 san):** Səhər mətbəxdə termosu doldurmaq, qapağı bağlamaq. Yaxın plan.
3. **Sübut et (10–19 san):** Eyni gün masada qapağı açmaq, buxar. Saat kadrda görünsün, kəsmə.
4. **Bitir (19–25 san):** Bir qurtum, kameraya baxış. “Günortadan sonra hələ isti idi.”

**Diqqət:** “Axıtmır” demə, termosu tərs çevirmə. **Soruş:** Neçə saat ifadəsini işlətmək olar?

Hər səhnəni iki dəfə çək: biri danışıqla, biri səssiz. Montajda seçimin olar.

## Yoxlama siyahısı

- Tək mesaj bir cümlə ilə yazılıb
- Mütləq və olmaz siyahıları ayrıdır
- Hər səhnənin işi, müddəti və yeri bəllidir
- Məhsul təmizdir, ehtiyatı var
- Nisbət, müddət və təhvil tarixi yazılıdır
- İstifadə yeri və müddəti soruşulub
- Plan çəkilişdən əvvəl brendə göstərilib`,
    },
    ar: {
      title: 'تحويل موجز العلامة إلى خطة تصوير',
      summary: 'حوّل موجزًا من صفحة واحدة إلى قائمة قصيرة تحملها يوم التصوير.',
      body: `يخبرك الموجز بما هو مطلوب، لا بكيفية تصويره. إذا ملأت هذه الفجوة قبل التصوير فلن تصوّر الفيديو نفسه مرتين.

## ابحث أولًا عن أربعة أشياء

- **رسالة واحدة.** ماذا سيتذكر المشاهد؟ إن تعددت الرسائل فاسأل العلامة عن الأهم.
- **المطلوب حتمًا.** جملة تُقال أو تفصيل يظهر أو وسم يُكتب.
- **الممنوع.** ادعاءات صحية أو منافسون أو موسيقى لا يجوز استخدامها.
- **التسليم.** عدد الفيديوهات والمدة والأبعاد والتاريخ ومكان الاستخدام.

اسأل كتابةً عن كل ما ينقص قبل التصوير. أكثر سؤالين يُنسيان هما مدة الاستخدام، والاستخدام في الإعلانات.

## قسّم الرسالة إلى مشاهد

لكل مشهد مهمة واحدة: اجذب، أظهر، أثبت، اختم. تكفي أربعة أو خمسة مشاهد لفيديو من 20 إلى 30 ثانية.

## مثال: علامة ترمس

**يقول الموجز:** «الترمس يُبقي القهوة ساخنة. موظفون شباب. فيديو واحد، 25 ثانية، 9:16. لا تقولوا إنه لا يسرّب.»

تحوّله إلى هذه القائمة:

1. **اجذب (0–3 ث):** كوب قهوة بارد على المكتب. «انتهى الاجتماع وانتهت قهوتي.»
2. **أظهر (3–10 ث):** ملء الترمس صباحًا في المطبخ وإغلاق الغطاء. لقطة قريبة.
3. **أثبت (10–19 ث):** فتحه على المكتب في اليوم نفسه مع البخار. لتظهر الساعة في اللقطة ومن دون قطع.
4. **اختم (19–25 ث):** رشفة ونظرة إلى الكاميرا. «ما زالت ساخنة بعد الظهر.»

**انتبه:** لا تقل «لا يسرّب» ولا تقلب الترمس. **اسأل:** هل يمكن ذكر عدد الساعات؟

صوّر كل مشهد مرتين، مرة بالكلام ومرة صامتًا، لتجد خيارات عند المونتاج.

## قائمة التحقق

- الرسالة مكتوبة في جملة واحدة
- قائمة المطلوب منفصلة عن قائمة الممنوع
- لكل مشهد مهمة ومدة ومكان
- المنتج نظيف وهناك نسخة احتياطية
- الأبعاد والمدة وموعد التسليم مكتوبة
- سألت عن مكان الاستخدام ومدته
- اطّلعت العلامة على الخطة قبل التصوير`,
    },
  },
  {
    slug: 'telefonla-isik-ve-ses',
    tr: {
      title: 'Telefonla çekimde ışık ve ses kontrolü',
      summary: 'Pahalı ekipman almadan, çekimden önce beş dakikada yapılacak kontroller.',
      body: `İyi görünen bir ev çekiminin sırrı genelde kamera değil, pencerenin yeridir. Sesin sırrı da telefonun ağzına uzaklığıdır.

## Işık

- **Pencereye dön.** Işık yüzüne önden ya da hafif yandan gelsin. Pencere arkanda kalırsa yüzün kararır.
- **Tavan lambasını kapat.** Gün ışığı mavi, lamba sarıdır. İkisi bir arada cildi ve ürünü yanlış renkte gösterir.
- **Netliği ve ışığı kilitle.** Telefon ekranında yüzüne basılı tut. Kilitlemezsen elini kaldırdığında görüntü parlar ya da kararır.
- **Merceği sil.** En sık atlanan adım budur.

## Ses

- **Yakın dur.** Telefon bir kol boyundan uzaksa kablolu ya da yaka mikrofonu kullan.
- **Odayı sustur.** Buzdolabı, klima, bildirim sesi. On saniye sessiz kayıt al ve kulaklıkla dinle.
- **Yankıyı kes.** Banyo ve boş oda yankı yapar. Kadrajın dışına havlu ya da battaniye koy.

## Örnek: banyoda krem çekimi

Pencere solda, tezgâh önünde. Telefonu göz hizasında, pencereyle aranda durmayacak biçimde koy. Tavan ışığını kapat. Kremi eline sür ve ekrana bak: beyaz krem bembeyaz bir leke gibi görünüyorsa ışık fazladır, pozlamayı biraz düşür.

Sonra on saniyelik deneme çek ve üç yeri kontrol et: yüzün, ürünün yazısı, elin. El alt kenarda kesiliyorsa telefonu geri al, yakınlaştırma yapma. Son olarak kapının arkasına bir havlu as ve sesi bir daha dinle.

## Kontrol listesi

- Mercek temiz
- Pencere önde ya da yanda, tavan ışığı kapalı
- Netlik ve pozlama kilitli
- 1080p ya da üstü, dikey
- Ürünün yazısı okunuyor
- El ve ürün hareket ederken kadrajda kalıyor
- On saniyelik deneme kulaklıkla dinlendi
- Uçak modu açık, depolamada yer var`,
    },
    en: {
      title: 'Checking light and sound when you film with a phone',
      summary: 'Five minutes of checks before you film, without buying expensive gear.',
      body: `When something filmed at home looks good, the reason is usually where the window is, not the camera. Sound depends on how far the phone is from your mouth.

## Light

- **Face the window.** Light should come from the front or slightly from the side. With the window behind you, your face goes dark.
- **Turn the ceiling lamp off.** Daylight is blue, lamps are yellow. Mixed together they give skin and product the wrong colour.
- **Lock focus and exposure.** Press and hold on your face on the screen. Otherwise the picture gets brighter or darker whenever you raise your hand.
- **Wipe the lens.** It is the step people skip most.

## Sound

- **Stay close.** If the phone is further than an arm’s length, use a wired or clip-on microphone.
- **Quiet the room.** Fridge, air conditioning, notifications. Record ten silent seconds and listen with headphones.
- **Stop the echo.** Bathrooms and empty rooms echo. Put a towel or blanket just outside the frame.

## Example: filming a cream in the bathroom

The window is on the left, the counter in front of you. Put the phone at eye level where it does not block the window. Turn the ceiling light off. Spread the cream on your hand and look at the screen: if it looks like a flat white patch, there is too much light, so lower the exposure a little.

Then film a ten-second test and check three places: your face, the writing on the product, your hand. If the hand is cut off at the bottom, move the phone back and do not zoom. Finally hang a towel behind the door and listen to the sound once more.

## Checklist

- The lens is clean
- Window in front or to the side, ceiling light off
- Focus and exposure are locked
- 1080p or higher, vertical
- The writing on the product is readable
- Hand and product stay in frame while moving
- You listened to a ten-second test with headphones
- Flight mode is on and there is storage left`,
    },
    az: {
      title: 'Telefonla çəkilişdə işıq və səs yoxlaması',
      summary: 'Bahalı avadanlıq almadan, çəkilişdən əvvəl beş dəqiqəlik yoxlama.',
      body: `Evdə çəkilmiş video yaxşı görünürsə, səbəb adətən kamera yox, pəncərənin yeridir. Səs isə telefonun ağzından nə qədər uzaq olmasından asılıdır.

## İşıq

- **Üzünü pəncərəyə çevir.** İşıq öndən və ya azca yandan gəlsin. Pəncərə arxanda qalsa, üzün qaralır.
- **Tavan lampasını söndür.** Gün işığı mavi, lampa sarıdır. İkisi birlikdə dərini və məhsulu yanlış rəngdə göstərir.
- **Fokusu və işığı kilidlə.** Ekranda üzünün üstünə basıb saxla. Yoxsa əlini qaldıranda görüntü parlayır və ya qaralır.
- **Linzanı sil.** Ən çox unudulan addım budur.

## Səs

- **Yaxın dur.** Telefon bir qol boyundan uzaqdırsa, simli və ya yaxa mikrofonu işlət.
- **Otağı sakitləşdir.** Soyuducu, kondisioner, bildiriş səsi. On saniyə səssiz yaz və qulaqlıqla dinlə.
- **Əks-sədanı azalt.** Hamam və boş otaq səs qaytarır. Kadrdan kənara dəsmal və ya yorğan qoy.

## Nümunə: hamamda krem çəkilişi

Pəncərə solda, masa qarşındadır. Telefonu göz səviyyəsində, pəncərənin qabağını kəsməyəcək yerə qoy. Tavan işığını söndür. Kremi əlinə sürt və ekrana bax: krem düm ağ ləkə kimi görünürsə, işıq çoxdur, ekspozisiyanı bir az azalt.

Sonra on saniyəlik sınaq çək və üç yeri yoxla: üzün, məhsulun yazısı, əlin. Əl aşağıda kəsilirsə, telefonu geri çək, yaxınlaşdırma etmə. Sonda qapının arxasına dəsmal as və səsi bir daha dinlə.

## Yoxlama siyahısı

- Linza təmizdir
- Pəncərə öndə və ya yandadır, tavan işığı sönülüdür
- Fokus və ekspozisiya kilidlidir
- 1080p və ya yuxarı, şaquli
- Məhsulun yazısı oxunur
- Əl və məhsul hərəkət edəndə kadrda qalır
- On saniyəlik sınaq qulaqlıqla dinlənilib
- Uçuş rejimi açıqdır, yaddaşda yer var`,
    },
    ar: {
      title: 'ضبط الضوء والصوت عند التصوير بالهاتف',
      summary: 'فحوص تستغرق خمس دقائق قبل التصوير ومن دون معدات باهظة.',
      body: `حين يبدو التصوير المنزلي جميلًا فالسبب غالبًا هو موضع النافذة لا الكاميرا. أما الصوت فيتوقف على المسافة بين الهاتف وفمك.

## الضوء

- **واجه النافذة.** ليأتِ الضوء من الأمام أو من الجانب قليلًا. إن كانت النافذة خلفك أظلم وجهك.
- **أطفئ مصباح السقف.** ضوء النهار أزرق والمصباح أصفر، واجتماعهما يغيّر لون البشرة والمنتج.
- **ثبّت التركيز والإضاءة.** اضغط مطولًا على وجهك في الشاشة، وإلا تغيّر سطوع الصورة كلما رفعت يدك.
- **امسح العدسة.** هذه أكثر خطوة تُنسى.

## الصوت

- **ابقَ قريبًا.** إذا ابتعد الهاتف أكثر من طول الذراع فاستخدم ميكروفونًا سلكيًا أو مشبكًا.
- **أسكت الغرفة.** الثلاجة والمكيّف والإشعارات. سجّل عشر ثوانٍ صامتة واستمع بالسماعات.
- **خفّف الصدى.** الحمّام والغرفة الفارغة يُحدثان صدى. ضع منشفة أو بطانية خارج الكادر.

## مثال: تصوير كريم في الحمّام

النافذة على اليسار والطاولة أمامك. ضع الهاتف بمستوى العين حيث لا يحجب النافذة، وأطفئ ضوء السقف. وزّع الكريم على يدك وانظر إلى الشاشة: إن ظهر كبقعة بيضاء بلا تفاصيل فالضوء زائد، فاخفض التعريض قليلًا.

ثم صوّر تجربة من عشر ثوانٍ وافحص ثلاثة أماكن: وجهك والكتابة على المنتج ويدك. إن قُطعت اليد من الأسفل فأبعد الهاتف ولا تستخدم التقريب. وأخيرًا علّق منشفة خلف الباب واستمع إلى الصوت مرة أخرى.

## قائمة التحقق

- العدسة نظيفة
- النافذة أمامك أو بجانبك وضوء السقف مطفأ
- التركيز والتعريض مثبّتان
- دقة 1080p أو أعلى وبوضع عمودي
- الكتابة على المنتج مقروءة
- اليد والمنتج يبقيان في الكادر أثناء الحركة
- استمعت إلى تجربة من عشر ثوانٍ بالسماعات
- وضع الطيران مفعّل وفي الذاكرة مساحة`,
    },
  },
];
