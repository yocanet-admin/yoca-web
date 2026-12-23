import type { Locale } from '@/types';

/** Yoca Creators — words of the public site (V2). Lists keep the same order in every language. */
interface Named { name: string; text: string }
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { selected: string; how: string; services: string; academy: string; contact: string; apply: string; back: string; menu: string; close: string; language: string };
  concept: string;
  hero: { title: string; text: string; creator: string; brand: string; pause: string; play: string; alt: string };
  view: { title: string; group: string; behind: string; finished: string; behindAlt: string; finishedAlt: string; creatorText: string; creatorCta: string; brandText: string; brandCta: string };
  selected: { title: string; note: string; items: Array<Named & { alt: string }> };
  how: { title: string; steps: Named[] };
  services: { title: string; more: string; main: Array<Named & { details: Named[] }> };
  academy: { title: string; text: string; cta: string };
  closing: { title: string; creatorText: string; brandText: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
  form: {
    applyTitle: string; applyText: string; briefTitle: string; briefText: string;
    name: string; email: string; phone: string; city: string; optional: string;
    kind: string; kinds: [string, string, string];
    social: string; socialHint: string; other: string; portfolio: string; portfolioHint: string;
    fields: string; categories: string[];
    bio: string; bioHint: string; adult: string;
    company: string; site: string; need: string; needs: [string, string, string]; product: string; productHint: string; audience: string; content: string; contentHint: string; timing: string;
    send: string; sending: string; done: string; doneText: string; again: string;
    errName: string; errEmail: string; errLink: string; errBio: string; errAdult: string; errCompany: string; errProduct: string; errSend: string;
  };
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators — İçerik seninle başlar', description: 'Yoca Creators, markaları ürünlerini kendi tarzıyla anlatan içerik üreticileriyle buluşturur: influencer pazarlaması ve UGC üretimi.' },
  nav: { selected: 'Üretimler', how: 'Nasıl çalışıyoruz?', services: 'Hizmetler', academy: 'Academy', contact: 'İletişim', apply: 'Başvur', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', language: 'Dil seç' },
  concept: 'Konsept çalışma',
  hero: { title: 'İçerik seninle başlar.', text: 'Markaları, ürünlerini kendi tarzıyla anlatan içerik üreticileriyle buluşturuyoruz.', creator: 'İçerik üreticisiyim', brand: 'Markayım', pause: 'Filmi duraklat', play: 'Filmi oynat', alt: 'Bir içerik üreticisi, tripoda taktığı telefonunun kadrajını kontrol ediyor. Önünde buzlu cam bir şişe duruyor.' },
  view: {
    title: 'Aynı an, iki bakış.', group: 'Çekimin hangi yüzünü görmek istersin?', behind: 'Kamera arkası', finished: 'Yayındaki hâli',
    behindAlt: 'Üretici, ışığı şişeye yansıtmak için beyaz bir kartı ayarlıyor. Telefonu tripodda.', finishedAlt: 'Aynı çekimin bitmiş karesi: bir el, buzlu cam şişeyi traverten zeminden kaldırıyor.',
    creatorText: 'UGC için takipçi şartı yok. Ne çektiğini ve nasıl anlattığını göster.', creatorCta: 'Portfolyomla başvur',
    brandText: 'Ürününü, hedef kitleni ve ihtiyacın olan içerikleri anlat. Uygun üreticileri birlikte seçelim.', brandCta: 'Kampanya briefi gönder',
  },
  selected: { title: 'Seçili üretimler', note: 'Bu kareler yaklaşımımızı göstermek için yapay zekâyla hazırlandı. Gerçek bir müşteri ya da kişi göstermezler.', items: [
    { name: 'Sokakta stil videosu', text: 'Dikey video. Kıyafeti hareket hâlinde göstermek için.', alt: 'Kadıköy’de krem gömlekli bir adam dönerken arkadaşı onu telefonla çekiyor.' },
    { name: 'Stüdyodan üretim günlüğü', text: 'Dikey video serisi. Markanın nasıl çalıştığını anlatmak için.', alt: 'Bir yönetmen, stüdyoda kamerasının netliğini kontrol ediyor.' } ] },
  how: { title: 'Nasıl çalışıyoruz?', steps: [
    { name: 'Brief', text: 'Ürünü, hedefi ve sınırları yazarız.' }, { name: 'Eşleştirme', text: 'Tarzı markaya uyan üreticileri seçeriz.' }, { name: 'Çekim', text: 'Üretici kendi dilinde çeker.' }, { name: 'Onay', text: 'Kareyi, metni ve kullanım hakkını netleştiririz.' }, { name: 'Ölçüm', text: 'İşe yarayanı görür, sonrakini ona göre çekeriz.' } ] },
  services: { title: 'Hizmetler', more: 'Neler dahil?', main: [
    { name: 'Influencer Marketing', text: 'Ürünü, kitlenin zaten dinlediği kişiler anlatır.', details: [{ name: 'Marka elçileri', text: 'Tek paylaşım yerine aylarca süren iş birliği.' }, { name: 'Ürün gönderimi', text: 'Ürünü doğru kişiye ulaştırır, içeriğe dönüşmesini takip ederiz.' }, { name: 'Satış ortaklığı', text: 'Üreticinin kazancı satışa bağlanır.' }, { name: 'Yaratıcı kampanyalar', text: 'Birçok üretici aynı fikri kendi diliyle anlatır.' }] },
    { name: 'UGC Production', text: 'Ürünü gerçek kullanımıyla gösteren, akışa ait duran videolar.', details: [{ name: 'Reklam içerikleri', text: 'Üretici videolarını reklam formatına uyarlarız.' }, { name: 'Üretici yönetimi', text: 'İletişim, takvim, revizyon ve teslim tek elden yürür.' }] } ] },
  academy: { title: 'Academy hazırlanıyor.', text: 'Çekim, kurgu ve markalarla çalışma üzerine bir eğitim programı kuruyoruz. Erken katılmak istersen bize yaz.', cta: 'Bize yaz' },
  closing: { title: 'Birlikte ne üretelim?', creatorText: 'Hesaplarını ve işlerini paylaş, seni tanıyalım.', brandText: 'Ürününü ve hedefini anlat, planı birlikte kuralım.' },
  footer: { text: 'Markalar ve kendi sesiyle anlatanlar burada buluşur.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
  form: {
    applyTitle: 'Bize kendini göster.', applyText: 'Birkaç dakika sürer. Takipçi sayını sormuyoruz.', briefTitle: 'Neyi anlatmak istiyorsun?', briefText: 'Bildiğin kadarını yaz. Eksikleri birlikte tamamlarız.',
    name: 'Ad soyad', email: 'E-posta', phone: 'Telefon', city: 'Şehir', optional: 'isteğe bağlı',
    kind: 'Nasıl çalışmak istersin?', kinds: ['UGC üretirim', 'Kendi hesabımda paylaşırım', 'İkisi de'],
    social: 'Sosyal medya hesapların', socialHint: 'Kullanıcı adı ya da bağlantı. En az bir hesap ya da portfolyo bağlantısı yeterli.', other: 'Diğer hesap', portfolio: 'Portfolyo bağlantısı', portfolioHint: 'Drive klasörü, web sitesi ya da beğendiğin bir videon.',
    fields: 'Hangi konularda üretiyorsun?', categories: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'],
    bio: 'Kısa biyografi', bioHint: 'Kimsin, ne çekiyorsun, hangi dilde anlatıyorsun?', adult: '18 yaşından büyüğüm.',
    company: 'Marka ya da şirket', site: 'Web sitesi ya da sosyal hesap', need: 'Neye ihtiyacın var?', needs: ['UGC videoları', 'Influencer iş birliği', 'Henüz emin değilim'], product: 'Ürün ve hedef', productHint: 'Ne satıyorsun, bu kampanyadan ne bekliyorsun?', audience: 'Hedef kitle', content: 'İhtiyacın olan içerikler', contentHint: 'Örneğin: 6 dikey video, Türkçe ve İngilizce.', timing: 'Ne zaman yayınlansın?',
    send: 'Gönder', sending: 'Gönderiliyor', done: 'Bize ulaştı.', doneText: 'Okuyup e-postana döneceğiz.', again: 'Creators’a dön',
    errName: 'Adını yaz.', errEmail: 'Geçerli bir e-posta yaz.', errLink: 'En az bir hesap ya da portfolyo bağlantısı ekle.', errBio: 'Kendinden bir iki cümleyle bahset.', errAdult: 'Başvurmak için 18 yaşından büyük olman gerekiyor.', errCompany: 'Marka ya da şirket adını yaz.', errProduct: 'Ürününü ve hedefini kısaca anlat.', errSend: 'Gönderilemedi. Biraz sonra tekrar dene.',
  },
};

const en: CreatorsCopy = {
  meta: { title: 'Yoca Creators — It starts with you', description: 'Yoca Creators connects brands with creators who tell product stories in their own way: influencer marketing and UGC production.' },
  nav: { selected: 'Work', how: 'How we work', services: 'Services', academy: 'Academy', contact: 'Contact', apply: 'Apply', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
  concept: 'Concept work',
  hero: { title: 'It starts with you.', text: 'We connect brands with creators who tell product stories in their own way.', creator: 'I’m a creator', brand: 'I represent a brand', pause: 'Pause film', play: 'Play film', alt: 'A creator checks the framing on a phone fixed to a tripod. A frosted glass bottle stands in front of her.' },
  view: {
    title: 'One moment, two views.', group: 'Which side of the shoot do you want to see?', behind: 'Behind the camera', finished: 'As published',
    behindAlt: 'The creator adjusts a white card to bounce light onto the bottle. Her phone is on a tripod.', finishedAlt: 'The finished frame of the same shoot: a hand lifts the frosted bottle from the travertine.',
    creatorText: 'You do not need a follower count for UGC. Show us what you film and how you tell it.', creatorCta: 'Apply with my portfolio',
    brandText: 'Tell us about your product, your audience and the content you need. We choose the right creators together.', brandCta: 'Send a campaign brief',
  },
  selected: { title: 'Selected work', note: 'These frames were made with AI to show our approach. They do not show a real client or person.', items: [
    { name: 'Style video on the street', text: 'Vertical video. To show the clothes in motion.', alt: 'In Kadıköy a man in a cream shirt turns while a friend films him on a phone.' },
    { name: 'Production diary from the studio', text: 'Vertical series. To show how a brand works.', alt: 'A filmmaker checks focus on her camera in a studio.' } ] },
  how: { title: 'How we work', steps: [
    { name: 'Brief', text: 'We write down the product, the goal and the limits.' }, { name: 'Match', text: 'We choose creators whose style suits the brand.' }, { name: 'Shoot', text: 'The creator films it in their own voice.' }, { name: 'Approve', text: 'We settle the frame, the words and the usage rights.' }, { name: 'Measure', text: 'We see what works and film the next one accordingly.' } ] },
  services: { title: 'Services', more: 'What is included?', main: [
    { name: 'Influencer Marketing', text: 'People your audience already listens to talk about the product.', details: [{ name: 'Brand ambassadors', text: 'Months of working together instead of one post.' }, { name: 'Product seeding', text: 'We get the product to the right person and follow it until it becomes content.' }, { name: 'Affiliate marketing', text: 'What the creator earns depends on sales.' }, { name: 'Creative campaigns', text: 'Many creators tell one idea in their own way.' }] },
    { name: 'UGC Production', text: 'Videos that show the product in real use and belong in the feed.', details: [{ name: 'Paid social content', text: 'We turn creator videos into ads.' }, { name: 'Creator management', text: 'Contact, calendar, revisions and delivery in one pair of hands.' }] } ] },
  academy: { title: 'Academy is in the making.', text: 'We are building a programme on filming, editing and working with brands. Write to us if you want to join early.', cta: 'Write to us' },
  closing: { title: 'What shall we make together?', creatorText: 'Share your accounts and your work so we can get to know you.', brandText: 'Tell us the product and the goal, and we plan it together.' },
  footer: { text: 'Where brands meet people who tell it their own way.', explore: 'Explore', yoca: 'Yoca', privacy: 'Privacy' },
  form: {
    applyTitle: 'Show us who you are.', applyText: 'It takes a few minutes. We do not ask how many follow you.', briefTitle: 'What do you want to say?', briefText: 'Write what you know. We fill in the rest together.',
    name: 'Full name', email: 'Email', phone: 'Phone', city: 'City', optional: 'optional',
    kind: 'How would you like to work?', kinds: ['I make UGC', 'I post on my own account', 'Both'],
    social: 'Your social accounts', socialHint: 'Username or link. One account or a portfolio link is enough.', other: 'Another account', portfolio: 'Portfolio link', portfolioHint: 'A Drive folder, a website or one video you like.',
    fields: 'What do you make content about?', categories: ['Beauty', 'Skincare', 'Fashion', 'Fitness', 'Travel', 'Lifestyle', 'Food', 'Technology', 'Gaming', 'Automotive', 'Home', 'Entertainment', 'Pets'],
    bio: 'Short bio', bioHint: 'Who are you, what do you film, in which language?', adult: 'I am 18 or older.',
    company: 'Brand or company', site: 'Website or social account', need: 'What do you need?', needs: ['UGC videos', 'Influencer collaboration', 'Not sure yet'], product: 'Product and goal', productHint: 'What do you sell, and what should this campaign do?', audience: 'Audience', content: 'Content you need', contentHint: 'For example: 6 vertical videos in Turkish and English.', timing: 'When should it go live?',
    send: 'Send', sending: 'Sending', done: 'We have it.', doneText: 'We will read it and answer by email.', again: 'Back to Creators',
    errName: 'Write your name.', errEmail: 'Write a valid email address.', errLink: 'Add at least one account or a portfolio link.', errBio: 'Tell us about yourself in a sentence or two.', errAdult: 'You need to be 18 or older to apply.', errCompany: 'Write the name of the brand or company.', errProduct: 'Tell us briefly about the product and the goal.', errSend: 'It could not be sent. Please try again in a moment.',
  },
};

const az: CreatorsCopy = {
  meta: { title: 'Yoca Creators — Məzmun səninlə başlayır', description: 'Yoca Creators brendləri məhsullarını öz tərzində danışan kreatorlarla görüşdürür: influencer marketinqi və UGC istehsalı.' },
  nav: { selected: 'İşlər', how: 'Necə işləyirik?', services: 'Xidmətlər', academy: 'Academy', contact: 'Əlaqə', apply: 'Müraciət et', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', language: 'Dil seç' },
  concept: 'Konsept iş',
  hero: { title: 'Məzmun səninlə başlayır.', text: 'Brendləri məhsullarını öz tərzində danışan kreatorlarla görüşdürürük.', creator: 'Mən kreatoram', brand: 'Brendi təmsil edirəm', pause: 'Filmi dayandır', play: 'Filmi oynat', alt: 'Kreator ştativdəki telefonun kadrını yoxlayır. Qarşısında tutqun şüşə qab dayanır.' },
  view: {
    title: 'Eyni an, iki baxış.', group: 'Çəkilişin hansı tərəfini görmək istəyirsən?', behind: 'Kamera arxası', finished: 'Yayımdakı halı',
    behindAlt: 'Kreator işığı şüşəyə yönəltmək üçün ağ kartı düzəldir. Telefonu ştativdədir.', finishedAlt: 'Eyni çəkilişin hazır kadrı: əl tutqun şüşəni travertin üzərindən qaldırır.',
    creatorText: 'UGC üçün izləyici şərti yoxdur. Nə çəkdiyini və necə danışdığını göstər.', creatorCta: 'Portfoliomla müraciət et',
    brandText: 'Məhsulunu, auditoriyanı və lazım olan məzmunu danış. Uyğun kreatorları birlikdə seçək.', brandCta: 'Kampaniya brifi göndər',
  },
  selected: { title: 'Seçilmiş işlər', note: 'Bu kadrlar yanaşmamızı göstərmək üçün süni intellektlə hazırlanıb. Real müştəri və ya şəxs göstərmir.', items: [
    { name: 'Küçədə stil videosu', text: 'Şaquli video. Geyimi hərəkətdə göstərmək üçün.', alt: 'Kadıköydə krem köynəkli kişi dönərkən dostu onu telefonla çəkir.' },
    { name: 'Studiyadan istehsal gündəliyi', text: 'Şaquli video seriyası. Brendin necə işlədiyini göstərmək üçün.', alt: 'Rejissor studiyada kameranın fokusunu yoxlayır.' } ] },
  how: { title: 'Necə işləyirik?', steps: [
    { name: 'Brif', text: 'Məhsulu, məqsədi və sərhədləri yazırıq.' }, { name: 'Uyğunlaşdırma', text: 'Tərzi brendə uyğun kreatorları seçirik.' }, { name: 'Çəkiliş', text: 'Kreator öz dilində çəkir.' }, { name: 'Təsdiq', text: 'Kadrı, mətni və istifadə hüququnu dəqiqləşdiririk.' }, { name: 'Ölçmə', text: 'Nəyin işlədiyini görür, növbətini ona görə çəkirik.' } ] },
  services: { title: 'Xidmətlər', more: 'Nələr daxildir?', main: [
    { name: 'Influencer Marketing', text: 'Məhsulu auditoriyanın onsuz da dinlədiyi insanlar danışır.', details: [{ name: 'Brend elçiləri', text: 'Tək paylaşım əvəzinə aylarla əməkdaşlıq.' }, { name: 'Məhsul göndərişi', text: 'Məhsulu düzgün insana çatdırır, məzmuna çevrilməsini izləyirik.' }, { name: 'Satış tərəfdaşlığı', text: 'Kreatorun qazancı satışa bağlanır.' }, { name: 'Kreativ kampaniyalar', text: 'Çoxlu kreator bir ideyanı öz dilində danışır.' }] },
    { name: 'UGC Production', text: 'Məhsulu real istifadədə göstərən, lentə yaraşan videolar.', details: [{ name: 'Reklam məzmunu', text: 'Kreator videolarını reklama uyğunlaşdırırıq.' }, { name: 'Kreator idarəçiliyi', text: 'Əlaqə, təqvim, düzəliş və təhvil bir əldən aparılır.' }] } ] },
  academy: { title: 'Academy hazırlanır.', text: 'Çəkiliş, montaj və brendlərlə işləmək haqqında proqram qururuq. Erkən qoşulmaq istəyirsənsə, bizə yaz.', cta: 'Bizə yaz' },
  closing: { title: 'Birlikdə nə yaradaq?', creatorText: 'Hesablarını və işlərini paylaş, səni tanıyaq.', brandText: 'Məhsulunu və məqsədini danış, planı birlikdə quraq.' },
  footer: { text: 'Brendlər və öz səsi ilə danışanlar burada görüşür.', explore: 'Kəşf et', yoca: 'Yoca', privacy: 'Məxfilik' },
  form: {
    applyTitle: 'Bizə özünü göstər.', applyText: 'Bir neçə dəqiqə çəkir. İzləyici sayını soruşmuruq.', briefTitle: 'Nəyi danışmaq istəyirsən?', briefText: 'Bildiyin qədər yaz. Qalanını birlikdə tamamlayarıq.',
    name: 'Ad və soyad', email: 'E-poçt', phone: 'Telefon', city: 'Şəhər', optional: 'istəyə bağlı',
    kind: 'Necə işləmək istəyirsən?', kinds: ['UGC hazırlayıram', 'Öz hesabımda paylaşıram', 'Hər ikisi'],
    social: 'Sosial media hesabların', socialHint: 'İstifadəçi adı və ya link. Bir hesab və ya portfolio linki kifayətdir.', other: 'Digər hesab', portfolio: 'Portfolio linki', portfolioHint: 'Drive qovluğu, sayt və ya bəyəndiyin bir videon.',
    fields: 'Hansı mövzularda məzmun hazırlayırsan?', categories: ['Gözəllik', 'Dəriyə qulluq', 'Moda', 'Fitnes', 'Səyahət', 'Həyat tərzi', 'Yemək', 'Texnologiya', 'Oyun', 'Avtomobil', 'Ev', 'Əyləncə', 'Ev heyvanı'],
    bio: 'Qısa bioqrafiya', bioHint: 'Kimsən, nə çəkirsən, hansı dildə danışırsan?', adult: '18 yaşım tamam olub.',
    company: 'Brend və ya şirkət', site: 'Sayt və ya sosial hesab', need: 'Nəyə ehtiyacın var?', needs: ['UGC videoları', 'Influencer əməkdaşlığı', 'Hələ əmin deyiləm'], product: 'Məhsul və məqsəd', productHint: 'Nə satırsan, bu kampaniyadan nə gözləyirsən?', audience: 'Hədəf auditoriya', content: 'Lazım olan məzmun', contentHint: 'Məsələn: 6 şaquli video, türkcə və ingiliscə.', timing: 'Nə vaxt yayımlansın?',
    send: 'Göndər', sending: 'Göndərilir', done: 'Bizə çatdı.', doneText: 'Oxuyub e-poçtuna cavab yazacağıq.', again: 'Creators’a qayıt',
    errName: 'Adını yaz.', errEmail: 'Düzgün e-poçt yaz.', errLink: 'Ən azı bir hesab və ya portfolio linki əlavə et.', errBio: 'Özün haqqında bir-iki cümlə yaz.', errAdult: 'Müraciət üçün 18 yaşın tamam olmalıdır.', errCompany: 'Brend və ya şirkət adını yaz.', errProduct: 'Məhsulu və məqsədi qısaca danış.', errSend: 'Göndərilmədi. Bir az sonra yenidən cəhd et.',
  },
};

const ar: CreatorsCopy = {
  meta: { title: 'Yoca Creators — المحتوى يبدأ بك', description: 'تجمع Yoca Creators العلامات بصنّاع محتوى يروون قصص المنتجات بأسلوبهم: تسويق المؤثرين وإنتاج UGC.' },
  nav: { selected: 'الأعمال', how: 'كيف نعمل؟', services: 'الخدمات', academy: 'Academy', contact: 'تواصل', apply: 'قدّم الآن', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اختر اللغة' },
  concept: 'عمل تصوّري',
  hero: { title: 'المحتوى يبدأ بك.', text: 'نجمع العلامات بصنّاع محتوى يروون قصص المنتجات بأسلوبهم الخاص.', creator: 'أنا صانع محتوى', brand: 'أمثّل علامة تجارية', pause: 'إيقاف الفيلم', play: 'تشغيل الفيلم', alt: 'صانعة محتوى تتحقق من إطار هاتفها المثبّت على حامل، وأمامها زجاجة مصنفرة.' },
  view: {
    title: 'لحظة واحدة، نظرتان.', group: 'أي جانب من التصوير تريد أن ترى؟', behind: 'خلف الكاميرا', finished: 'كما نُشر',
    behindAlt: 'تضبط صانعة المحتوى بطاقة بيضاء لتعكس الضوء على الزجاجة، وهاتفها على الحامل.', finishedAlt: 'الإطار النهائي للتصوير نفسه: يد ترفع الزجاجة المصنفرة عن حجر الترافرتين.',
    creatorText: 'لا يُشترط عدد متابعين لمحتوى UGC. أرنا ماذا تصوّر وكيف ترويه.', creatorCta: 'قدّم بأعمالي',
    brandText: 'حدّثنا عن منتجك وجمهورك والمحتوى الذي تحتاجه، ولنختر الصنّاع المناسبين معًا.', brandCta: 'أرسل موجز الحملة',
  },
  selected: { title: 'أعمال مختارة', note: 'أُعدّت هذه الصور بالذكاء الاصطناعي لتوضيح أسلوبنا، ولا تُظهر عميلًا أو شخصًا حقيقيًا.', items: [
    { name: 'فيديو أزياء في الشارع', text: 'فيديو عمودي يُظهر الملابس أثناء الحركة.', alt: 'رجل بقميص كريمي يستدير في كاديكوي بينما يصوّره صديقه بالهاتف.' },
    { name: 'يوميات الإنتاج من الاستوديو', text: 'سلسلة عمودية تروي كيف تعمل العلامة.', alt: 'مخرجة تتحقق من تركيز الكاميرا داخل استوديو.' } ] },
  how: { title: 'كيف نعمل؟', steps: [
    { name: 'الموجز', text: 'نكتب المنتج والهدف والحدود.' }, { name: 'المطابقة', text: 'نختار صنّاعًا يناسب أسلوبهم العلامة.' }, { name: 'التصوير', text: 'يصوّر الصانع بلغته الخاصة.' }, { name: 'الموافقة', text: 'نحسم الصورة والنص وحقوق الاستخدام.' }, { name: 'القياس', text: 'نرى ما ينجح ونصوّر التالي وفقًا له.' } ] },
  services: { title: 'الخدمات', more: 'ماذا يشمل؟', main: [
    { name: 'Influencer Marketing', text: 'يتحدث عن المنتج أشخاص يستمع إليهم جمهورك أصلًا.', details: [{ name: 'سفراء العلامة', text: 'تعاون يمتد أشهرًا بدل منشور واحد.' }, { name: 'إرسال المنتجات', text: 'نوصل المنتج إلى الشخص المناسب ونتابع تحوّله إلى محتوى.' }, { name: 'التسويق بالعمولة', text: 'يرتبط ربح الصانع بالمبيعات.' }, { name: 'حملات إبداعية', text: 'يروي كثيرون فكرة واحدة كلٌّ بأسلوبه.' }] },
    { name: 'UGC Production', text: 'فيديوهات تُظهر المنتج في استخدامه الحقيقي.', details: [{ name: 'محتوى الإعلانات', text: 'نحوّل فيديوهات الصنّاع إلى إعلانات.' }, { name: 'إدارة صنّاع المحتوى', text: 'التواصل والجدول والتعديلات والتسليم في يد واحدة.' }] } ] },
  academy: { title: 'نُعدّ Academy.', text: 'نبني برنامجًا عن التصوير والمونتاج والعمل مع العلامات. إن أردت الانضمام مبكرًا فراسلنا.', cta: 'راسلنا' },
  closing: { title: 'ماذا نصنع معًا؟', creatorText: 'شاركنا حساباتك وأعمالك لنتعرّف إليك.', brandText: 'حدّثنا عن المنتج والهدف ولنضع الخطة معًا.' },
  footer: { text: 'هنا تلتقي العلامات بمن يروي بأسلوبه.', explore: 'استكشف', yoca: 'Yoca', privacy: 'الخصوصية' },
  form: {
    applyTitle: 'عرّفنا بنفسك.', applyText: 'يستغرق دقائق قليلة، ولا نسأل عن عدد متابعيك.', briefTitle: 'ماذا تريد أن تروي؟', briefText: 'اكتب ما تعرفه ونكمل الباقي معًا.',
    name: 'الاسم الكامل', email: 'البريد الإلكتروني', phone: 'الهاتف', city: 'المدينة', optional: 'اختياري',
    kind: 'كيف تودّ العمل؟', kinds: ['أنتج محتوى UGC', 'أنشر في حسابي', 'كلاهما'],
    social: 'حساباتك على وسائل التواصل', socialHint: 'اسم المستخدم أو الرابط. يكفي حساب واحد أو رابط لأعمالك.', other: 'حساب آخر', portfolio: 'رابط الأعمال', portfolioHint: 'مجلد Drive أو موقع أو فيديو تحبه.',
    fields: 'عن ماذا تصنع المحتوى؟', categories: ['الجمال', 'العناية بالبشرة', 'الأزياء', 'اللياقة', 'السفر', 'نمط الحياة', 'الطعام', 'التقنية', 'الألعاب', 'السيارات', 'المنزل', 'الترفيه', 'الحيوانات الأليفة'],
    bio: 'نبذة قصيرة', bioHint: 'من أنت، وماذا تصوّر، وبأي لغة؟', adult: 'عمري 18 عامًا أو أكثر.',
    company: 'العلامة أو الشركة', site: 'الموقع أو الحساب', need: 'ماذا تحتاج؟', needs: ['فيديوهات UGC', 'تعاون مع مؤثرين', 'لست متأكدًا بعد'], product: 'المنتج والهدف', productHint: 'ماذا تبيع، وماذا تنتظر من هذه الحملة؟', audience: 'الجمهور المستهدف', content: 'المحتوى المطلوب', contentHint: 'مثال: 6 فيديوهات عمودية بالتركية والإنجليزية.', timing: 'متى يُنشر؟',
    send: 'إرسال', sending: 'جارٍ الإرسال', done: 'وصلنا طلبك.', doneText: 'سنقرأه ونردّ على بريدك.', again: 'العودة إلى Creators',
    errName: 'اكتب اسمك.', errEmail: 'اكتب بريدًا صحيحًا.', errLink: 'أضف حسابًا واحدًا على الأقل أو رابط أعمالك.', errBio: 'حدّثنا عن نفسك في جملة أو جملتين.', errAdult: 'يجب أن يكون عمرك 18 عامًا أو أكثر.', errCompany: 'اكتب اسم العلامة أو الشركة.', errProduct: 'حدّثنا بإيجاز عن المنتج والهدف.', errSend: 'تعذّر الإرسال. حاول بعد قليل.',
  },
};

export const CREATORS_COPY: Record<Locale, CreatorsCopy> = { en, tr, az, ar };
