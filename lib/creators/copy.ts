import type { Locale } from '@/types';

/** Yoca Creators — words of the public site. Services, formats and steps keep the same order in every language. */
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { creators: string; brands: string; services: string; stories: string; matching: string; academy: string; contact: string; back: string; menu: string; close: string; pause: string; play: string; language: string };
  hero: { lines: [string, string, string]; sub: string; creator: string; brand: string };
  worlds: { create: string; createTag: string; createText: string; createPoints: string[]; createCta: string; represent: string; representTag: string; representText: string; representPoints: string[]; representCta: string };
  wall: { title: string; text: string; names: string[] };
  services: { title: string; items: Array<{ name: string; text: string }> };
  stories: { title: [string, string]; text: string; next: string; previous: string; items: Array<{ name: string; text: string }> };
  impact: { title: string; text: string; steps: Array<{ name: string; text: string }> };
  matching: { title: [string, string]; text: string; hint: string; note: string; criteria: string[]; brand: string };
  academy: { title: [string, string, string]; text: string; topics: string[]; note: string; cta: string };
  finale: { title: [string, string]; creator: string; brand: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators — İçerik üreticileri ve markalar', description: 'Yoca Creators, içerik üreticileriyle markaları buluşturur: influencer pazarlaması, UGC üretimi ve içerik üreticisi yönetimi.' },
  nav: { creators: 'Üreticiler', brands: 'Markalar', services: 'Hizmetler', stories: 'UGC', matching: 'Eşleşme', academy: 'Akademi', contact: 'Bize yaz', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', pause: 'Hareketi durdur', play: 'Hareketi başlat', language: 'Dil seç' },
  hero: { lines: ['YARATICILIK', 'İNSANLARI', 'BULUŞTURUR.'], sub: 'Markaları ve içerik üreticilerini bir araya getiriyoruz: samimi bağlar, akılda kalan hikâyeler ve ölçülebilir büyüme için.', creator: 'İçerik üreticisiyim', brand: 'Markayım' },
  worlds: {
    create: 'ÜRETİYORUM.', createTag: 'İçerik üreticileri için', createText: 'Takipçi sayından önce ne ürettiğine bakıyoruz. Sesine uyan markalarla, net bir brief ve net koşullarla çalışırsın.', createPoints: ['UGC için takipçi şartı yok', 'Ne isteneceği baştan yazılı', 'Kullanım hakkı ve ücret konuşulmadan çekim yok'], createCta: 'Kendini anlat',
    represent: 'BİR MARKAYI TEMSİL EDİYORUM.', representTag: 'Markalar için', representText: 'Doğru sesi bulmaktan yayına ve ölçüme kadar bütün süreci tek ekip yürütür. Siz kararı verirsiniz, operasyonu biz taşırız.', representPoints: ['Hedefe göre üretici seçimi', 'Brief, çekim ve revizyon yönetimi', 'Kullanım hakları ve reklam etiketi'], representCta: 'Kampanyanı anlat',
  },
  wall: { title: 'Her konunun bir sesi var.', text: 'Güzellikten otomobile, on üç alanda üretici arıyoruz.', names: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'] },
  services: { title: 'Ne yapıyoruz?', items: [
    { name: 'Influencer pazarlaması', text: 'Hedef kitlenin zaten dinlediği kişilerle, markaya uyan bir hikâye kurarız.' },
    { name: 'UGC üretimi', text: 'Ürünü gerçek kullanımıyla gösteren dikey videolar. Akışta reklam gibi durmaz.' },
    { name: 'Üretici yönetimi', text: 'İletişim, takvim, revizyon ve teslim tek elden yürür.' },
    { name: 'Ürün gönderimi', text: 'Ürünü doğru kişiye ulaştırır, deneyimin içeriğe dönüşmesini takip ederiz.' },
    { name: 'Marka elçileri', text: 'Tek seferlik paylaşım yerine aylarca süren, tanıdık bir yüz.' },
    { name: 'Satış ortaklığı', text: 'Üreticinin kazancı satışa bağlanır, katkısı bağlantı ve kodla izlenir.' },
    { name: 'Yaratıcı kampanyalar', text: 'Birçok üreticinin aynı fikri kendi diliyle anlattığı kampanyalar.' },
    { name: 'Reklam içerikleri', text: 'Üretici videolarını reklam formatına uyarlar, farklı açılışları test ederiz.' } ] },
  stories: { title: ['GERÇEK İNSANLAR.', 'GERÇEK HİKÂYELER.'], text: 'UGC’nin sekiz hâli. Hepsi tek bir soruya cevap verir: Bunu ben de kullanır mıyım?', next: 'Sonraki', previous: 'Önceki', items: [
    { name: 'Ürün yorumu', text: 'Denedim, işte düşüncem.' }, { name: 'Kutu açılışı', text: 'İlk karşılaşma anı.' }, { name: 'Nasıl yapılır', text: 'Adım adım kullanım.' }, { name: 'Günlük yaşam', text: 'Ürün, hayatın içinde.' }, { name: 'Ürün gösterimi', text: 'Ne işe yaradığını göster.' }, { name: 'Deneyim anlatımı', text: 'Öncesi ve sonrası.' }, { name: 'Kısa reklam', text: 'On beş saniyede bir fikir.' }, { name: 'Performans videosu', text: 'Test edilmek için çekilir.' } ] },
  impact: { title: 'Fikirden etkiye', text: 'Yoca Growth Engine™ yöntemi, içerik üreticileriyle çalışıyor.', steps: [
    { name: 'KEŞFET', text: 'Hedefi, kitleyi ve konuşulan dili öğreniriz.' }, { name: 'EŞLEŞTİR', text: 'Markaya uyan üreticileri bir araya getiririz.' }, { name: 'ÜRET', text: 'Tek brief, her üreticide farklı bir anlatım.' }, { name: 'YAYINLA', text: 'İçerik doğru kanalda, doğru sırayla çıkar.' }, { name: 'ÖLÇ', text: 'İşe yarayanı büyütür, yaramayanı bırakırız.' } ] },
  matching: { title: ['DOĞRU SES.', 'DOĞRU KİTLE.'], text: 'Önce ölçütleri süzeriz, sonra insan gözüyle karar veririz. Ölçüt seç, kimlerin yaklaştığını gör.', hint: 'Ölçüt seç', note: 'Örnek gösterimdir, gerçek kişi verisi içermez.', criteria: ['Marka uyumu', 'İçerik tarzı', 'Kitle', 'Dil', 'Konum', 'Bütçe', 'Hedef', 'Performans'], brand: 'MARKA' },
  academy: { title: ['ÖĞREN.', 'ÜRET.', 'BÜYÜ.'], text: 'Yoca Academy, üretici olmak ve markalarla çalışmak isteyenler için hazırlanıyor.', topics: ['UGC’nin temelleri', 'Kişisel marka', 'Telefonla video çekimi', 'Influencer pazarlaması', 'Üreticiler için yapay zekâ', 'Kurgu teknikleri', 'Yaratıcı strateji', 'Markalarla çalışmak'], note: 'Henüz açılmadı.', cta: 'Açılınca haber ver' },
  finale: { title: ['SIRADAKİNİ', 'BİRLİKTE ÜRETELİM.'], creator: 'Üretici ol', brand: 'Kampanya başlat' },
  footer: { text: 'Markalar ve gerçek sesler burada buluşur.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
};

const en: CreatorsCopy = {
  meta: { title: 'Yoca Creators — Creators and brands', description: 'Yoca Creators brings creators and brands together: influencer marketing, UGC production and creator management.' },
  nav: { creators: 'For creators', brands: 'For brands', services: 'Services', stories: 'UGC', matching: 'Matching', academy: 'Academy', contact: 'Write to us', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', pause: 'Pause motion', play: 'Play motion', language: 'Choose language' },
  hero: { lines: ['CREATIVITY', 'CONNECTS', 'PEOPLE.'], sub: 'We bring brands and creators together to build authentic connections, unforgettable stories and measurable growth.', creator: 'I’m a creator', brand: 'I’m a brand' },
  worlds: {
    create: 'I CREATE.', createTag: 'For creators', createText: 'We look at what you make before how many follow you. You work with brands that suit your voice, on a clear brief and clear terms.', createPoints: ['No follower count needed for UGC', 'What is expected is written down first', 'No shoot before rights and fees are agreed'], createCta: 'Tell us about you',
    represent: 'I REPRESENT A BRAND.', representTag: 'For brands', representText: 'One team runs the whole process, from finding the right voice to publishing and measuring. You make the calls, we carry the work.', representPoints: ['Creators chosen for your goal', 'Brief, shoot and revisions handled', 'Usage rights and ad disclosure'], representCta: 'Tell us your campaign',
  },
  wall: { title: 'Every subject has a voice.', text: 'From beauty to cars, we are looking for creators in thirteen fields.', names: ['Beauty', 'Skincare', 'Fashion', 'Fitness', 'Travel', 'Lifestyle', 'Food', 'Technology', 'Gaming', 'Automotive', 'Home', 'Entertainment', 'Pets'] },
  services: { title: 'What we do', items: [
    { name: 'Influencer marketing', text: 'A story that fits the brand, told by people your audience already listens to.' },
    { name: 'UGC production', text: 'Vertical videos that show the product in real use and belong in the feed.' },
    { name: 'Creator management', text: 'Contact, calendar, revisions and delivery in one pair of hands.' },
    { name: 'Product seeding', text: 'We get the product to the right person and follow it until it becomes content.' },
    { name: 'Brand ambassadors', text: 'A familiar face for months instead of a single post.' },
    { name: 'Affiliate marketing', text: 'Creators earn from sales, and links and codes show what they brought.' },
    { name: 'Creative campaigns', text: 'One idea that many creators tell in their own way.' },
    { name: 'Paid social content', text: 'We turn creator videos into ads and test different openings.' } ] },
  stories: { title: ['REAL PEOPLE.', 'REAL STORIES.'], text: 'Eight kinds of UGC. All of them answer one question: would I use this too?', next: 'Next', previous: 'Previous', items: [
    { name: 'Product review', text: 'I tried it, here is what I think.' }, { name: 'Unboxing', text: 'The first meeting.' }, { name: 'Tutorial', text: 'Step by step.' }, { name: 'Lifestyle', text: 'The product inside a day.' }, { name: 'Demonstration', text: 'Show what it does.' }, { name: 'Testimonial', text: 'Before and after.' }, { name: 'Short commercial', text: 'One idea in fifteen seconds.' }, { name: 'Performance creative', text: 'Filmed to be tested.' } ] },
  impact: { title: 'From idea to impact', text: 'The Yoca Growth Engine™ method, working with creators.', steps: [
    { name: 'DISCOVER', text: 'We learn the goal, the audience and the way they talk.' }, { name: 'MATCH', text: 'We bring together the creators who suit the brand.' }, { name: 'CREATE', text: 'One brief, a different telling from every creator.' }, { name: 'LAUNCH', text: 'Content goes out on the right channel, in the right order.' }, { name: 'MEASURE', text: 'We grow what works and drop what does not.' } ] },
  matching: { title: ['THE RIGHT VOICE.', 'THE RIGHT AUDIENCE.'], text: 'We filter by criteria first, then people decide. Pick criteria and see who moves closer.', hint: 'Pick criteria', note: 'An illustration. It holds no real person’s data.', criteria: ['Brand fit', 'Content style', 'Audience', 'Language', 'Location', 'Budget', 'Goal', 'Performance'], brand: 'BRAND' },
  academy: { title: ['LEARN.', 'CREATE.', 'GROW.'], text: 'Yoca Academy is in the making for people who want to create and work with brands.', topics: ['UGC fundamentals', 'Personal branding', 'Mobile video production', 'Influencer marketing', 'AI for creators', 'Editing techniques', 'Creative strategy', 'Working with brands'], note: 'Not open yet.', cta: 'Tell me when it opens' },
  finale: { title: ['LET’S CREATE', 'WHAT’S NEXT.'], creator: 'Become a creator', brand: 'Start a campaign' },
  footer: { text: 'Where brands meet authentic voices.', explore: 'Explore', yoca: 'Yoca', privacy: 'Privacy' },
};

const az: CreatorsCopy = {
  meta: { title: 'Yoca Creators — Kreatorlar və brendlər', description: 'Yoca Creators kreatorları və brendləri bir araya gətirir: influencer marketinqi, UGC istehsalı və kreator idarəçiliyi.' },
  nav: { creators: 'Kreatorlar', brands: 'Brendlər', services: 'Xidmətlər', stories: 'UGC', matching: 'Uyğunluq', academy: 'Akademiya', contact: 'Bizə yaz', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', pause: 'Hərəkəti dayandır', play: 'Hərəkəti başlat', language: 'Dil seç' },
  hero: { lines: ['YARADICILIQ', 'İNSANLARI', 'BİRLƏŞDİRİR.'], sub: 'Brendləri və kreatorları bir araya gətiririk: səmimi əlaqələr, yadda qalan hekayələr və ölçülə bilən inkişaf üçün.', creator: 'Mən kreatoram', brand: 'Mən brendəm' },
  worlds: {
    create: 'YARADIRAM.', createTag: 'Kreatorlar üçün', createText: 'İzləyici sayından əvvəl nə yaratdığına baxırıq. Səsinə uyğun brendlərlə, aydın brif və aydın şərtlərlə işləyirsən.', createPoints: ['UGC üçün izləyici şərti yoxdur', 'Gözlənilən iş əvvəlcədən yazılır', 'Hüquq və ödəniş razılaşdırılmadan çəkiliş yoxdur'], createCta: 'Özün haqqında yaz',
    represent: 'BİR BRENDİ TƏMSİL EDİRƏM.', representTag: 'Brendlər üçün', representText: 'Düzgün səsi tapmaqdan yayıma və ölçməyə qədər bütün prosesi bir komanda aparır. Qərarı siz verirsiniz, işi biz daşıyırıq.', representPoints: ['Məqsədə uyğun kreator seçimi', 'Brif, çəkiliş və düzəlişlərin idarəsi', 'İstifadə hüquqları və reklam nişanı'], representCta: 'Kampaniyanı danış',
  },
  wall: { title: 'Hər mövzunun bir səsi var.', text: 'Gözəllikdən avtomobilə qədər on üç sahədə kreator axtarırıq.', names: ['Gözəllik', 'Dəriyə qulluq', 'Moda', 'Fitnes', 'Səyahət', 'Həyat tərzi', 'Yemək', 'Texnologiya', 'Oyun', 'Avtomobil', 'Ev', 'Əyləncə', 'Ev heyvanı'] },
  services: { title: 'Nə edirik?', items: [
    { name: 'Influencer marketinqi', text: 'Auditoriyanın onsuz da dinlədiyi insanlarla brendə uyğun hekayə qururuq.' },
    { name: 'UGC istehsalı', text: 'Məhsulu real istifadədə göstərən şaquli videolar.' },
    { name: 'Kreator idarəçiliyi', text: 'Əlaqə, təqvim, düzəliş və təhvil bir əldən aparılır.' },
    { name: 'Məhsul göndərişi', text: 'Məhsulu düzgün insana çatdırır, kontentə çevrilməsini izləyirik.' },
    { name: 'Brend elçiləri', text: 'Tək paylaşım əvəzinə aylarla davam edən tanış sima.' },
    { name: 'Satış tərəfdaşlığı', text: 'Kreatorun qazancı satışa bağlanır, töhfəsi link və kodla izlənir.' },
    { name: 'Kreativ kampaniyalar', text: 'Bir ideyanı çoxlu kreator öz dilində danışır.' },
    { name: 'Reklam məzmunu', text: 'Kreator videolarını reklama uyğunlaşdırır, müxtəlif girişləri sınayırıq.' } ] },
  stories: { title: ['REAL İNSANLAR.', 'REAL HEKAYƏLƏR.'], text: 'UGC-nin səkkiz növü. Hamısı bir suala cavab verir: bunu mən də istifadə edərəmmi?', next: 'Növbəti', previous: 'Əvvəlki', items: [
    { name: 'Məhsul rəyi', text: 'Sınadım, fikrim budur.' }, { name: 'Qutu açılışı', text: 'İlk görüş anı.' }, { name: 'Necə edilir', text: 'Addım-addım istifadə.' }, { name: 'Gündəlik həyat', text: 'Məhsul həyatın içində.' }, { name: 'Məhsul nümayişi', text: 'Nəyə yaradığını göstər.' }, { name: 'Təcrübə', text: 'Əvvəl və sonra.' }, { name: 'Qısa reklam', text: 'On beş saniyədə bir ideya.' }, { name: 'Performans videosu', text: 'Sınaq üçün çəkilir.' } ] },
  impact: { title: 'İdeyadan təsirə', text: 'Yoca Growth Engine™ metodu kreatorlarla işləyir.', steps: [
    { name: 'KƏŞF ET', text: 'Məqsədi, auditoriyanı və onun dilini öyrənirik.' }, { name: 'UYĞUNLAŞDIR', text: 'Brendə uyğun kreatorları bir araya gətiririk.' }, { name: 'YARAT', text: 'Bir brif, hər kreatorda fərqli hekayə.' }, { name: 'YAYIMLA', text: 'Kontent düzgün kanalda, düzgün ardıcıllıqla çıxır.' }, { name: 'ÖLÇ', text: 'İşləyəni böyüdür, işləməyəni buraxırıq.' } ] },
  matching: { title: ['DÜZGÜN SƏS.', 'DÜZGÜN AUDİTORİYA.'], text: 'Əvvəl meyarlara görə süzürük, sonra insanlar qərar verir. Meyar seç, kimin yaxınlaşdığını gör.', hint: 'Meyar seç', note: 'Nümunə təsvirdir, real şəxs məlumatı yoxdur.', criteria: ['Brend uyğunluğu', 'Məzmun tərzi', 'Auditoriya', 'Dil', 'Məkan', 'Büdcə', 'Məqsəd', 'Performans'], brand: 'BREND' },
  academy: { title: ['ÖYRƏN.', 'YARAT.', 'BÖYÜ.'], text: 'Yoca Academy kreator olmaq və brendlərlə işləmək istəyənlər üçün hazırlanır.', topics: ['UGC-nin əsasları', 'Şəxsi brend', 'Telefonla video çəkilişi', 'Influencer marketinqi', 'Kreatorlar üçün süni intellekt', 'Montaj texnikaları', 'Kreativ strategiya', 'Brendlərlə işləmək'], note: 'Hələ açılmayıb.', cta: 'Açılanda xəbər ver' },
  finale: { title: ['NÖVBƏTİNİ', 'BİRLİKDƏ YARADAQ.'], creator: 'Kreator ol', brand: 'Kampaniya başlat' },
  footer: { text: 'Brendlər və səmimi səslər burada görüşür.', explore: 'Kəşf et', yoca: 'Yoca', privacy: 'Məxfilik' },
};

const ar: CreatorsCopy = {
  meta: { title: 'Yoca Creators — صنّاع المحتوى والعلامات', description: 'تجمع Yoca Creators صنّاع المحتوى والعلامات التجارية: تسويق المؤثرين وإنتاج UGC وإدارة صنّاع المحتوى.' },
  nav: { creators: 'لصنّاع المحتوى', brands: 'للعلامات', services: 'الخدمات', stories: 'UGC', matching: 'المطابقة', academy: 'الأكاديمية', contact: 'راسلنا', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', pause: 'إيقاف الحركة', play: 'تشغيل الحركة', language: 'اختر اللغة' },
  hero: { lines: ['الإبداع', 'يجمع', 'الناس.'], sub: 'نجمع العلامات وصنّاع المحتوى لبناء روابط صادقة وقصص لا تُنسى ونمو يمكن قياسه.', creator: 'أنا صانع محتوى', brand: 'أنا علامة تجارية' },
  worlds: {
    create: 'أنا أصنع.', createTag: 'لصنّاع المحتوى', createText: 'ننظر إلى ما تصنعه قبل عدد متابعيك. تعمل مع علامات تناسب صوتك، بموجز واضح وشروط واضحة.', createPoints: ['لا يُشترط عدد متابعين لمحتوى UGC', 'المطلوب مكتوب منذ البداية', 'لا تصوير قبل الاتفاق على الحقوق والأجر'], createCta: 'عرّفنا بنفسك',
    represent: 'أمثّل علامة تجارية.', representTag: 'للعلامات', representText: 'فريق واحد يدير العملية كلها، من إيجاد الصوت المناسب إلى النشر والقياس. القرار لكم والتنفيذ علينا.', representPoints: ['اختيار صنّاع المحتوى وفق الهدف', 'إدارة الموجز والتصوير والتعديلات', 'حقوق الاستخدام والإفصاح الإعلاني'], representCta: 'حدّثنا عن حملتك',
  },
  wall: { title: 'لكل موضوع صوت.', text: 'من الجمال إلى السيارات، نبحث عن صنّاع محتوى في ثلاثة عشر مجالًا.', names: ['الجمال', 'العناية بالبشرة', 'الأزياء', 'اللياقة', 'السفر', 'نمط الحياة', 'الطعام', 'التقنية', 'الألعاب', 'السيارات', 'المنزل', 'الترفيه', 'الحيوانات الأليفة'] },
  services: { title: 'ماذا نقدّم؟', items: [
    { name: 'تسويق المؤثرين', text: 'قصة تناسب العلامة يرويها أشخاص يستمع إليهم جمهورك أصلًا.' },
    { name: 'إنتاج UGC', text: 'فيديوهات عمودية تُظهر المنتج في استخدامه الحقيقي.' },
    { name: 'إدارة صنّاع المحتوى', text: 'التواصل والجدول والتعديلات والتسليم في يد واحدة.' },
    { name: 'إرسال المنتجات', text: 'نوصل المنتج إلى الشخص المناسب ونتابع تحوّله إلى محتوى.' },
    { name: 'سفراء العلامة', text: 'وجه مألوف لأشهر بدل منشور واحد.' },
    { name: 'التسويق بالعمولة', text: 'يرتبط ربح الصانع بالمبيعات وتُقاس مساهمته بالروابط والرموز.' },
    { name: 'حملات إبداعية', text: 'فكرة واحدة يرويها كثيرون كلٌّ بأسلوبه.' },
    { name: 'محتوى الإعلانات', text: 'نحوّل فيديوهات الصنّاع إلى إعلانات ونختبر بدايات مختلفة.' } ] },
  stories: { title: ['أناس حقيقيون.', 'قصص حقيقية.'], text: 'ثمانية أشكال من UGC تجيب كلها عن سؤال واحد: هل سأستخدمه أنا أيضًا؟', next: 'التالي', previous: 'السابق', items: [
    { name: 'مراجعة منتج', text: 'جرّبته وهذا رأيي.' }, { name: 'فتح العلبة', text: 'لحظة اللقاء الأول.' }, { name: 'شرح الاستخدام', text: 'خطوة بخطوة.' }, { name: 'الحياة اليومية', text: 'المنتج وسط اليوم.' }, { name: 'عرض المنتج', text: 'أظهر ما يفعله.' }, { name: 'تجربة شخصية', text: 'قبل وبعد.' }, { name: 'إعلان قصير', text: 'فكرة في خمس عشرة ثانية.' }, { name: 'فيديو أداء', text: 'صُوِّر ليُختبر.' } ] },
  impact: { title: 'من الفكرة إلى الأثر', text: 'منهجية Yoca Growth Engine™ تعمل مع صنّاع المحتوى.', steps: [
    { name: 'اكتشف', text: 'نتعرّف إلى الهدف والجمهور ولغته.' }, { name: 'طابِق', text: 'نجمع الصنّاع المناسبين للعلامة.' }, { name: 'اصنع', text: 'موجز واحد ورواية مختلفة من كل صانع.' }, { name: 'أطلق', text: 'يظهر المحتوى في القناة الصحيحة وبالترتيب الصحيح.' }, { name: 'قِس', text: 'ننمّي ما ينجح ونترك ما لا ينجح.' } ] },
  matching: { title: ['الصوت المناسب.', 'الجمهور المناسب.'], text: 'نصفّي بالمعايير أولًا ثم يقرّر البشر. اختر معايير وشاهد من يقترب.', hint: 'اختر معايير', note: 'عرض توضيحي لا يحتوي بيانات أشخاص حقيقيين.', criteria: ['ملاءمة العلامة', 'أسلوب المحتوى', 'الجمهور', 'اللغة', 'الموقع', 'الميزانية', 'الهدف', 'الأداء'], brand: 'العلامة' },
  academy: { title: ['تعلّم.', 'اصنع.', 'انمُ.'], text: 'نُعدّ Yoca Academy لمن يريد صناعة المحتوى والعمل مع العلامات.', topics: ['أساسيات UGC', 'العلامة الشخصية', 'تصوير الفيديو بالهاتف', 'تسويق المؤثرين', 'الذكاء الاصطناعي للصنّاع', 'تقنيات المونتاج', 'الاستراتيجية الإبداعية', 'العمل مع العلامات'], note: 'لم تُفتح بعد.', cta: 'أخبرني عند الافتتاح' },
  finale: { title: ['لنصنع معًا', 'ما هو قادم.'], creator: 'كن صانع محتوى', brand: 'ابدأ حملة' },
  footer: { text: 'هنا تلتقي العلامات بالأصوات الصادقة.', explore: 'استكشف', yoca: 'Yoca', privacy: 'الخصوصية' },
};

export const CREATORS_COPY: Record<Locale, CreatorsCopy> = { en, tr, az, ar };
