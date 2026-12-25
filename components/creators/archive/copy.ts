import type { Locale } from '@/types';
import type { Service } from '@/lib/creators/request';

/** Yoca Creators — words of the public site (V7). Lists keep the same order in every language; form lists follow lib/creators/request.ts. Film texts live in the media document (site.ts). */
interface Named { name: string; text: string }
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { selected: string; how: string; services: string; academy: string; view: string; contact: string; apply: string; /** The other way in: a brand asks for a proposal. */ brand: string; /** The same as apply, in full, where there is room. */ join: string; back: string; menu: string; close: string; language: string };
  concept: string;
  /** about: opens what there is to know about the film that is on (idea, use: its labels). made / real: how the film came about; a real one is on the site only with a recorded permission. */
  hero: { eyebrow: string; title: string; text: string; offer: string; watch: string; group: string; about: string; idea: string; use: string; made: string; real: string };
  film: { play: string; pause: string; full: string; leave: string; mute: string; unmute: string; captions: string; failed: string; retry: string; noSound: string; noCaptions: string };
  /** The thinking behind the examples. title: when all of them tell one product; mixed: otherwise. */
  ideas: { title: string; mixed: string; text: string; watch: string };
  view: { title: string; text: string; group: string; behind: string; ready: string };
  how: { title: string; steps: Named[] };
  services: { title: string; main: Array<Named & { key: Service; cta: string }>; both: { name: string; cta: string }; /** Not decided yet: still a way to the form. */ unsure: { name: string; cta: string }; offer: string; /** Said even while the details are closed. */ ads: string; terms: Named[] };
  academy: { title: string; text: string; back: string; /** {m} minutes, {s} seconds */ reading: [string, string]; apply: string; applyText: string };
  creator: { title: string; text: string; guides: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
  /** brand: what the brand form says differently. The creator form speaks to a person, the brand form to a company. */
  form: Record<'applyTitle' | 'applyText' | 'briefTitle' | 'briefText' | 'name' | 'email' | 'phone' | 'city' | 'optional' | 'many' | 'kind' | 'kindHint' | 'social' | 'socialHint' | 'work' | 'moreLinks' | 'other' | 'portfolioHint' | 'fields' | 'languages' | 'bio' | 'bioHint' | 'adult' | 'company' | 'contact' | 'need' | 'needHint' | 'summary' | 'summaryHint' | 'more' | 'market' | 'marketHint' | 'platforms' | 'amount' | 'amountHint' | 'budget' | 'usage' | 'date' | 'site' | 'send' | 'sending' | 'done' | 'doneText' | 'already' | 'again' | 'errName' | 'errEmail' | 'errLink' | 'errBio' | 'errAdult' | 'errCompany' | 'errSummary' | 'errChoice' | 'errSend' | 'errMany' | 'errSpam' | 'errPreview' | 'unsure' | 'tip' | 'tipText' | 'tipLink' | 'tipMade', string>
    & Record<'kinds' | 'categories' | 'needs' | 'platformNames' | 'budgets' | 'usages', string[]>
    & { brand: Partial<Record<'many' | 'send' | 'done' | 'doneText' | 'already' | 'errName' | 'errEmail' | 'errChoice' | 'errSend' | 'errMany' | 'errSpam' | 'errPreview', string>> };
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators | UGC ve Influencer Marketing', description: 'Markanız için UGC videoları üretelim, influencer kampanyalarınızı yönetelim. İçerik üreticisiyseniz Yoca Creators ağına başvurabilirsiniz.' },
  nav: { selected: 'Örnekler', how: 'Nasıl çalışıyoruz?', services: 'Hizmetler', academy: 'Akademi', view: 'Kamera arkası', contact: 'İletişim', apply: 'Üretici başvurusu', brand: 'Teklif al', join: 'İçerik üreticisi olarak başvur', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', language: 'Dil seç' },
  concept: 'Konsept film · Yapay zekâ',
  hero: { eyebrow: 'Yoca Creators', title: 'Markanız için UGC ve influencer kampanyaları', text: 'Ürününüz için fikri geliştiriyor, içerik üreticisini seçiyor ve çekimden yayına kadar süreci yönetiyoruz.', offer: 'Teklif al', watch: 'Örnekleri izle', group: 'Örnek seç', about: 'Film hakkında', idea: 'Fikir', use: 'Önerilen kullanım', made: 'Bu film ve içindeki kişi yapay zekâyla oluşturuldu. Bir müşteri kampanyasına ait değildir.', real: 'Gerçek çekim. Filmdeki kişinin kullanım izni kayıtlı.' },
  film: { play: 'Oynat', pause: 'Duraklat', full: 'Tam ekran izle', leave: 'Tam ekrandan çık', mute: 'Sesi kapat', unmute: 'Sesi aç', captions: 'Altyazı', failed: 'Film yüklenemedi.', retry: 'Yeniden dene', noSound: 'Bu görüntüde ses yok', noCaptions: 'Bu görüntüde altyazı yok' },
  ideas: { title: 'Aynı ürün, farklı fikirler', mixed: 'Her videonun bir fikri var', text: 'Kampanyanızda da her videonun neyi göstereceğini çekimden önce birlikte belirliyoruz.', watch: 'Filmi izle' },
  view: {
    title: 'Aynı an, iki bakış.', text: 'Bir pencere, bir telefon ve ışığı tanıyan biri. İyi içerik küçük bir ev köşesinden çıkıyor.', group: 'Kamera açısı', behind: 'Kamera arkası', ready: 'Yayına hazır',
  },
  how: { title: 'Nasıl çalışıyoruz?', steps: [
    { name: 'Kampanya hedefi', text: 'Hedef kitlenizi ve videonun ana mesajını birlikte belirliyoruz.' }, { name: 'Üretici seçimi', text: 'İçerik tarzı markanıza uygun üreticileri öneriyoruz.' }, { name: 'Çekim', text: 'Seçilen üretici, ürününüzü kendi tarzıyla anlatan bir video hazırlıyor.' }, { name: 'Onay', text: 'Videoyu incelemenize sunuyor, geri bildiriminize göre düzenliyoruz.' }, { name: 'Performans', text: 'Performans verileri varsa sonuçları inceleyip yeni içerikler için öneriler sunuyoruz.' } ] },
  services: { title: 'Kampanyanız için neye ihtiyacınız var?', main: [
    { key: 'ugc', name: 'UGC video üretimi', text: 'İçerik üreticisi ürününüzü kendi tarzıyla anlatır. Videoyu markanızın kanallarında kullanmanız için teslim ederiz.', cta: 'UGC için teklif al' },
    { key: 'influencer', name: 'Influencer kampanyası', text: 'Hedef kitlenize uygun içerik üreticilerini seçer, içeriği ve üreticinin hesabındaki paylaşım takvimini birlikte planlarız.', cta: 'Influencer kampanyası için teklif al' },
  ], both: { name: 'İkisini birlikte planlayalım', cta: 'İki hizmet için teklif al' }, unsure: { name: 'Henüz karar vermediniz mi? Hedefinizi yazın, uygun hizmeti birlikte seçelim.', cta: 'Karar vermeden teklif iste' }, offer: 'Teklifte neler netleşir?', ads: 'Reklam kullanım hakkı, süre ve mecralar teklifte ayrıca belirlenir.', terms: [
    { name: 'Video sayısı ve formatı', text: 'Kaç video, hangi süre ve ölçüde.' }, { name: 'Yayın kanalı', text: 'Sizin hesabınız, üreticinin hesabı veya ikisi.' }, { name: 'Kullanım süresi', text: 'Videoları ne kadar süre kullanabileceğiniz.' }, { name: 'Revizyon kapsamı', text: 'Hangi değişikliklerin dahil olduğu.' }, { name: 'Teslim takvimi', text: 'Çekim, onay ve teslim tarihleri.' } ] },
  academy: { title: 'Yoca Creators Akademi', text: 'İlk portfolyonu hazırlamaktan çekim planı oluşturmaya kadar her adım için örnekler ve kontrol listeleri.', back: 'Tüm rehberler', reading: ['{m} dk okuma', '{m} dk {s} sn okuma'], apply: 'Yoca Creators’a katıl', applyText: 'Sosyal medya hesabını veya portfolyonu paylaş. İçerik tarzını ve ilgilendiğin projeleri tanıyalım.' },
  creator: { title: 'İçerik üreticisi misin?', text: 'Markalara video hazırlayabilir veya kendi hesabında kampanya içeriği paylaşabilirsin. Başvuruna bir sosyal medya hesabı ya da portfolyo ekleyerek başla.', guides: 'Akademi rehberlerini incele' },
  footer: { text: 'Yoca Creators, markalar ve içerik üreticileri için UGC ve influencer kampanyaları yönetir.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
  form: {
    unsure: 'Henüz karar vermedim', tip: 'Çekim ipucu', tipText: 'Telefonu üçayağa koy, ışığı pencereden al. Kayda başlamadan önce ürünün etiketinin ekranda okunduğunu kontrol et.', tipLink: 'Işık ve ses rehberini oku', tipMade: 'Konsept görsel · Yapay zekâ',
    applyTitle: 'Yoca Creators’a katıl', applyText: 'Profilini inceliyoruz. İçerik tarzına uygun bir proje olduğunda sana e-postayla ulaşıyoruz.',
    briefTitle: 'Markanız için teklif\u00a0alın', briefText: 'Ürününüzü, ulaşmak istediğiniz kitleyi ve kampanya hedefinizi paylaşın. Projenize uygun içerik planını birlikte oluşturalım.', name: 'Ad soyad',
    email: 'E-posta', phone: 'Telefon', city: 'Şehir', optional: 'isteğe bağlı', many: 'Birden fazla seçenek işaretleyebilirsin.', kind: 'Hangi tür projelerde yer almak istersin?', kinds: ['Markalar için UGC videosu üretmek', 'Kendi hesabımda kampanya içeriği paylaşmak'],
    kindHint: 'Birini veya her ikisini seçebilirsin. UGC videolarını marka kendi kanallarında kullanır. Influencer kampanyalarında içeriği kendi hesabında paylaşırsın.', social: 'Seni nerede izleyebiliriz?',
    socialHint: 'Bir hesap ya da portfolyo bağlantısı yeterli.', work: 'Portfolyo', moreLinks: 'Başka hesap ekle', other: 'Diğer hesap', portfolioHint: 'Drive klasörü, web sitesi veya beğendiğin bir videon.',
    fields: 'Hangi konularda içerik üretiyorsun?', categories: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'],
    languages: 'Hangi dillerde içerik üretiyorsun?', bio: 'Kısaca kendinden bahset', bioHint: 'En sevdiğin video formatını ve üretmek istediğin içerikleri anlatabilirsin.', adult: '18 yaşından büyüğüm.', company: 'Marka adı', contact: 'Adınız ve soyadınız', need: 'Hangi hizmetlerle ilgileniyorsunuz?',
    needs: ['UGC video üretimi', 'Influencer kampanyası'], needHint: 'UGC videolarını markanızın kanallarında kullanabilirsiniz. Influencer kampanyalarında üretici içeriği kendi hesabında paylaşır. İkisini birden seçebilir veya kararı bize bırakabilirsiniz.', summary: 'Projenizi kısaca anlatın',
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
  meta: { title: 'Yoca Creators | UGC videos and influencer campaigns', description: 'Yoca Creators connects brands with creators who tell product stories in their own way: influencer marketing and UGC production.' },
  nav: { selected: 'Examples', how: 'How we work', services: 'Services', academy: 'Academy', view: 'Behind the camera', contact: 'Contact', apply: 'Apply', brand: 'Get a proposal', join: 'Apply as a creator', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
  concept: 'Concept film · Made with AI',
  hero: { eyebrow: 'Yoca Creators', title: 'UGC and influencer campaigns for your brand', text: 'We develop the idea for your product, choose the creator and run everything from the shoot to publishing.', offer: 'Get a proposal', watch: 'Watch the examples', group: 'Choose an example', about: 'About this film', idea: 'The idea', use: 'Suggested use', made: 'This film and the person in it were made with AI. It does not belong to a client campaign.', real: 'A real shoot. The person in the film has given a recorded permission.' },
  film: { play: 'Play', pause: 'Pause', full: 'Watch full screen', leave: 'Leave full screen', mute: 'Mute', unmute: 'Turn sound on', captions: 'Captions', failed: 'The film could not be loaded.', retry: 'Try again', noSound: 'This picture has no sound', noCaptions: 'This picture has no captions' },
  ideas: { title: 'One product, different ideas', mixed: 'Every video has an idea', text: 'For your campaign too, we settle together what each video shows before anyone films.', watch: 'Watch the film' },
  view: {
    title: 'One moment, two views.', text: 'A window, a phone and someone who knows the light. Good content comes out of a small corner at home.', group: 'Camera angle', behind: 'Behind the camera', ready: 'Ready to publish',
  },
  how: { title: 'How we work', steps: [
    { name: 'Brief', text: 'Together we set the goal, the audience and the key message.' }, { name: 'Match', text: 'We choose the creator who fits the brand’s style and audience.' }, { name: 'Shoot', text: 'The creator turns the product into a video in their own words.' }, { name: 'Approve', text: 'We settle the content, the revisions and the usage rights with the brand.' }, { name: 'Measure', text: 'We analyse the results and plan the next videos around them.' } ] },
  services: { title: 'What does your campaign need?', main: [
    { key: 'ugc', name: 'UGC video production', text: 'A creator tells your product in their own way. We deliver the video for you to use on your brand’s channels.', cta: 'Get a UGC proposal' },
    { key: 'influencer', name: 'Influencer campaign', text: 'We choose creators who fit your audience, and plan the content and the posting calendar on the creator’s account together.', cta: 'Get a campaign proposal' },
  ], both: { name: 'Let’s plan both together', cta: 'Get a proposal for both' }, unsure: { name: 'Not decided yet? Tell us your goal and we will choose the right service together.', cta: 'Ask for a proposal anyway' }, offer: 'What does the proposal settle?', ads: 'The right to use the videos in ads, the period and the channels are set separately in the proposal.', terms: [
    { name: 'Number and format', text: 'How many videos, how long and in which size.' }, { name: 'Where it is posted', text: 'Your account, the creator’s account or both.' }, { name: 'Period of use', text: 'How long you may use the videos.' }, { name: 'Revisions', text: 'Which changes are included.' }, { name: 'Delivery calendar', text: 'Dates for the shoot, approval and delivery.' } ] },
  academy: { title: 'Yoca Creators Academy', text: 'Short guides for creators. Each one has an example and a checklist.', back: 'All guides', reading: ['{m} min read', '{m} min {s} sec read'], apply: 'Now it is your turn', applyText: 'Send us your portfolio so we can get to know you.' },
  creator: { title: 'Are you a creator?', text: 'You can make videos for brands or post campaign content on your own account. Start your application with one social account or a portfolio.', guides: 'Read the Academy guides' },
  footer: { text: 'Where brands meet people who tell it their own way.', explore: 'Explore', yoca: 'Yoca', privacy: 'Privacy' },
  form: {
    unsure: 'I have not decided yet', tip: 'Filming tip', tipText: 'Put the phone on a tripod and take the light from a window. Before you record, check that the label can be read on the screen.', tipLink: 'Read the light and sound guide', tipMade: 'Concept picture · Made with AI',
    applyTitle: 'Show us who you are.', applyText: 'We look at your profile. When a project fits your style, we write to you by email.', briefTitle: 'What do you want to say?', briefText: 'A short summary is enough. We fill in the rest together.',
    name: 'Full name', email: 'Email', phone: 'Phone', city: 'City', optional: 'optional', many: 'You can choose more than one.', kind: 'How would you like to work?', kinds: ['I make UGC', 'I post on my own account'],
    kindHint: 'With UGC the brand uses the video and your follower count does not matter. In an influencer campaign you post on your own account. You can choose both.', social: 'Where can we watch you?',
    socialHint: 'One account or a portfolio link is enough.', work: 'Portfolio', moreLinks: 'Add another account', other: 'Another account', portfolioHint: 'A Drive folder, a website or one video you like.',
    fields: 'What do you make content about?', categories: ['Beauty', 'Skincare', 'Fashion', 'Fitness', 'Travel', 'Lifestyle', 'Food', 'Technology', 'Gaming', 'Automotive', 'Home', 'Entertainment', 'Pets'],
    languages: 'Which languages do you film in?', bio: 'Short bio', bioHint: 'Who are you and what do you film?', adult: 'I am 18 or older.', company: 'Brand', contact: 'Contact person', need: 'Which service do you want?',
    needs: ['UGC video production', 'Influencer campaign'], needHint: 'With UGC you use the video yourself. In an influencer campaign the creator posts it on their own account. You can choose both or decide later.',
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
  meta: { title: 'Yoca Creators | UGC videoları və influencer kampaniyaları', description: 'Yoca Creators brendləri məhsullarını öz tərzində danışan kreatorlarla görüşdürür: influencer marketinqi və UGC istehsalı.' },
  nav: { selected: 'Nümunələr', how: 'Necə işləyirik?', services: 'Xidmətlər', academy: 'Akademiya', view: 'Kamera arxası', contact: 'Əlaqə', apply: 'Müraciət et', brand: 'Təklif al', join: 'Kreator kimi müraciət et', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', language: 'Dil seç' },
  concept: 'Konsept film · Süni intellekt',
  hero: { eyebrow: 'Yoca Creators', title: 'Brendin üçün UGC və influencer kampaniyaları', text: 'Məhsulun üçün ideyanı hazırlayır, kreatoru seçir və prosesi çəkilişdən yayıma qədər idarə edirik.', offer: 'Təklif al', watch: 'Nümunələrə bax', group: 'Nümunə seç', about: 'Film haqqında', idea: 'İdeya', use: 'Tövsiyə olunan istifadə', made: 'Bu film və içindəki insan süni intellektlə yaradılıb. Heç bir müştəri kampaniyasına aid deyil.', real: 'Real çəkiliş. Filmdəki insanın istifadə icazəsi qeydə alınıb.' },
  film: { play: 'Oynat', pause: 'Dayandır', full: 'Tam ekranda izlə', leave: 'Tam ekrandan çıx', mute: 'Səsi bağla', unmute: 'Səsi aç', captions: 'Altyazı', failed: 'Film yüklənmədi.', retry: 'Yenidən cəhd et', noSound: 'Bu görüntüdə səs yoxdur', noCaptions: 'Bu görüntüdə altyazı yoxdur' },
  ideas: { title: 'Eyni məhsul, fərqli ideyalar', mixed: 'Hər videonun bir ideyası var', text: 'Kampaniyanda da hər videonun nəyi göstərəcəyini çəkilişdən əvvəl birlikdə müəyyən edirik.', watch: 'Filmə bax' },
  view: {
    title: 'Eyni an, iki baxış.', text: 'Bir pəncərə, bir telefon və işığı tanıyan biri. Yaxşı məzmun evin kiçik bir küncündən çıxır.', group: 'Kamera bucağı', behind: 'Kamera arxası', ready: 'Yayıma hazır',
  },
  how: { title: 'Necə işləyirik?', steps: [
    { name: 'Brif', text: 'Məqsədi, auditoriyanı və əsas mesajı birlikdə müəyyən edirik.' }, { name: 'Uyğunlaşdırma', text: 'Brendin tərzinə və hədəf auditoriyasına uyğun kreatoru seçirik.' }, { name: 'Çəkiliş', text: 'Kreator məhsulu öz dilində videoya çevirir.' }, { name: 'Təsdiq', text: 'Məzmunu, düzəlişləri və istifadə hüquqlarını brendlə dəqiqləşdiririk.' }, { name: 'Ölçmə', text: 'Nəticələri təhlil edir, növbəti məzmunu bu məlumatlara görə planlayırıq.' } ] },
  services: { title: 'Kampaniyan üçün nəyə ehtiyacın var?', main: [
    { key: 'ugc', name: 'UGC video istehsalı', text: 'Kreator məhsulunu öz tərzində danışır. Videonu brendinin kanallarında istifadə etməyin üçün təhvil veririk.', cta: 'UGC üçün təklif al' },
    { key: 'influencer', name: 'Influencer kampaniyası', text: 'Hədəf auditoriyana uyğun kreatorları seçir, məzmunu və kreatorun hesabındakı paylaşım təqvimini birlikdə planlayırıq.', cta: 'Kampaniya üçün təklif al' },
  ], both: { name: 'İkisini birlikdə planlayaq', cta: 'İki xidmət üçün təklif al' }, unsure: { name: 'Hələ qərar verməmisən? Məqsədini yaz, uyğun xidməti birlikdə seçək.', cta: 'Qərar vermədən təklif istə' }, offer: 'Təklifdə nələr dəqiqləşir?', ads: 'Reklamda istifadə hüququ, müddət və kanallar təklifdə ayrıca müəyyən edilir.', terms: [
    { name: 'Video sayı və formatı', text: 'Neçə video, hansı müddət və ölçüdə.' }, { name: 'Yayım kanalı', text: 'Sənin hesabın, kreatorun hesabı və ya ikisi.' }, { name: 'İstifadə müddəti', text: 'Videoları nə qədər istifadə edə biləcəyin.' }, { name: 'Düzəlişlər', text: 'Hansı dəyişikliklərin daxil olduğu.' }, { name: 'Təhvil təqvimi', text: 'Çəkiliş, təsdiq və təhvil tarixləri.' } ] },
  academy: { title: 'Yoca Creators Akademiyası', text: 'Kreatorlar üçün qısa bələdçilər. Hər birində nümunə və yoxlama siyahısı var.', back: 'Bütün bələdçilər', reading: ['{m} dəq oxu', '{m} dəq {s} san oxu'], apply: 'İndi növbə səndədir', applyText: 'Portfolionu göndər, səni tanıyaq.' },
  creator: { title: 'Məzmun yaradırsan?', text: 'Brendlərə video hazırlaya və ya öz hesabında kampaniya məzmunu paylaşa bilərsən. Müraciətinə bir sosial media hesabı və ya portfolio əlavə edərək başla.', guides: 'Akademiya bələdçilərinə bax' },
  footer: { text: 'Brendlər və öz səsi ilə danışanlar burada görüşür.', explore: 'Kəşf et', yoca: 'Yoca', privacy: 'Məxfilik' },
  form: {
    unsure: 'Hələ qərar verməmişəm', tip: 'Çəkiliş məsləhəti', tipText: 'Telefonu üçayağa qoy, işığı pəncərədən al. Çəkilişə başlamazdan əvvəl məhsulun etiketinin ekranda oxunduğunu yoxla.', tipLink: 'İşıq və səs bələdçisini oxu', tipMade: 'Konsept şəkil · Süni intellekt',
    applyTitle: 'Bizə özünü göstər.', applyText: 'Profilinə baxırıq. Məzmun tərzinə uyğun layihə olanda sənə e-poçtla yazırıq.', briefTitle: 'Nəyi danışmaq istəyirsən?', briefText: 'Qısa məlumat kifayətdir. Qalanını birlikdə tamamlayarıq.',
    name: 'Ad və soyad', email: 'E-poçt', phone: 'Telefon', city: 'Şəhər', optional: 'istəyə bağlı', many: 'Bir neçəsini seçə bilərsən.', kind: 'Necə işləmək istəyirsən?', kinds: ['UGC hazırlayıram', 'Öz hesabımda paylaşıram'],
    kindHint: 'UGC-də videonu brend istifadə edir, izləyici sayın önəmli deyil. Influencer kampaniyasında öz hesabında paylaşırsan. Hər ikisini seçə bilərsən.', social: 'Səni harada izləyə bilərik?',
    socialHint: 'Bir hesab və ya portfolio linki kifayətdir.', work: 'Portfolio', moreLinks: 'Başqa hesab əlavə et', other: 'Digər hesab', portfolioHint: 'Drive qovluğu, sayt və ya bəyəndiyin bir videon.',
    fields: 'Hansı mövzularda məzmun hazırlayırsan?', categories: ['Gözəllik', 'Dəriyə qulluq', 'Moda', 'Fitnes', 'Səyahət', 'Həyat tərzi', 'Yemək', 'Texnologiya', 'Oyun', 'Avtomobil', 'Ev', 'Əyləncə', 'Ev heyvanı'],
    languages: 'Hansı dillərdə çəkirsən?', bio: 'Qısa bioqrafiya', bioHint: 'Kimsən, nə çəkirsən?', adult: '18 yaşım tamam olub.', company: 'Brend', contact: 'Əlaqədar şəxs', need: 'Hansı xidməti istəyirsən?',
    needs: ['UGC video istehsalı', 'Influencer kampaniyası'], needHint: 'UGC-də videonu sən istifadə edirsən. Influencer kampaniyasında kreator onu öz hesabında paylaşır. Hər ikisini seçə və ya sonra qərar verə bilərsən.', summary: 'Layihəni qısaca danış',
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
  meta: { title: 'Yoca Creators | فيديوهات UGC وحملات المؤثرين', description: 'تجمع Yoca Creators العلامات بصنّاع محتوى يروون قصص المنتجات بأسلوبهم: تسويق المؤثرين وإنتاج UGC.' },
  nav: { selected: 'أمثلة', how: 'كيف نعمل؟', services: 'الخدمات', academy: 'الأكاديمية', view: 'خلف الكاميرا', contact: 'تواصل', apply: 'قدّم الآن', brand: 'اطلب عرضًا', join: 'قدّم كصانع محتوى', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اختر اللغة' },
  concept: 'فيلم تصوّري · ذكاء اصطناعي',
  hero: { eyebrow: 'Yoca Creators', title: 'حملات UGC ومؤثرين لعلامتك', text: 'نطوّر فكرة منتجك، ونختار صانع المحتوى، وندير العمل من التصوير إلى النشر.', offer: 'اطلب عرضًا', watch: 'شاهد الأمثلة', group: 'اختر مثالًا', about: 'عن هذا الفيلم', idea: 'الفكرة', use: 'الاستخدام المقترح', made: 'أُنشئ هذا الفيلم والشخص الظاهر فيه بالذكاء الاصطناعي، ولا يعود إلى حملة لأي عميل.', real: 'تصوير حقيقي. إذن استخدام الشخص الظاهر في الفيلم مسجّل لدينا.' },
  film: { play: 'تشغيل', pause: 'إيقاف مؤقت', full: 'شاهد بملء الشاشة', leave: 'الخروج من ملء الشاشة', mute: 'كتم الصوت', unmute: 'تشغيل الصوت', captions: 'الترجمة', failed: 'تعذّر تحميل الفيلم.', retry: 'حاول مجددًا', noSound: 'لا صوت في هذه اللقطة', noCaptions: 'لا ترجمة في هذه اللقطة' },
  ideas: { title: 'منتج واحد، أفكار مختلفة', mixed: 'لكل فيديو فكرة', text: 'في حملتك أيضًا نحدّد معًا ما سيُظهره كل فيديو قبل التصوير.', watch: 'شاهد الفيلم' },
  view: {
    title: 'لحظة واحدة، نظرتان.', text: 'نافذة وهاتف وشخص يعرف الضوء. المحتوى الجيد يخرج من ركن صغير في المنزل.', group: 'زاوية الكاميرا', behind: 'خلف الكاميرا', ready: 'جاهز للنشر',
  },
  how: { title: 'كيف نعمل؟', steps: [
    { name: 'الموجز', text: 'نحدّد معًا الهدف والجمهور والرسالة الأساسية.' }, { name: 'المطابقة', text: 'نختار صانع المحتوى الأنسب لأسلوب العلامة وجمهورها.' }, { name: 'التصوير', text: 'يحوّل صانع المحتوى المنتج إلى فيديو بأسلوبه الخاص.' }, { name: 'الموافقة', text: 'نتّفق مع العلامة على المحتوى والتعديلات وحقوق الاستخدام.' }, { name: 'القياس', text: 'نحلّل الأداء ونخطّط للمحتوى التالي بناءً على هذه البيانات.' } ] },
  services: { title: 'ماذا تحتاج حملتك؟', main: [
    { key: 'ugc', name: 'إنتاج فيديوهات UGC', text: 'يقدّم صانع المحتوى منتجك بأسلوبه، ونسلّمك الفيديو لتستخدمه في قنوات علامتك.', cta: 'اطلب عرضًا لـ UGC' },
    { key: 'influencer', name: 'حملة مؤثرين', text: 'نختار صنّاع محتوى يناسبون جمهورك، ونخطّط معًا للمحتوى ولجدول النشر في حساب الصانع.', cta: 'اطلب عرضًا للحملة' },
  ], both: { name: 'لنخطّط للاثنين معًا', cta: 'اطلب عرضًا للخدمتين' }, unsure: { name: 'لم تقرّر بعد؟ اكتب لنا هدفك ونختار الخدمة المناسبة معًا.', cta: 'اطلب عرضًا قبل أن تقرّر' }, offer: 'ماذا يوضّح العرض؟', ads: 'حقّ الاستخدام في الإعلانات والمدة والقنوات تُحدَّد في العرض على حدة.', terms: [
    { name: 'عدد الفيديوهات وصيغتها', text: 'كم فيديو وبأي مدة ومقاس.' }, { name: 'قناة النشر', text: 'حسابك أو حساب الصانع أو كلاهما.' }, { name: 'مدة الاستخدام', text: 'إلى متى يمكنك استخدام الفيديوهات.' }, { name: 'نطاق التعديلات', text: 'ما التغييرات المشمولة.' }, { name: 'جدول التسليم', text: 'مواعيد التصوير والموافقة والتسليم.' } ] },
  academy: { title: 'أكاديمية Yoca Creators', text: 'أدلة قصيرة لصنّاع المحتوى، في كل منها مثال وقائمة تحقق.', back: 'كل الأدلة', reading: ['{m} د قراءة', '{m} د {s} ث قراءة'], apply: 'الآن دورك', applyText: 'أرسل أعمالك لنتعرّف إليك.' },
  creator: { title: 'هل تصنع محتوى؟', text: 'يمكنك إعداد فيديوهات للعلامات أو نشر محتوى الحملات في حسابك. ابدأ طلبك بإضافة حساب واحد أو ملف أعمال.', guides: 'تصفّح أدلة الأكاديمية' },
  footer: { text: 'هنا تلتقي العلامات بمن يروي بأسلوبه.', explore: 'استكشف', yoca: 'Yoca', privacy: 'الخصوصية' },
  form: {
    unsure: 'لم أقرّر بعد', tip: 'نصيحة للتصوير', tipText: 'ضع الهاتف على حامل واجعل الضوء من النافذة. قبل التسجيل تأكّد أن ملصق المنتج مقروء على الشاشة.', tipLink: 'اقرأ دليل الضوء والصوت', tipMade: 'صورة تصوّرية · ذكاء اصطناعي',
    applyTitle: 'عرّفنا بنفسك.', applyText: 'نطّلع على ملفك. وعندما يناسب مشروعٌ أسلوبك نراسلك عبر البريد الإلكتروني.', briefTitle: 'ماذا تريد أن تروي؟', briefText: 'يكفي ملخص قصير ونكمل الباقي معًا.', name: 'الاسم الكامل', email: 'البريد الإلكتروني',
    phone: 'الهاتف', city: 'المدينة', optional: 'اختياري', many: 'يمكنك اختيار أكثر من واحد.', kind: 'كيف تودّ العمل؟', kinds: ['أنتج محتوى UGC', 'أنشر في حسابي'],
    kindHint: 'في UGC تستخدم العلامة الفيديو ولا يهم عدد متابعيك. وفي حملات المؤثرين تنشر في حسابك. يمكنك اختيار الاثنين.', social: 'أين يمكننا مشاهدتك؟',
    socialHint: 'يكفي حساب واحد أو رابط لأعمالك.', work: 'ملف الأعمال', moreLinks: 'أضف حسابًا آخر', other: 'حساب آخر', portfolioHint: 'مجلد Drive أو موقع أو فيديو تحبه.', fields: 'عن ماذا تصنع المحتوى؟',
    categories: ['الجمال', 'العناية بالبشرة', 'الأزياء', 'اللياقة', 'السفر', 'نمط الحياة', 'الطعام', 'التقنية', 'الألعاب', 'السيارات', 'المنزل', 'الترفيه', 'الحيوانات الأليفة'], languages: 'بأي لغات تصوّر؟', bio: 'نبذة قصيرة',
    bioHint: 'من أنت وماذا تصوّر؟', adult: 'عمري 18 عامًا أو أكثر.', company: 'العلامة', contact: 'الشخص المسؤول', need: 'أي خدمة تريد؟', needs: ['إنتاج فيديوهات UGC', 'حملة مؤثرين'],
    needHint: 'في UGC تستخدم أنت الفيديو. وفي حملات المؤثرين ينشره الصانع في حسابه. يمكنك اختيار الاثنين أو القرار لاحقًا.', summary: 'حدّثنا بإيجاز عن المشروع', summaryHint: 'ما المنتج، وماذا تنتظر من هذه الحملة؟', more: 'أضف تفاصيل أخرى',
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
