import type { Locale } from '@/types';
import type { Service } from '@/lib/creators/request';

/** Yoca Creators — words of the public site (V4). Lists keep the same order in every language; form lists follow lib/creators/request.ts. Film texts live in the media document (site.ts). */
interface Named { name: string; text: string }
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { selected: string; how: string; services: string; academy: string; view: string; contact: string; apply: string; back: string; menu: string; close: string; language: string };
  concept: string;
  /** lines: the title on wide screens. */
  hero: { title: string; lines: string[]; text: string; creator: string; brand: string };
  film: { play: string; pause: string; full: string; leave: string; mute: string; unmute: string; captions: string; failed: string; retry: string; noSound: string; noCaptions: string };
  view: { title: string; text: string; group: string; behind: string; ready: string };
  selected: { title: string; note: string };
  how: { title: string; steps: Named[] };
  services: { title: string; more: string; both: string; main: Array<Named & { key: Service; cta: string; details: Named[] }> };
  academy: { title: string; text: string; all: string; back: string; minutes: string; apply: string; applyText: string };
  closing: { title: string; creatorText: string; brandText: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
  form: Record<'applyTitle' | 'applyText' | 'briefTitle' | 'briefText' | 'name' | 'email' | 'phone' | 'city' | 'optional' | 'many' | 'kind' | 'kindHint' | 'social' | 'socialHint' | 'other' | 'portfolio' | 'portfolioHint' | 'fields' | 'languages' | 'bio' | 'bioHint' | 'adult' | 'company' | 'contact' | 'need' | 'needHint' | 'summary' | 'summaryHint' | 'more' | 'market' | 'marketHint' | 'platforms' | 'amount' | 'amountHint' | 'budget' | 'usage' | 'date' | 'site' | 'send' | 'sending' | 'done' | 'doneText' | 'already' | 'again' | 'errName' | 'errEmail' | 'errLink' | 'errBio' | 'errAdult' | 'errCompany' | 'errSummary' | 'errChoice' | 'errSend' | 'errMany' | 'errSpam' | 'errPreview', string>
    & Record<'kinds' | 'categories' | 'needs' | 'platformNames' | 'budgets' | 'usages', string[]>;
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators — İçerik seninle başlar', description: 'Yoca Creators, markaları ürünlerini kendi tarzıyla anlatan içerik üreticileriyle buluşturur: influencer pazarlaması ve UGC üretimi.' },
  nav: { selected: 'Üretimler', how: 'Nasıl çalışıyoruz?', services: 'Hizmetler', academy: 'Akademi', view: 'Kamera arkası', contact: 'İletişim', apply: 'Başvur', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', language: 'Dil seç' },
  concept: 'Konsept film · Yapay zekâ',
  hero: { title: 'İçerik seninle başlar.', lines: ['İçerik seninle', 'başlar.'], text: 'İçerik üreticileriyle markaları UGC ve influencer kampanyalarında buluşturuyoruz.', creator: 'İçerik üreticisiyim', brand: 'Markayım' },
  film: { play: 'Oynat', pause: 'Duraklat', full: 'Tam ekran izle', leave: 'Tam ekrandan çık', mute: 'Sesi kapat', unmute: 'Sesi aç', captions: 'Altyazı', failed: 'Film yüklenemedi.', retry: 'Yeniden dene', noSound: 'Bu görüntüde ses yok', noCaptions: 'Bu görüntüde altyazı yok' },
  view: {
    title: 'Aynı an, iki bakış.', text: 'Bir pencere, bir telefon ve ışığı tanıyan biri. İyi içerik küçük bir ev köşesinden çıkıyor.', group: 'Kamera açısı', behind: 'Kamera arkası', ready: 'Yayına hazır',
  },
  selected: { title: 'Her üretici başka anlatır', note: 'Buradaki konsept filmleri yaklaşımımızı göstermek için yapay zekâyla hazırladık. Kişiler gerçek değil, videolar bir müşteri işi değil.' },
  how: { title: 'Nasıl çalışıyoruz?', steps: [
    { name: 'Brief', text: 'Hedefi, kitleyi ve ana mesajı birlikte belirleriz.' }, { name: 'Eşleştirme', text: 'Markanın tarzına ve hedef kitlesine uygun üreticiyi seçeriz.' }, { name: 'Çekim', text: 'Üretici, ürünü kendi anlatımıyla videoya taşır.' }, { name: 'Onay', text: 'İçeriği, revizyonları ve kullanım haklarını markayla netleştiririz.' }, { name: 'Ölçüm', text: 'Performansı analiz eder, sonraki içerikleri bu verilere göre planlarız.' } ] },
  services: { title: 'Hangi içeriğe ihtiyacın var?', more: 'Neler dahil?', both: 'İkisini birlikte istiyorum', main: [
    { key: 'ugc', name: 'UGC üretimi', text: 'Üretici ürünü çeker, videoyu sen kendi kanallarında kullanırsın.', cta: 'UGC talebi oluştur', details: [{ name: 'Kullanım', text: 'Sosyal medya hesabın, reklamların ve ürün sayfaların.' }, { name: 'Reklam içerikleri', text: 'Üretici videolarını reklam formatına uyarlarız.' }, { name: 'Üretici yönetimi', text: 'İletişim, takvim, revizyon ve teslim tek elden yürür.' }] },
    { key: 'influencer', name: 'Influencer iş birliği', text: 'Üretici ürünü kendi hesabında, kendi takipçisine anlatır.', cta: 'Influencer talebi oluştur', details: [{ name: 'Marka elçileri', text: 'Tek paylaşım yerine aylarca süren iş birliği.' }, { name: 'Ürün gönderimi', text: 'Ürünü doğru kişiye ulaştırır, içeriğe dönüşmesini takip ederiz.' }, { name: 'Satış ortaklığı', text: 'Üreticinin kazancı satışa bağlanır.' }] },
  ] },
  academy: { title: 'Çekmeden önce oku.', text: 'Üreticiler için kısa rehberler. Her birinde bir örnek ve kontrol listesi var.', all: 'Akademi', back: 'Tüm rehberler', minutes: 'dk okuma', apply: 'Okuduysan sıra sende', applyText: 'Portfolyonu gönder, seni tanıyalım.' },
  closing: { title: 'Birlikte ne üretelim?', creatorText: 'Hesaplarını ve işlerini paylaş, seni tanıyalım.', brandText: 'Ürününü ve hedefini anlat, planı birlikte kuralım.' },
  footer: { text: 'Markalar ve kendi sesiyle anlatanlar burada buluşur.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
  form: {
    applyTitle: 'Bize kendini göster.', applyText: 'Birkaç dakika sürer. Takipçi sayını sormuyoruz.', briefTitle: 'Neyi anlatmak istiyorsun?', briefText: 'Kısa bir özet yeterli. Eksikleri birlikte tamamlarız.', name: 'Ad soyad',
    email: 'E-posta', phone: 'Telefon', city: 'Şehir', optional: 'isteğe bağlı', many: 'Birden fazla seçebilirsin.', kind: 'Nasıl çalışmak istersin?', kinds: ['UGC üretirim', 'Kendi hesabımda paylaşırım'],
    kindHint: 'UGC’de videoyu marka kullanır, takipçi sayın önemli değildir. Influencer iş birliğinde kendi hesabında paylaşırsın. İkisini birden seçebilirsin.', social: 'Sosyal medya hesapların',
    socialHint: 'Kullanıcı adı ya da bağlantı. Tek bir hesap ya da portfolyo bağlantısı yeterli.', other: 'Diğer hesap', portfolio: 'Portfolyo bağlantısı', portfolioHint: 'Drive klasörü, web sitesi ya da beğendiğin bir videon.',
    fields: 'Hangi konularda üretiyorsun?', categories: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'],
    languages: 'Hangi dillerde çekiyorsun?', bio: 'Kısa biyografi', bioHint: 'Kimsin, ne çekiyorsun?', adult: '18 yaşından büyüğüm.', company: 'Marka', contact: 'Yetkili kişi', need: 'Hangi hizmeti istiyorsun?',
    needs: ['UGC üretimi', 'Influencer iş birliği'], needHint: 'UGC’de videoyu sen kullanırsın. Influencer iş birliğinde üretici kendi hesabında paylaşır. İkisini birden seçebilirsin.', summary: 'Projeyi kısaca anlat',
    summaryHint: 'Ürün ne, bu kampanyadan ne bekliyorsun?', more: 'Biraz daha ayrıntı ekle', market: 'Hedef pazar', marketHint: 'Ülke, şehir ya da kitle.', platforms: 'Platform',
    platformNames: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Diğer'], amount: 'Adet', amountHint: 'Örneğin: 6 dikey video.', budget: 'Bütçe aralığı',
    budgets: ['Henüz belli değil', '1.000 € altı', '1.000–3.000 €', '3.000–10.000 €', '10.000 € üstü'], usage: 'Nerede kullanacaksın?', usages: ['Sosyal medya hesabımız', 'Reklam', 'Web sitesi', 'Mağaza ve ekran'],
    date: 'Ne zaman yayınlansın?', site: 'Web sitesi ya da sosyal hesap', send: 'Gönder', sending: 'Gönderiliyor', done: 'Bize ulaştı.', doneText: 'Kaydın alındı. Okuyup e-postana döneceğiz.', already: 'Aynı kayıt zaten bizde.',
    again: 'Creators’a dön', errName: 'Adını yaz.', errEmail: 'Geçerli bir e-posta yaz.', errLink: 'En az bir hesap ya da portfolyo bağlantısı ekle.', errBio: 'Kendinden bir iki cümleyle bahset.',
    errAdult: 'Başvurmak için 18 yaşından büyük olman gerekiyor.', errCompany: 'Marka adını yaz.', errSummary: 'Projeni bir iki cümleyle anlat.', errChoice: 'En az birini seç.',
    errSend: 'Kaydedilemedi, yazdıkların duruyor. Biraz sonra tekrar dene.', errMany: 'Kısa sürede çok fazla gönderim oldu. Yazdıkların duruyor, bir saat sonra tekrar dene.',
    errSpam: 'Gönderim otomatik görünüyor. Birkaç saniye bekleyip tekrar dene.', errPreview: 'Bu bir önizleme. Buradan gönderilen kayıtlar alınmıyor.',
  },
};

const en: CreatorsCopy = {
  meta: { title: 'Yoca Creators — It starts with you', description: 'Yoca Creators connects brands with creators who tell product stories in their own way: influencer marketing and UGC production.' },
  nav: { selected: 'Work', how: 'How we work', services: 'Services', academy: 'Academy', view: 'Behind the camera', contact: 'Contact', apply: 'Apply', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
  concept: 'Concept film · Made with AI',
  hero: { title: 'It starts with you.', lines: ['It starts', 'with you.'], text: 'We bring creators and brands together in UGC and influencer campaigns.', creator: 'I’m a creator', brand: 'I represent a brand' },
  film: { play: 'Play', pause: 'Pause', full: 'Watch full screen', leave: 'Leave full screen', mute: 'Mute', unmute: 'Turn sound on', captions: 'Captions', failed: 'The film could not be loaded.', retry: 'Try again', noSound: 'This picture has no sound', noCaptions: 'This picture has no captions' },
  view: {
    title: 'One moment, two views.', text: 'A window, a phone and someone who knows the light. Good content comes out of a small corner at home.', group: 'Camera angle', behind: 'Behind the camera', ready: 'Ready to publish',
  },
  selected: { title: 'Every creator tells it differently', note: 'We made the concept films here with AI to show our approach. The people are not real and the videos are not client work.' },
  how: { title: 'How we work', steps: [
    { name: 'Brief', text: 'Together we set the goal, the audience and the key message.' }, { name: 'Match', text: 'We choose the creator who fits the brand’s style and audience.' }, { name: 'Shoot', text: 'The creator turns the product into a video in their own words.' }, { name: 'Approve', text: 'We settle the content, the revisions and the usage rights with the brand.' }, { name: 'Measure', text: 'We analyse the results and plan the next videos around them.' } ] },
  services: { title: 'What kind of content do you need?', more: 'What is included?', both: 'I want both together', main: [
    { key: 'ugc', name: 'UGC production', text: 'A creator films the product and you use the video on your own channels.', cta: 'Request UGC', details: [{ name: 'Where you use it', text: 'Your social accounts, your ads and your product pages.' }, { name: 'Paid social content', text: 'We turn creator videos into ads.' }, { name: 'Creator management', text: 'Contact, calendar, revisions and delivery in one pair of hands.' }] },
    { key: 'influencer', name: 'Influencer collaboration', text: 'A creator tells their own followers about the product, on their own account.', cta: 'Request a collaboration', details: [{ name: 'Brand ambassadors', text: 'Months of working together instead of one post.' }, { name: 'Product seeding', text: 'We get the product to the right person and follow it until it becomes content.' }, { name: 'Affiliate marketing', text: 'What the creator earns depends on sales.' }] },
  ] },
  academy: { title: 'Read before you film.', text: 'Short guides for creators. Each one has an example and a checklist.', all: 'Academy', back: 'All guides', minutes: 'min read', apply: 'Now it is your turn', applyText: 'Send us your portfolio so we can get to know you.' },
  closing: { title: 'What shall we make together?', creatorText: 'Share your accounts and your work so we can get to know you.', brandText: 'Tell us the product and the goal, and we plan it together.' },
  footer: { text: 'Where brands meet people who tell it their own way.', explore: 'Explore', yoca: 'Yoca', privacy: 'Privacy' },
  form: {
    applyTitle: 'Show us who you are.', applyText: 'It takes a few minutes. We do not ask how many follow you.', briefTitle: 'What do you want to say?', briefText: 'A short summary is enough. We fill in the rest together.',
    name: 'Full name', email: 'Email', phone: 'Phone', city: 'City', optional: 'optional', many: 'You can choose more than one.', kind: 'How would you like to work?', kinds: ['I make UGC', 'I post on my own account'],
    kindHint: 'With UGC the brand uses the video and your follower count does not matter. In an influencer collaboration you post on your own account. You can choose both.', social: 'Your social accounts',
    socialHint: 'Username or link. One account or a portfolio link is enough.', other: 'Another account', portfolio: 'Portfolio link', portfolioHint: 'A Drive folder, a website or one video you like.',
    fields: 'What do you make content about?', categories: ['Beauty', 'Skincare', 'Fashion', 'Fitness', 'Travel', 'Lifestyle', 'Food', 'Technology', 'Gaming', 'Automotive', 'Home', 'Entertainment', 'Pets'],
    languages: 'Which languages do you film in?', bio: 'Short bio', bioHint: 'Who are you and what do you film?', adult: 'I am 18 or older.', company: 'Brand', contact: 'Contact person', need: 'Which service do you want?',
    needs: ['UGC production', 'Influencer collaboration'], needHint: 'With UGC you use the video yourself. In an influencer collaboration the creator posts it on their own account. You can choose both.',
    summary: 'Tell us about the project', summaryHint: 'What is the product, and what should this campaign do?', more: 'Add a little more detail', market: 'Target market', marketHint: 'A country, a city or an audience.',
    platforms: 'Platform', platformNames: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Other'], amount: 'Quantity', amountHint: 'For example: 6 vertical videos.', budget: 'Budget range',
    budgets: ['Not decided yet', 'Under €1,000', '€1,000–3,000', '€3,000–10,000', 'Over €10,000'], usage: 'Where will you use it?', usages: ['Our social accounts', 'Ads', 'Website', 'Shops and screens'],
    date: 'When should it go live?', site: 'Website or social account', send: 'Send', sending: 'Sending', done: 'We have it.', doneText: 'Your entry is saved. We will read it and answer by email.',
    already: 'We already have this entry.', again: 'Back to Creators', errName: 'Write your name.', errEmail: 'Write a valid email address.', errLink: 'Add at least one account or a portfolio link.',
    errBio: 'Tell us about yourself in a sentence or two.', errAdult: 'You need to be 18 or older to apply.', errCompany: 'Write the name of the brand.', errSummary: 'Describe the project in a sentence or two.',
    errChoice: 'Choose at least one.', errSend: 'It could not be saved. What you wrote is still here, please try again in a moment.',
    errMany: 'Too many entries in a short time. What you wrote is still here, please try again in an hour.', errSpam: 'This looks automated. Please wait a few seconds and try again.',
    errPreview: 'This is a preview. Entries sent from here are not accepted.',
  },
};

const az: CreatorsCopy = {
  meta: { title: 'Yoca Creators — Məzmun səninlə başlayır', description: 'Yoca Creators brendləri məhsullarını öz tərzində danışan kreatorlarla görüşdürür: influencer marketinqi və UGC istehsalı.' },
  nav: { selected: 'İşlər', how: 'Necə işləyirik?', services: 'Xidmətlər', academy: 'Akademiya', view: 'Kamera arxası', contact: 'Əlaqə', apply: 'Müraciət et', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', language: 'Dil seç' },
  concept: 'Konsept film · Süni intellekt',
  hero: { title: 'Məzmun səninlə başlayır.', lines: ['Məzmun səninlə', 'başlayır.'], text: 'Kreatorları və brendləri UGC və influencer kampaniyalarında görüşdürürük.', creator: 'Mən kreatoram', brand: 'Brendi təmsil edirəm' },
  film: { play: 'Oynat', pause: 'Dayandır', full: 'Tam ekranda izlə', leave: 'Tam ekrandan çıx', mute: 'Səsi bağla', unmute: 'Səsi aç', captions: 'Altyazı', failed: 'Film yüklənmədi.', retry: 'Yenidən cəhd et', noSound: 'Bu görüntüdə səs yoxdur', noCaptions: 'Bu görüntüdə altyazı yoxdur' },
  view: {
    title: 'Eyni an, iki baxış.', text: 'Bir pəncərə, bir telefon və işığı tanıyan biri. Yaxşı məzmun evin kiçik bir küncündən çıxır.', group: 'Kamera bucağı', behind: 'Kamera arxası', ready: 'Yayıma hazır',
  },
  selected: { title: 'Hər kreator başqa cür danışır', note: 'Buradakı konsept filmləri yanaşmamızı göstərmək üçün süni intellektlə hazırladıq. İnsanlar real deyil, videolar müştəri işi deyil.' },
  how: { title: 'Necə işləyirik?', steps: [
    { name: 'Brif', text: 'Məqsədi, auditoriyanı və əsas mesajı birlikdə müəyyən edirik.' }, { name: 'Uyğunlaşdırma', text: 'Brendin tərzinə və hədəf auditoriyasına uyğun kreatoru seçirik.' }, { name: 'Çəkiliş', text: 'Kreator məhsulu öz dilində videoya çevirir.' }, { name: 'Təsdiq', text: 'Məzmunu, düzəlişləri və istifadə hüquqlarını brendlə dəqiqləşdiririk.' }, { name: 'Ölçmə', text: 'Nəticələri təhlil edir, növbəti məzmunu bu məlumatlara görə planlayırıq.' } ] },
  services: { title: 'Hansı məzmuna ehtiyacın var?', more: 'Nələr daxildir?', both: 'İkisini birlikdə istəyirəm', main: [
    { key: 'ugc', name: 'UGC istehsalı', text: 'Kreator məhsulu çəkir, videonu sən öz kanallarında istifadə edirsən.', cta: 'UGC sorğusu göndər', details: [{ name: 'İstifadə', text: 'Sosial media hesabın, reklamların və məhsul səhifələrin.' }, { name: 'Reklam məzmunu', text: 'Kreator videolarını reklama uyğunlaşdırırıq.' }, { name: 'Kreator idarəçiliyi', text: 'Əlaqə, təqvim, düzəliş və təhvil bir əldən aparılır.' }] },
    { key: 'influencer', name: 'Influencer əməkdaşlığı', text: 'Kreator məhsulu öz hesabında, öz izləyicisinə danışır.', cta: 'Əməkdaşlıq sorğusu göndər', details: [{ name: 'Brend elçiləri', text: 'Tək paylaşım əvəzinə aylarla əməkdaşlıq.' }, { name: 'Məhsul göndərişi', text: 'Məhsulu düzgün insana çatdırır, məzmuna çevrilməsini izləyirik.' }, { name: 'Satış tərəfdaşlığı', text: 'Kreatorun qazancı satışa bağlanır.' }] },
  ] },
  academy: { title: 'Çəkməzdən əvvəl oxu.', text: 'Kreatorlar üçün qısa bələdçilər. Hər birində nümunə və yoxlama siyahısı var.', all: 'Akademiya', back: 'Bütün bələdçilər', minutes: 'dəq oxu', apply: 'İndi növbə səndədir', applyText: 'Portfolionu göndər, səni tanıyaq.' },
  closing: { title: 'Birlikdə nə yaradaq?', creatorText: 'Hesablarını və işlərini paylaş, səni tanıyaq.', brandText: 'Məhsulunu və məqsədini danış, planı birlikdə quraq.' },
  footer: { text: 'Brendlər və öz səsi ilə danışanlar burada görüşür.', explore: 'Kəşf et', yoca: 'Yoca', privacy: 'Məxfilik' },
  form: {
    applyTitle: 'Bizə özünü göstər.', applyText: 'Bir neçə dəqiqə çəkir. İzləyici sayını soruşmuruq.', briefTitle: 'Nəyi danışmaq istəyirsən?', briefText: 'Qısa məlumat kifayətdir. Qalanını birlikdə tamamlayarıq.',
    name: 'Ad və soyad', email: 'E-poçt', phone: 'Telefon', city: 'Şəhər', optional: 'istəyə bağlı', many: 'Bir neçəsini seçə bilərsən.', kind: 'Necə işləmək istəyirsən?', kinds: ['UGC hazırlayıram', 'Öz hesabımda paylaşıram'],
    kindHint: 'UGC-də videonu brend istifadə edir, izləyici sayın önəmli deyil. Influencer əməkdaşlığında öz hesabında paylaşırsan. Hər ikisini seçə bilərsən.', social: 'Sosial media hesabların',
    socialHint: 'İstifadəçi adı və ya link. Bir hesab və ya portfolio linki kifayətdir.', other: 'Digər hesab', portfolio: 'Portfolio linki', portfolioHint: 'Drive qovluğu, sayt və ya bəyəndiyin bir videon.',
    fields: 'Hansı mövzularda məzmun hazırlayırsan?', categories: ['Gözəllik', 'Dəriyə qulluq', 'Moda', 'Fitnes', 'Səyahət', 'Həyat tərzi', 'Yemək', 'Texnologiya', 'Oyun', 'Avtomobil', 'Ev', 'Əyləncə', 'Ev heyvanı'],
    languages: 'Hansı dillərdə çəkirsən?', bio: 'Qısa bioqrafiya', bioHint: 'Kimsən, nə çəkirsən?', adult: '18 yaşım tamam olub.', company: 'Brend', contact: 'Əlaqədar şəxs', need: 'Hansı xidməti istəyirsən?',
    needs: ['UGC istehsalı', 'Influencer əməkdaşlığı'], needHint: 'UGC-də videonu sən istifadə edirsən. Influencer əməkdaşlığında kreator onu öz hesabında paylaşır. Hər ikisini seçə bilərsən.', summary: 'Layihəni qısaca danış',
    summaryHint: 'Məhsul nədir, bu kampaniyadan nə gözləyirsən?', more: 'Bir az daha təfərrüat əlavə et', market: 'Hədəf bazar', marketHint: 'Ölkə, şəhər və ya auditoriya.', platforms: 'Platforma',
    platformNames: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Digər'], amount: 'Say', amountHint: 'Məsələn: 6 şaquli video.', budget: 'Büdcə aralığı',
    budgets: ['Hələ bəlli deyil', '1.000 € altı', '1.000–3.000 €', '3.000–10.000 €', '10.000 € üstü'], usage: 'Harada istifadə edəcəksən?', usages: ['Sosial media hesabımız', 'Reklam', 'Veb sayt', 'Mağaza və ekran'],
    date: 'Nə vaxt yayımlansın?', site: 'Sayt və ya sosial hesab', send: 'Göndər', sending: 'Göndərilir', done: 'Bizə çatdı.', doneText: 'Müraciətin qeydə alındı. Oxuyub e-poçtuna cavab yazacağıq.',
    already: 'Bu müraciət artıq bizdədir.', again: 'Creators’a qayıt', errName: 'Adını yaz.', errEmail: 'Düzgün e-poçt yaz.', errLink: 'Ən azı bir hesab və ya portfolio linki əlavə et.', errBio: 'Özün haqqında bir-iki cümlə yaz.',
    errAdult: 'Müraciət üçün 18 yaşın tamam olmalıdır.', errCompany: 'Brendin adını yaz.', errSummary: 'Layihəni bir-iki cümlə ilə danış.', errChoice: 'Ən azı birini seç.',
    errSend: 'Qeydə alınmadı, yazdıqların qalır. Bir az sonra yenidən cəhd et.', errMany: 'Qısa müddətdə çox göndəriş oldu. Yazdıqların qalır, bir saatdan sonra yenidən cəhd et.',
    errSpam: 'Göndəriş avtomatik görünür. Bir neçə saniyə gözləyib yenidən cəhd et.', errPreview: 'Bu, önizləmədir. Buradan göndərilənlər qəbul edilmir.',
  },
};

const ar: CreatorsCopy = {
  meta: { title: 'Yoca Creators — المحتوى يبدأ بك', description: 'تجمع Yoca Creators العلامات بصنّاع محتوى يروون قصص المنتجات بأسلوبهم: تسويق المؤثرين وإنتاج UGC.' },
  nav: { selected: 'الأعمال', how: 'كيف نعمل؟', services: 'الخدمات', academy: 'الأكاديمية', view: 'خلف الكاميرا', contact: 'تواصل', apply: 'قدّم الآن', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اختر اللغة' },
  concept: 'فيلم تصوّري · ذكاء اصطناعي',
  hero: { title: 'المحتوى يبدأ بك.', lines: ['المحتوى', 'يبدأ بك.'], text: 'نجمع صنّاع المحتوى والعلامات في حملات UGC والمؤثرين.', creator: 'أنا صانع محتوى', brand: 'أمثّل علامة تجارية' },
  film: { play: 'تشغيل', pause: 'إيقاف مؤقت', full: 'شاهد بملء الشاشة', leave: 'الخروج من ملء الشاشة', mute: 'كتم الصوت', unmute: 'تشغيل الصوت', captions: 'الترجمة', failed: 'تعذّر تحميل الفيلم.', retry: 'حاول مجددًا', noSound: 'لا صوت في هذه اللقطة', noCaptions: 'لا ترجمة في هذه اللقطة' },
  view: {
    title: 'لحظة واحدة، نظرتان.', text: 'نافذة وهاتف وشخص يعرف الضوء. المحتوى الجيد يخرج من ركن صغير في المنزل.', group: 'زاوية الكاميرا', behind: 'خلف الكاميرا', ready: 'جاهز للنشر',
  },
  selected: { title: 'لكل صانع طريقته', note: 'أعددنا الأفلام التصوّرية هنا بالذكاء الاصطناعي لتوضيح أسلوبنا. الأشخاص ليسوا حقيقيين، والفيديوهات ليست أعمالًا لعملاء.' },
  how: { title: 'كيف نعمل؟', steps: [
    { name: 'الموجز', text: 'نحدّد معًا الهدف والجمهور والرسالة الأساسية.' }, { name: 'المطابقة', text: 'نختار صانع المحتوى الأنسب لأسلوب العلامة وجمهورها.' }, { name: 'التصوير', text: 'يحوّل صانع المحتوى المنتج إلى فيديو بأسلوبه الخاص.' }, { name: 'الموافقة', text: 'نتّفق مع العلامة على المحتوى والتعديلات وحقوق الاستخدام.' }, { name: 'القياس', text: 'نحلّل الأداء ونخطّط للمحتوى التالي بناءً على هذه البيانات.' } ] },
  services: { title: 'ما المحتوى الذي تحتاجه؟', more: 'ماذا يشمل؟', both: 'أريد الاثنين معًا', main: [
    { key: 'ugc', name: 'إنتاج UGC', text: 'يصوّر الصانع المنتج، وتستخدم أنت الفيديو في قنواتك.', cta: 'اطلب محتوى UGC', details: [{ name: 'مكان الاستخدام', text: 'حساباتك وإعلاناتك وصفحات منتجاتك.' }, { name: 'محتوى الإعلانات', text: 'نحوّل فيديوهات الصنّاع إلى إعلانات.' }, { name: 'إدارة صنّاع المحتوى', text: 'التواصل والجدول والتعديلات والتسليم في يد واحدة.' }] },
    { key: 'influencer', name: 'التعاون مع المؤثرين', text: 'يحدّث الصانع متابعيه عن المنتج في حسابه الخاص.', cta: 'اطلب تعاونًا', details: [{ name: 'سفراء العلامة', text: 'تعاون يمتد أشهرًا بدل منشور واحد.' }, { name: 'إرسال المنتجات', text: 'نوصل المنتج إلى الشخص المناسب ونتابع تحوّله إلى محتوى.' }, { name: 'التسويق بالعمولة', text: 'يرتبط ربح الصانع بالمبيعات.' }] },
  ] },
  academy: { title: 'اقرأ قبل أن تصوّر.', text: 'أدلة قصيرة لصنّاع المحتوى، في كل منها مثال وقائمة تحقق.', all: 'الأكاديمية', back: 'كل الأدلة', minutes: 'د قراءة', apply: 'الآن دورك', applyText: 'أرسل أعمالك لنتعرّف إليك.' },
  closing: { title: 'ماذا نصنع معًا؟', creatorText: 'شاركنا حساباتك وأعمالك لنتعرّف إليك.', brandText: 'حدّثنا عن المنتج والهدف ولنضع الخطة معًا.' },
  footer: { text: 'هنا تلتقي العلامات بمن يروي بأسلوبه.', explore: 'استكشف', yoca: 'Yoca', privacy: 'الخصوصية' },
  form: {
    applyTitle: 'عرّفنا بنفسك.', applyText: 'يستغرق دقائق قليلة، ولا نسأل عن عدد متابعيك.', briefTitle: 'ماذا تريد أن تروي؟', briefText: 'يكفي ملخص قصير ونكمل الباقي معًا.', name: 'الاسم الكامل', email: 'البريد الإلكتروني',
    phone: 'الهاتف', city: 'المدينة', optional: 'اختياري', many: 'يمكنك اختيار أكثر من واحد.', kind: 'كيف تودّ العمل؟', kinds: ['أنتج محتوى UGC', 'أنشر في حسابي'],
    kindHint: 'في UGC تستخدم العلامة الفيديو ولا يهم عدد متابعيك. وفي التعاون مع المؤثرين تنشر في حسابك. يمكنك اختيار الاثنين.', social: 'حساباتك على وسائل التواصل',
    socialHint: 'اسم المستخدم أو الرابط. يكفي حساب واحد أو رابط لأعمالك.', other: 'حساب آخر', portfolio: 'رابط الأعمال', portfolioHint: 'مجلد Drive أو موقع أو فيديو تحبه.', fields: 'عن ماذا تصنع المحتوى؟',
    categories: ['الجمال', 'العناية بالبشرة', 'الأزياء', 'اللياقة', 'السفر', 'نمط الحياة', 'الطعام', 'التقنية', 'الألعاب', 'السيارات', 'المنزل', 'الترفيه', 'الحيوانات الأليفة'], languages: 'بأي لغات تصوّر؟', bio: 'نبذة قصيرة',
    bioHint: 'من أنت وماذا تصوّر؟', adult: 'عمري 18 عامًا أو أكثر.', company: 'العلامة', contact: 'الشخص المسؤول', need: 'أي خدمة تريد؟', needs: ['إنتاج UGC', 'التعاون مع المؤثرين'],
    needHint: 'في UGC تستخدم أنت الفيديو. وفي التعاون مع المؤثرين ينشره الصانع في حسابه. يمكنك اختيار الاثنين.', summary: 'حدّثنا بإيجاز عن المشروع', summaryHint: 'ما المنتج، وماذا تنتظر من هذه الحملة؟', more: 'أضف تفاصيل أخرى',
    market: 'السوق المستهدف', marketHint: 'بلد أو مدينة أو جمهور.', platforms: 'المنصة', platformNames: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'أخرى'], amount: 'العدد', amountHint: 'مثال: 6 فيديوهات عمودية.',
    budget: 'نطاق الميزانية', budgets: ['لم تُحدَّد بعد', 'أقل من 1,000 €', '1,000–3,000 €', '3,000–10,000 €', 'أكثر من 10,000 €'], usage: 'أين ستستخدمه؟', usages: ['حساباتنا', 'الإعلانات', 'الموقع', 'المتاجر والشاشات'],
    date: 'متى يُنشر؟', site: 'الموقع أو الحساب', send: 'إرسال', sending: 'جارٍ الإرسال', done: 'وصلنا طلبك.', doneText: 'تم حفظ طلبك. سنقرأه ونردّ على بريدك.', already: 'هذا الطلب موجود لدينا.', again: 'العودة إلى Creators',
    errName: 'اكتب اسمك.', errEmail: 'اكتب بريدًا صحيحًا.', errLink: 'أضف حسابًا واحدًا على الأقل أو رابط أعمالك.', errBio: 'حدّثنا عن نفسك في جملة أو جملتين.', errAdult: 'يجب أن يكون عمرك 18 عامًا أو أكثر.',
    errCompany: 'اكتب اسم العلامة.', errSummary: 'صف المشروع في جملة أو جملتين.', errChoice: 'اختر واحدًا على الأقل.', errSend: 'تعذّر الحفظ، وما كتبته ما زال هنا. حاول بعد قليل.',
    errMany: 'عدد كبير من الإرسالات. ما كتبته ما زال هنا، حاول بعد ساعة.', errSpam: 'يبدو الإرسال آليًا. انتظر بضع ثوانٍ وحاول مجددًا.', errPreview: 'هذه معاينة، ولا تُقبل الطلبات المرسلة منها.',
  },
};

export const CREATORS_COPY: Record<Locale, CreatorsCopy> = { en, tr, az, ar };
