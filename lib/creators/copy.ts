import type { Locale } from '@/types';
import type { Service } from '@/lib/creators/request';

/** Yoca Creators — words of the public site (V4). Lists keep the same order in every language; form lists follow lib/creators/request.ts. Film texts live in the media document (site.ts). */
interface Named { name: string; text: string }
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { selected: string; how: string; services: string; academy: string; view: string; contact: string; apply: string; /** The other way in: a brand asks for a proposal. */ brand: string; /** One button for both on narrow screens. */ start: string; back: string; menu: string; close: string; language: string };
  concept: string;
  /** lines: the title on wide screens. */
  hero: { title: string; lines: string[]; text: string; creator: string; brand: string; /** Both names in fewer words, where they do not fit side by side on a phone. */ short?: [string, string] };
  film: { play: string; pause: string; full: string; leave: string; mute: string; unmute: string; captions: string; failed: string; retry: string; noSound: string; noCaptions: string };
  view: { title: string; text: string; group: string; behind: string; ready: string };
  /** textBuiltIn: only while the films that ship with the code are shown. note: what a visitor must know about films made with AI. */
  selected: { title: string; text: string; textBuiltIn: string; note: { made: string; kavra: string; client: string } };
  how: { title: string; steps: Named[] };
  services: { title: string; text: string; both: string; main: Array<Named & { key: Service; cta: string; more: string; details: Named[] }> };
  academy: { title: string; text: string; more: string; back: string; /** {m} minutes, {s} seconds */ reading: [string, string]; apply: string; applyText: string };
  closing: { title: string; creatorText: string; brandText: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
  /** brand: what the brand form says differently. The creator form speaks to a person, the brand form to a company. */
  form: Record<'applyTitle' | 'applyText' | 'briefTitle' | 'briefText' | 'name' | 'email' | 'phone' | 'city' | 'optional' | 'many' | 'kind' | 'kindHint' | 'social' | 'socialHint' | 'other' | 'portfolio' | 'portfolioHint' | 'fields' | 'languages' | 'bio' | 'bioHint' | 'adult' | 'company' | 'contact' | 'need' | 'needHint' | 'summary' | 'summaryHint' | 'more' | 'market' | 'marketHint' | 'platforms' | 'amount' | 'amountHint' | 'budget' | 'usage' | 'date' | 'site' | 'send' | 'sending' | 'done' | 'doneText' | 'already' | 'again' | 'errName' | 'errEmail' | 'errLink' | 'errBio' | 'errAdult' | 'errCompany' | 'errSummary' | 'errChoice' | 'errSend' | 'errMany' | 'errSpam' | 'errPreview', string>
    & Record<'kinds' | 'categories' | 'needs' | 'platformNames' | 'budgets' | 'usages', string[]>
    & { brand: Partial<Record<'many' | 'send' | 'done' | 'doneText' | 'already' | 'errName' | 'errEmail' | 'errChoice' | 'errSend' | 'errMany' | 'errSpam' | 'errPreview', string>> };
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators | UGC ve Influencer Marketing', description: 'Markanız için UGC videoları üretelim, influencer kampanyalarınızı yönetelim. İçerik üreticisiyseniz Yoca Creators ağına başvurabilirsiniz.' },
  nav: { selected: 'Örnek videolar', how: 'Nasıl çalışıyoruz?', services: 'Hizmetler', academy: 'Akademi', view: 'Kamera arkası', contact: 'İletişim', apply: 'Üretici başvurusu', brand: 'Teklif al', start: 'Başla', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', language: 'Dil seç' },
  concept: 'Konsept film · Yapay zekâ',
  hero: { title: 'İçerik seninle başlar.', lines: ['İçerik seninle', 'başlar.'], text: 'Markalarla içerik üreticilerini buluşturuyor, ürün fikrinden yayına kadar UGC ve influencer kampanyalarını yönetiyoruz.', creator: 'Üretici olarak başvur', brand: 'Markam için teklif al', short: ['Üretici başvurusu', 'Teklif al'] },
  film: { play: 'Oynat', pause: 'Duraklat', full: 'Tam ekran izle', leave: 'Tam ekrandan çık', mute: 'Sesi kapat', unmute: 'Sesi aç', captions: 'Altyazı', failed: 'Film yüklenemedi.', retry: 'Yeniden dene', noSound: 'Bu görüntüde ses yok', noCaptions: 'Bu görüntüde altyazı yok' },
  view: {
    title: 'Aynı an, iki bakış.', text: 'Bir pencere, bir telefon ve ışığı tanıyan biri. İyi içerik küçük bir ev köşesinden çıkıyor.', group: 'Kamera açısı', behind: 'Kamera arkası', ready: 'Yayına hazır',
  },
  selected: {
    title: 'Bir ürün nasıl anlatılır?', text: 'Ürün tanıtımından günlük kullanıma, farklı video formatlarını keşfedin.',
    textBuiltIn: 'Bir çantanın içine neler sığdığını gösteren kısa bir deneme. Kahveyi günlük bir tarifin parçası yapan bir video. İki farklı anlatım biçimini keşfedin.',
    note: { made: 'Bu videolar ve videolardaki kişiler yapay zekâyla oluşturuldu.', kavra: 'Kavra, Yoca’nın bu çalışma için tasarladığı örnek bir markadır.', client: 'Videolar herhangi bir müşteri kampanyasına ait değildir.' },
  },
  how: { title: 'Nasıl çalışıyoruz?', steps: [
    { name: 'Kampanya hedefi', text: 'Hedef kitlenizi ve videonun ana mesajını birlikte belirliyoruz.' }, { name: 'Üretici seçimi', text: 'İçerik tarzı markanıza uygun üreticileri öneriyoruz.' }, { name: 'Çekim', text: 'Seçilen üretici, ürününüzü kendi tarzıyla anlatan bir video hazırlıyor.' }, { name: 'Onay', text: 'Videoyu incelemenize sunuyor, geri bildiriminize göre düzenliyoruz.' }, { name: 'Performans', text: 'Performans verileri varsa sonuçları inceleyip yeni içerikler için öneriler sunuyoruz.' } ] },
  services: { title: 'Video hangi hesapta yayınlanacak?', text: 'Markanızın hesabında, içerik üreticisinin hesabında veya her ikisinde. Kampanyanızı buna göre planlayalım.', both: 'İki hizmet için teklif al', main: [
    { key: 'ugc', name: 'UGC içerik üretimi', text: 'İçerik üreticisi videoyu markanız için hazırlar. Videoyu kendi hesaplarınızda, reklamlarınızda veya ürün sayfalarınızda kullanabilirsiniz.', cta: 'UGC için teklif al', more: 'Hizmet kapsamı', details: [{ name: 'Kullanım hakları', text: 'Videonun hangi kanallarda, ne kadar süreyle kullanılacağını proje başında belirliyoruz.' }, { name: 'Reklam formatları', text: 'Videoyu yayınlayacağınız platformun ölçülerine ve süresine göre düzenliyoruz.' }, { name: 'Üretim takibi', text: 'Üreticiyle iletişimi, çekim takvimini, düzenlemeleri ve teslimi yönetiyoruz.' }] },
    { key: 'influencer', name: 'Influencer Marketing', text: 'İçerik üreticisi ürününüzü kendi hesabında tanıtır. Böylece markanız, üreticinin takipçilerine ulaşır.', cta: 'Influencer kampanyası için teklif al', more: 'Kampanya seçenekleri', details: [{ name: 'Marka elçiliği', text: 'Aynı üreticiyle belirli bir döneme yayılan içerikler planlıyoruz.' }, { name: 'Ürün gönderimi', text: 'Ürün teslimini ve planlanan paylaşımları takip ediyoruz.' }, { name: 'Satış ortaklığı', text: 'Uygun kampanyalarda satışları bağlantı veya kod üzerinden takip ederek komisyon modelini belirliyoruz.' }] },
  ] },
  academy: { title: 'Yoca Creators Akademi', text: 'İlk portfolyonu hazırlamaktan çekim planı oluşturmaya kadar her adım için örnekler ve kontrol listeleri.', more: 'Tüm rehberleri incele', back: 'Tüm rehberler', reading: ['{m} dk okuma', '{m} dk {s} sn okuma'], apply: 'Yoca Creators’a katıl', applyText: 'Sosyal medya hesabını veya portfolyonu paylaş. İçerik tarzını ve ilgilendiğin projeleri tanıyalım.' },
  closing: { title: 'Yoca Creators ile başlayın', creatorText: 'İçerik tarzını ve örnek videolarını paylaş.', brandText: 'Kampanya hedefinizi paylaşın, size uygun içerik planını hazırlayalım.' },
  footer: { text: 'Yoca Creators, markalar ve içerik üreticileri için UGC ve influencer kampanyaları yönetir.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
  form: {
    applyTitle: 'Yoca Creators’a katıl', applyText: 'İçerik tarzını ve hangi projelerde yer almak istediğini anlat. Sosyal medya hesabını veya portfolyonu paylaşarak başlayabilirsin.',
    briefTitle: 'Markanız için teklif\u00a0alın', briefText: 'Ürününüzü, ulaşmak istediğiniz kitleyi ve kampanya hedefinizi paylaşın. Projenize uygun içerik planını birlikte oluşturalım.', name: 'Ad soyad',
    email: 'E-posta', phone: 'Telefon', city: 'Şehir', optional: 'isteğe bağlı', many: 'Birden fazla seçenek işaretleyebilirsin.', kind: 'Hangi tür projelerde yer almak istersin?', kinds: ['Markalar için UGC videosu üretmek', 'Kendi hesabımda kampanya içeriği paylaşmak'],
    kindHint: 'Birini veya her ikisini seçebilirsin. UGC videolarını marka kendi kanallarında kullanır. Influencer kampanyalarında içeriği kendi hesabında paylaşırsın.', social: 'Sosyal medya hesapların',
    socialHint: 'Kullanıcı adı veya bağlantı. Bir hesap ya da aşağıdaki portfolyo bağlantısı yeterli.', other: 'Diğer hesap', portfolio: 'Portfolyo bağlantısı', portfolioHint: 'Drive klasörü, web sitesi veya beğendiğin bir videon.',
    fields: 'Hangi konularda içerik üretiyorsun?', categories: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'],
    languages: 'Hangi dillerde içerik üretiyorsun?', bio: 'Kısaca kendinden bahset', bioHint: 'En sevdiğin video formatını ve üretmek istediğin içerikleri anlatabilirsin.', adult: '18 yaşından büyüğüm.', company: 'Marka adı', contact: 'Adınız ve soyadınız', need: 'Hangi hizmetlerle ilgileniyorsunuz?',
    needs: ['UGC içerik üretimi', 'Influencer Marketing'], needHint: 'UGC videolarını markanızın kanallarında kullanabilirsiniz. Influencer kampanyalarında üretici içeriği kendi hesabında paylaşır. İki hizmeti birlikte seçebilirsiniz.', summary: 'Projenizi kısaca anlatın',
    summaryHint: 'Yeni kahve serimiz için Instagram’da yayınlanacak üç kısa tarif videosu planlıyoruz.', more: 'Kampanya detayları', market: 'Hedef pazar', marketHint: 'Ülke, şehir veya kitle.', platforms: 'Yayın platformları',
    platformNames: ['Instagram', 'TikTok', 'YouTube', 'Facebook', 'Diğer'], amount: 'Planlanan içerik sayısı', amountHint: 'Örneğin: 6 dikey video.', budget: 'Bütçe aralığı',
    budgets: ['Henüz belli değil', '1.000 € altı', '1.000–3.000 €', '3.000–10.000 €', '10.000 € üstü'], usage: 'İçerikleri nerede kullanacaksınız?', usages: ['Sosyal medya hesabımız', 'Reklam', 'Web sitesi', 'Mağaza içi ekranlar'],
    date: 'Planlanan yayın tarihi', site: 'Markanızın web sitesi veya sosyal medya hesabı', send: 'Başvurumu gönder', sending: 'Gönderiliyor', done: 'Başvurunu aldık.', doneText: 'Profilini inceleyeceğiz. Sana uygun bir proje olduğunda e-posta adresinden ulaşacağız.', already: 'Bu başvuruyu daha önce aldık.',
    again: 'Yoca Creators’a dön', errName: 'Adını ve soyadını yaz.', errEmail: 'Geçerli bir e-posta adresi yaz.', errLink: 'En az bir sosyal medya hesabı veya portfolyo bağlantısı ekle.', errBio: 'Kendinden bir iki cümleyle bahset.',
    errAdult: 'Başvurmak için 18 yaşından büyük olman gerekiyor.', errCompany: 'Marka adını yazın.', errSummary: 'Projenizi bir iki cümleyle anlatın.', errChoice: 'En az bir seçenek işaretle.',
    errSend: 'Başvurun kaydedilemedi. Bilgilerin formda duruyor. Lütfen tekrar dene.', errMany: 'Kısa sürede çok fazla gönderim oldu. Bilgilerin formda duruyor. Bir saat sonra tekrar dene.',
    errSpam: 'Gönderim otomatik görünüyor. Birkaç saniye bekleyip tekrar dene.', errPreview: 'Bu önizlemede başvuru kaydı kapalı.',
    brand: {
      many: 'Birden fazla seçenek işaretleyebilirsiniz.', send: 'Teklif talebimi gönder', done: 'Teklif talebinizi aldık.', doneText: 'Ekibimiz proje detaylarını inceleyip e-posta adresinizden size ulaşacak.', already: 'Bu teklif talebini daha önce aldık.',
      errName: 'Adınızı ve soyadınızı yazın.', errEmail: 'Geçerli bir e-posta adresi yazın.', errChoice: 'En az bir seçenek işaretleyin.', errSend: 'Talebiniz kaydedilemedi. Bilgileriniz formda duruyor. Lütfen tekrar deneyin.',
      errMany: 'Kısa sürede çok fazla gönderim oldu. Bilgileriniz formda duruyor. Bir saat sonra tekrar deneyin.', errSpam: 'Gönderim otomatik görünüyor. Birkaç saniye bekleyip tekrar deneyin.', errPreview: 'Bu önizlemede teklif kaydı kapalı.',
    },
  },
};

const en: CreatorsCopy = {
  meta: { title: 'Yoca Creators — It starts with you', description: 'Yoca Creators connects brands with creators who tell product stories in their own way: influencer marketing and UGC production.' },
  nav: { selected: 'Work', how: 'How we work', services: 'Services', academy: 'Academy', view: 'Behind the camera', contact: 'Contact', apply: 'Apply', brand: 'Get a proposal', start: 'Start', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
  concept: 'Concept film · Made with AI',
  hero: { title: 'It starts with you.', lines: ['It starts', 'with you.'], text: 'We bring creators and brands together in UGC and influencer campaigns.', creator: 'I’m a creator', brand: 'I represent a brand' },
  film: { play: 'Play', pause: 'Pause', full: 'Watch full screen', leave: 'Leave full screen', mute: 'Mute', unmute: 'Turn sound on', captions: 'Captions', failed: 'The film could not be loaded.', retry: 'Try again', noSound: 'This picture has no sound', noCaptions: 'This picture has no captions' },
  view: {
    title: 'One moment, two views.', text: 'A window, a phone and someone who knows the light. Good content comes out of a small corner at home.', group: 'Camera angle', behind: 'Behind the camera', ready: 'Ready to publish',
  },
  selected: { title: 'Every creator tells it differently', text: 'From product demos to everyday use: a look at different video formats.', textBuiltIn: 'A short clip that shows how much fits in a bag. A video that makes coffee part of an everyday recipe. Two different ways to show a product.', note: { made: 'These videos and the people in them were made with AI.', kavra: 'Kavra is a sample brand that Yoca designed for this work.', client: 'The videos do not belong to any client campaign.' } },
  how: { title: 'How we work', steps: [
    { name: 'Brief', text: 'Together we set the goal, the audience and the key message.' }, { name: 'Match', text: 'We choose the creator who fits the brand’s style and audience.' }, { name: 'Shoot', text: 'The creator turns the product into a video in their own words.' }, { name: 'Approve', text: 'We settle the content, the revisions and the usage rights with the brand.' }, { name: 'Measure', text: 'We analyse the results and plan the next videos around them.' } ] },
  services: { title: 'What kind of content do you need?', text: 'On your brand’s account, on the creator’s account, or on both. We plan the campaign around that.', both: 'I want both together', main: [
    { key: 'ugc', name: 'UGC production', text: 'A creator films the product and you use the video on your own channels.', cta: 'Request UGC', more: 'What is included?', details: [{ name: 'Where you use it', text: 'Your social accounts, your ads and your product pages.' }, { name: 'Paid social content', text: 'We turn creator videos into ads.' }, { name: 'Creator management', text: 'Contact, calendar, revisions and delivery in one pair of hands.' }] },
    { key: 'influencer', name: 'Influencer collaboration', text: 'A creator tells their own followers about the product, on their own account.', cta: 'Request a collaboration', more: 'What is included?', details: [{ name: 'Brand ambassadors', text: 'Months of working together instead of one post.' }, { name: 'Product seeding', text: 'We get the product to the right person and follow it until it becomes content.' }, { name: 'Affiliate marketing', text: 'What the creator earns depends on sales.' }] },
  ] },
  academy: { title: 'Read before you film.', text: 'Short guides for creators. Each one has an example and a checklist.', more: 'See all guides', back: 'All guides', reading: ['{m} min read', '{m} min {s} sec read'], apply: 'Now it is your turn', applyText: 'Send us your portfolio so we can get to know you.' },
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
    brand: {},
  },
};

const az: CreatorsCopy = {
  meta: { title: 'Yoca Creators — Məzmun səninlə başlayır', description: 'Yoca Creators brendləri məhsullarını öz tərzində danışan kreatorlarla görüşdürür: influencer marketinqi və UGC istehsalı.' },
  nav: { selected: 'İşlər', how: 'Necə işləyirik?', services: 'Xidmətlər', academy: 'Akademiya', view: 'Kamera arxası', contact: 'Əlaqə', apply: 'Müraciət et', brand: 'Təklif al', start: 'Başla', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', language: 'Dil seç' },
  concept: 'Konsept film · Süni intellekt',
  hero: { title: 'Məzmun səninlə başlayır.', lines: ['Məzmun səninlə', 'başlayır.'], text: 'Kreatorları və brendləri UGC və influencer kampaniyalarında görüşdürürük.', creator: 'Mən kreatoram', brand: 'Brendi təmsil edirəm' },
  film: { play: 'Oynat', pause: 'Dayandır', full: 'Tam ekranda izlə', leave: 'Tam ekrandan çıx', mute: 'Səsi bağla', unmute: 'Səsi aç', captions: 'Altyazı', failed: 'Film yüklənmədi.', retry: 'Yenidən cəhd et', noSound: 'Bu görüntüdə səs yoxdur', noCaptions: 'Bu görüntüdə altyazı yoxdur' },
  view: {
    title: 'Eyni an, iki baxış.', text: 'Bir pəncərə, bir telefon və işığı tanıyan biri. Yaxşı məzmun evin kiçik bir küncündən çıxır.', group: 'Kamera bucağı', behind: 'Kamera arxası', ready: 'Yayıma hazır',
  },
  selected: { title: 'Hər kreator başqa cür danışır', text: 'Məhsul nümayişindən gündəlik istifadəyə qədər müxtəlif video formatları.', textBuiltIn: 'Bir çantaya nələrin sığdığını göstərən qısa video. Qəhvəni gündəlik reseptin bir hissəsinə çevirən başqa bir video. Məhsulu danışmağın iki fərqli yolu.', note: { made: 'Bu videolar və videolardakı insanlar süni intellektlə yaradılıb.', kavra: 'Kavra Yoca-nın bu iş üçün hazırladığı nümunə brenddir.', client: 'Videolar heç bir müştəri kampaniyasına aid deyil.' } },
  how: { title: 'Necə işləyirik?', steps: [
    { name: 'Brif', text: 'Məqsədi, auditoriyanı və əsas mesajı birlikdə müəyyən edirik.' }, { name: 'Uyğunlaşdırma', text: 'Brendin tərzinə və hədəf auditoriyasına uyğun kreatoru seçirik.' }, { name: 'Çəkiliş', text: 'Kreator məhsulu öz dilində videoya çevirir.' }, { name: 'Təsdiq', text: 'Məzmunu, düzəlişləri və istifadə hüquqlarını brendlə dəqiqləşdiririk.' }, { name: 'Ölçmə', text: 'Nəticələri təhlil edir, növbəti məzmunu bu məlumatlara görə planlayırıq.' } ] },
  services: { title: 'Hansı məzmuna ehtiyacın var?', text: 'Brendin hesabında, kreatorun hesabında və ya hər ikisində. Kampaniyanı buna görə planlayırıq.', both: 'İkisini birlikdə istəyirəm', main: [
    { key: 'ugc', name: 'UGC istehsalı', text: 'Kreator məhsulu çəkir, videonu sən öz kanallarında istifadə edirsən.', cta: 'UGC sorğusu göndər', more: 'Nələr daxildir?', details: [{ name: 'İstifadə', text: 'Sosial media hesabın, reklamların və məhsul səhifələrin.' }, { name: 'Reklam məzmunu', text: 'Kreator videolarını reklama uyğunlaşdırırıq.' }, { name: 'Kreator idarəçiliyi', text: 'Əlaqə, təqvim, düzəliş və təhvil bir əldən aparılır.' }] },
    { key: 'influencer', name: 'Influencer əməkdaşlığı', text: 'Kreator məhsulu öz hesabında, öz izləyicisinə danışır.', cta: 'Əməkdaşlıq sorğusu göndər', more: 'Nələr daxildir?', details: [{ name: 'Brend elçiləri', text: 'Tək paylaşım əvəzinə aylarla əməkdaşlıq.' }, { name: 'Məhsul göndərişi', text: 'Məhsulu düzgün insana çatdırır, məzmuna çevrilməsini izləyirik.' }, { name: 'Satış tərəfdaşlığı', text: 'Kreatorun qazancı satışa bağlanır.' }] },
  ] },
  academy: { title: 'Çəkməzdən əvvəl oxu.', text: 'Kreatorlar üçün qısa bələdçilər. Hər birində nümunə və yoxlama siyahısı var.', more: 'Bütün bələdçilərə bax', back: 'Bütün bələdçilər', reading: ['{m} dəq oxu', '{m} dəq {s} san oxu'], apply: 'İndi növbə səndədir', applyText: 'Portfolionu göndər, səni tanıyaq.' },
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
    brand: {},
  },
};

const ar: CreatorsCopy = {
  meta: { title: 'Yoca Creators — المحتوى يبدأ بك', description: 'تجمع Yoca Creators العلامات بصنّاع محتوى يروون قصص المنتجات بأسلوبهم: تسويق المؤثرين وإنتاج UGC.' },
  nav: { selected: 'الأعمال', how: 'كيف نعمل؟', services: 'الخدمات', academy: 'الأكاديمية', view: 'خلف الكاميرا', contact: 'تواصل', apply: 'قدّم الآن', brand: 'اطلب عرضًا', start: 'ابدأ', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اختر اللغة' },
  concept: 'فيلم تصوّري · ذكاء اصطناعي',
  hero: { title: 'المحتوى يبدأ بك.', lines: ['المحتوى', 'يبدأ بك.'], text: 'نجمع صنّاع المحتوى والعلامات في حملات UGC والمؤثرين.', creator: 'أنا صانع محتوى', brand: 'أمثّل علامة تجارية' },
  film: { play: 'تشغيل', pause: 'إيقاف مؤقت', full: 'شاهد بملء الشاشة', leave: 'الخروج من ملء الشاشة', mute: 'كتم الصوت', unmute: 'تشغيل الصوت', captions: 'الترجمة', failed: 'تعذّر تحميل الفيلم.', retry: 'حاول مجددًا', noSound: 'لا صوت في هذه اللقطة', noCaptions: 'لا ترجمة في هذه اللقطة' },
  view: {
    title: 'لحظة واحدة، نظرتان.', text: 'نافذة وهاتف وشخص يعرف الضوء. المحتوى الجيد يخرج من ركن صغير في المنزل.', group: 'زاوية الكاميرا', behind: 'خلف الكاميرا', ready: 'جاهز للنشر',
  },
  selected: { title: 'لكل صانع طريقته', text: 'من عرض المنتج إلى الاستخدام اليومي: صيغ مختلفة للفيديو.', textBuiltIn: 'فيديو قصير يُظهر ما تتّسع له حقيبة، وآخر يجعل القهوة جزءًا من وصفة يومية. طريقتان مختلفتان لعرض المنتج.', note: { made: 'أُنشئت هذه الفيديوهات والأشخاص الظاهرون فيها بالذكاء الاصطناعي.', kavra: 'Kavra علامة نموذجية صمّمتها Yoca لهذا العمل.', client: 'لا تعود الفيديوهات إلى أي حملة لعميل.' } },
  how: { title: 'كيف نعمل؟', steps: [
    { name: 'الموجز', text: 'نحدّد معًا الهدف والجمهور والرسالة الأساسية.' }, { name: 'المطابقة', text: 'نختار صانع المحتوى الأنسب لأسلوب العلامة وجمهورها.' }, { name: 'التصوير', text: 'يحوّل صانع المحتوى المنتج إلى فيديو بأسلوبه الخاص.' }, { name: 'الموافقة', text: 'نتّفق مع العلامة على المحتوى والتعديلات وحقوق الاستخدام.' }, { name: 'القياس', text: 'نحلّل الأداء ونخطّط للمحتوى التالي بناءً على هذه البيانات.' } ] },
  services: { title: 'ما المحتوى الذي تحتاجه؟', text: 'في حساب علامتك أو في حساب صانع المحتوى أو في كليهما، ونخطّط الحملة على هذا الأساس.', both: 'أريد الاثنين معًا', main: [
    { key: 'ugc', name: 'إنتاج UGC', text: 'يصوّر الصانع المنتج، وتستخدم أنت الفيديو في قنواتك.', cta: 'اطلب محتوى UGC', more: 'ماذا يشمل؟', details: [{ name: 'مكان الاستخدام', text: 'حساباتك وإعلاناتك وصفحات منتجاتك.' }, { name: 'محتوى الإعلانات', text: 'نحوّل فيديوهات الصنّاع إلى إعلانات.' }, { name: 'إدارة صنّاع المحتوى', text: 'التواصل والجدول والتعديلات والتسليم في يد واحدة.' }] },
    { key: 'influencer', name: 'التعاون مع المؤثرين', text: 'يحدّث الصانع متابعيه عن المنتج في حسابه الخاص.', cta: 'اطلب تعاونًا', more: 'ماذا يشمل؟', details: [{ name: 'سفراء العلامة', text: 'تعاون يمتد أشهرًا بدل منشور واحد.' }, { name: 'إرسال المنتجات', text: 'نوصل المنتج إلى الشخص المناسب ونتابع تحوّله إلى محتوى.' }, { name: 'التسويق بالعمولة', text: 'يرتبط ربح الصانع بالمبيعات.' }] },
  ] },
  academy: { title: 'اقرأ قبل أن تصوّر.', text: 'أدلة قصيرة لصنّاع المحتوى، في كل منها مثال وقائمة تحقق.', more: 'عرض كل الأدلة', back: 'كل الأدلة', reading: ['{m} د قراءة', '{m} د {s} ث قراءة'], apply: 'الآن دورك', applyText: 'أرسل أعمالك لنتعرّف إليك.' },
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
    brand: {},
  },
};

export const CREATORS_COPY: Record<Locale, CreatorsCopy> = { en, tr, az, ar };
/** Page name for the browser tab; the site is named once. */
export const tabTitle = (name: string) => (name.includes('Yoca Creators') ? name : `${name} | Yoca Creators`);
