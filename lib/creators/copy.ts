import type { Locale } from '@/types';
import type { Service } from '@/lib/creators/request';

/**
 * Yoca Creators — words of the public site (V8: influencer and PR agency).
 * Lists keep the order of the codes in lib/creators/request.ts in every
 * language. Voice: brand areas address a company, creator areas one person.
 */
interface Question { q: string; a: string }
export interface CreatorsCopy {
  meta: { title: string; description: string };
  nav: { brands: string; creators: string; services: string; projects: string; academy: string; contact: string; /** The two ways in, everywhere the same words. */ brand: string; apply: string; back: string; menu: string; close: string; language: string };
  /** Under every picture made with AI. */
  concept: string;
  hero: { eyebrow: string; /** Lines of the title. */ title: string[]; text: string };
  /** The contact sheet below the first screen; launch is the opening scene itself. */
  sheet: { label: string; influencer: string; launch: string; pr: string };
  services: { title: string; main: Array<{ key: Service; name: string; text: string; scope: string[]; /** What it does not promise, or what is settled apart. */ note?: string }>; includes: string; cta: string; unsure: string; unsureCta: string };
  works: { title: string };
  creator: { title: string; text: string; guides: string };
  closing: { brand: string; brandText: string; creator: string; creatorText: string };
  academy: { title: string; text: string; back: string; /** {m} minutes, {s} seconds */ reading: [string, string]; apply: string; applyText: string };
  footer: { text: string; explore: string; yoca: string; privacy: string };
  form: {
    brand: { title: string; text: string; faq: Question[]; steps: string[]; done: string; already: string; send: string; many: string; errName: string; errEmail: string; errChoice: string; errSend: string; errMany: string; errSpam: string; errPreview: string };
    creator: { title: string; text: string; faq: Question[]; steps: string[]; done: string; already: string; send: string; many: string; errName: string; errEmail: string; errChoice: string; errSend: string; errMany: string; errSpam: string; errPreview: string };
  } & Record<'name' | 'contact' | 'company' | 'email' | 'phone' | 'city' | 'optional' | 'need' | 'unsure' | 'summary' | 'summaryHint' | 'budget' | 'date' | 'site' | 'social' | 'socialHint' | 'work' | 'other' | 'portfolioHint' | 'fields' | 'interest' | 'more' | 'mediakit' | 'mediakitHint' | 'accounts' | 'languages' | 'bio' | 'bioHint' | 'adult' | 'faq' | 'next' | 'again' | 'sending' | 'errLink' | 'errKit' | 'errAdult' | 'errCompany' | 'errSummary', string>
    & Record<'interests' | 'categories' | 'budgets', string[]>;
}

const tr: CreatorsCopy = {
  meta: { title: 'Yoca Creators | Influencer ve PR Ajansı', description: 'Markalarla içerik üreticilerini kampanyalarda, lansmanlarda ve etkinliklerde buluşturan influencer ve PR ajansı.' },
  nav: { brands: 'Markalar', creators: 'Influencer’lar', services: 'Hizmetler', projects: 'Projeler', academy: 'Akademi', contact: 'İletişim', brand: 'Marka başvurusu', apply: 'Influencer başvurusu', back: 'Yoca’ya dön', menu: 'Menüyü aç', close: 'Menüyü kapat', language: 'Dil seç' },
  concept: 'Konsept görsel · Yapay zekâ',
  hero: { eyebrow: 'Yoca Creators', title: ['Influencer', '& PR Ajansı'], text: 'Markalarla içerik üreticilerini kampanyalarda, lansmanlarda ve etkinliklerde buluşturuyoruz.' },
  sheet: { label: 'Neler yapıyoruz?', influencer: 'Kampanya', launch: 'Lansman', pr: 'PR gönderimi' },
  services: { title: 'Ne planlıyorsunuz?', main: [
    { key: 'influencer', name: 'Influencer kampanyaları', text: 'Markanıza uygun içerik üreticileri, yaratıcı fikir ve yayın planı tek bir kampanyada birleşir. Seçimden yayına ve kampanya raporuna kadar süreci Yoca yönetir.', scope: ['İçerik üreticisi seçimi', 'Yaratıcı fikir', 'Yayın planı', 'Raporlama'] },
    { key: 'pr', name: 'PR ve ürün gönderimi', text: 'Ürününüz, açılmayı bekleyen bir kutuyla doğru kişilere ulaşır. Hedef listeyi, kutu fikrini, gönderimi ve paylaşım takibini Yoca yürütür.', scope: ['Hedef liste', 'Kutu fikri', 'Gönderim koordinasyonu', 'Paylaşım takibi'], note: 'Gönderiyi alan kişi, paylaşım yapıp yapmayacağına kendisi karar verir.' },
    { key: 'launch', name: 'Lansman ve etkinlik iletişimi', text: 'Etkinliğinize uygun bir davetli listesi ve paylaşıma hazır etkinlik içerikleri elde edersiniz. Davetleri, katılım takibini ve çekimi Yoca koordine eder.', scope: ['Davetli seçimi', 'Katılım takibi', 'Etkinlik içerikleri'] },
    { key: 'ambassador', name: 'Marka elçiliği', text: 'Markanızı tek bir paylaşımla değil, dönem boyunca anlatan içerik üreticileriyle çalışırsınız. Marka uyumunu, dönemsel içerik planını ve çalışma modelini Yoca hazırlar.', scope: ['Marka uyumu', 'Dönemsel içerik planı', 'Uzun vadeli çalışma modeli'] },
    { key: 'ugc', name: 'UGC ve içerik prodüksiyonu', text: 'Markanızın kanalları için çekilmiş, kurgulanmış ve istediğiniz formatlarda hazırlanmış videolar teslim alırsınız. Fikirden kurguya kadar üretimi Yoca yönetir.', scope: ['Çekim', 'Kurgu', 'Teslim formatları'], note: 'Reklamda kullanım hakkı ve süresi teklifte ayrıca belirlenir.' },
    { key: 'digitalpr', name: 'Dijital PR', text: 'Markanızın anlatmaya değer haberi için bir haber açısı ve ilgili yayınların listesi hazırlanır. Medya iletişimini Yoca yürütür.', scope: ['Haber açısı', 'İlgili yayınlar', 'Medya iletişimi'], note: 'Haberin yayımlanıp yayımlanmayacağına yayın karar verir.' },
  ], includes: 'Kapsam', cta: 'Bu hizmet için başvurun', unsure: 'Henüz karar vermediniz mi? Hedefinizi yazın, uygun hizmeti birlikte seçelim.', unsureCta: 'Karar vermeden başvurun' },
  works: { title: 'Projeler' },
  creator: { title: 'İçerik üretiyorsan tanışalım', text: 'Kampanyalar, PR gönderimleri, etkinlik davetleri, marka elçiliği ve UGC projeleri için başvurabilirsin. UGC için takipçi sayın önemli değil.', guides: 'Akademi rehberlerine göz at' },
  closing: { brand: 'Markanız için konuşalım', brandText: 'Kampanya, ürün gönderimi, lansman ya da içerik üretimi. Kısa bir özet yeterli.', creator: 'Bize kendini tanıt', creatorText: 'Bir profil ya da portfolyo bağlantısı ve birkaç bilgi yeterli.' },
  academy: { title: 'Yoca Creators Akademi', text: 'İlk portfolyonu hazırlamaktan çekim planı oluşturmaya kadar her adım için örnekler ve kontrol listeleri.', back: 'Tüm rehberler', reading: ['{m} dk okuma', '{m} dk {s} sn okuma'], apply: 'Seni de tanıyalım', applyText: 'Profilini ve sevdiğin bir içeriği paylaş. Sana uygun bir proje olduğunda ekibimiz seninle iletişime geçsin.' },
  footer: { text: 'Yoca Creators, Yoca’nın influencer ve PR ajansıdır.', explore: 'Keşfet', yoca: 'Yoca', privacy: 'Gizlilik' },
  form: {
    brand: {
      title: 'Ne planlıyorsunuz?', text: 'Hizmeti seçin ve projenizi birkaç cümleyle anlatın. Ekibimiz e-posta adresinizden size ulaşsın.', send: 'Başvuruyu gönder', many: 'Birden fazla seçebilirsiniz.',
      done: 'Başvurunuzu aldık.', already: 'Bu başvuruyu daha önce aldık.', steps: ['Ekibimiz yazdıklarınızı inceler.', 'E-posta adresinizden size ulaşır, eksik kalanları sorar.', 'İhtiyaç netleşince kapsamı ve fiyatı içeren bir teklif hazırlarız.'],
      faq: [
        { q: 'Başvurudan sonra ne olur?', a: 'Ekibimiz yazdıklarınızı okur ve size e-postayla ulaşır. İhtiyacı birlikte netleştirdikten sonra kapsamı ve fiyatı içeren bir teklif hazırlarız.' },
        { q: 'Hangi hizmeti seçeceğimizi bilmiyorsak?', a: '“Henüz karar vermedim” seçeneğini işaretleyin ve hedefinizi yazın. Uygun hizmeti birlikte seçeriz.' },
        { q: 'Ürün gönderdiğimiz herkes paylaşım yapar mı?', a: 'Hayır. Hediye gönderimi paylaşım zorunluluğu doğurmaz. Belirli paylaşımlar istiyorsanız bunu ücretli kampanya olarak ayrıca planlarız.' },
        { q: 'Videoları reklamlarımızda kullanabilir miyiz?', a: 'Reklam kullanım hakkı, süresi ve mecraları teklifte ayrıca belirlenir.' },
      ],
      errName: 'Adınızı ve soyadınızı yazın.', errEmail: 'Geçerli bir e-posta adresi yazın.', errChoice: 'En az bir seçenek işaretleyin.', errSend: 'Başvurunuz kaydedilemedi. Bilgileriniz formda duruyor. Lütfen tekrar deneyin.', errMany: 'Kısa sürede çok fazla gönderim oldu. Bilgileriniz formda duruyor. Bir saat sonra tekrar deneyin.', errSpam: 'Gönderim otomatik görünüyor. Birkaç saniye bekleyip tekrar deneyin.', errPreview: 'Bu önizlemede başvuru kaydı kapalı.',
    },
    creator: {
      title: 'Seni ve ürettiğin içerikleri tanıyalım.', text: 'Profilini ve sevdiğin bir içeriği paylaş. Sana uygun bir proje olduğunda ekibimiz seninle iletişime geçsin.', send: 'Başvurumu gönder', many: 'Birden fazla seçebilirsin.',
      done: 'Başvurunu aldık.', already: 'Bu başvuruyu daha önce aldık.', steps: ['Ekibimiz profilini ve içeriklerini inceler.', 'Sana uygun bir proje olduğunda e-posta adresinden yazarız.', 'Ayrıntıları gördükten sonra katılıp katılmayacağına sen karar verirsin.'],
      faq: [
        { q: 'Kaç takipçim olmalı?', a: 'Alt sınır yok. UGC projelerinde videoyu marka kendi kanallarında kullanır, takipçi sayına bakmayız.' },
        { q: 'Başvurunca bir projeye kesin katılır mıyım?', a: 'Hayır. Başvuru; temsil, ürün gönderimi ya da ücretli proje sözü vermez. Profiline uygun bir proje olduğunda sana yazarız.' },
        { q: 'Hangi bağlantıyı paylaşmalıyım?', a: 'İçeriklerini en iyi gösteren bağlantı yeterli: bir sosyal medya hesabı, portfolyo ya da tek bir video.' },
        { q: 'Ev adresimi yazmam gerekir mi?', a: 'Hayır. Adresini yalnızca kabul ettiğin bir ürün gönderimi olduğunda isteriz.' },
      ],
      errName: 'Adını ve soyadını yaz.', errEmail: 'Geçerli bir e-posta adresi yaz.', errChoice: 'En az bir seçenek işaretle.', errSend: 'Başvurun kaydedilemedi. Bilgilerin formda duruyor. Lütfen tekrar dene.', errMany: 'Kısa sürede çok fazla gönderim oldu. Bilgilerin formda duruyor. Bir saat sonra tekrar dene.', errSpam: 'Gönderim otomatik görünüyor. Birkaç saniye bekleyip tekrar dene.', errPreview: 'Bu önizlemede başvuru kaydı kapalı.',
    },
    name: 'Ad soyad', contact: 'Adınız ve soyadınız', company: 'Marka', email: 'E-posta', phone: 'Telefon', city: 'Şehir', optional: 'isteğe bağlı', need: 'Hizmet', unsure: 'Henüz karar vermedim', summary: 'Projenizi kısaca anlatın', summaryHint: 'Örneğin: Yeni kahve serimizi eylülde tanıtacağız, 20 kişiye ürün göndermek istiyoruz.',
    budget: 'Bütçe aralığı', budgets: ['Henüz belli değil', '1.000 € altı', '1.000–3.000 €', '3.000–10.000 €', '10.000 € üstü'], date: 'Hedef tarih', site: 'Web sitesi',
    social: 'Sosyal profil veya portfolyo', socialHint: 'Bir bağlantı yeterli.', work: 'Portfolyo', other: 'Diğer hesap', portfolioHint: 'Drive klasörü, web sitesi veya sevdiğin bir video.', fields: 'Hangi konularda içerik üretiyorsun?', categories: ['Güzellik', 'Cilt bakımı', 'Moda', 'Fitness', 'Seyahat', 'Yaşam', 'Yemek', 'Teknoloji', 'Oyun', 'Otomobil', 'Ev', 'Eğlence', 'Evcil hayvan'],
    interest: 'Nelerle ilgileniyorsun?', interests: ['Kampanya', 'PR gönderimi', 'Etkinlik daveti', 'Marka elçiliği', 'UGC'], more: 'Eklemek istersen', mediakit: 'Medya kiti bağlantısı', mediakitHint: 'Drive, Notion veya web sitesi bağlantısı.', accounts: 'Ek hesaplar', languages: 'İçerik ürettiğin diller', bio: 'Kısaca kendinden bahset', bioHint: 'En sevdiğin video formatını ve üretmek istediğin içerikleri anlatabilirsin.', adult: '18 yaşından büyüğüm.',
    faq: 'Sık sorulanlar', next: 'Bundan sonra', again: 'Yoca Creators’a dön', sending: 'Gönderiliyor', errLink: 'Bir sosyal profil veya portfolyo bağlantısı ekle.', errKit: 'Medya kiti için bir bağlantı yaz ya da alanı boş bırak.', errAdult: 'Başvurmak için 18 yaşından büyük olman gerekiyor.', errCompany: 'Marka adını yazın.', errSummary: 'Projenizi bir iki cümleyle anlatın.',
  },
};

const en: CreatorsCopy = {
  meta: { title: 'Yoca Creators | Influencer & PR Agency', description: 'The influencer and PR agency that brings brands and creators together in campaigns, launches and events.' },
  nav: { brands: 'Brands', creators: 'Influencers', services: 'Services', projects: 'Projects', academy: 'Academy', contact: 'Contact', brand: 'Apply as a brand', apply: 'Apply as an influencer', back: 'Back to Yoca', menu: 'Open menu', close: 'Close menu', language: 'Choose language' },
  concept: 'Concept picture · Made with AI',
  hero: { eyebrow: 'Yoca Creators', title: ['Influencer', '& PR Agency'], text: 'We bring brands and creators together in campaigns, launches and events.' },
  sheet: { label: 'What we do', influencer: 'Campaign', launch: 'Launch', pr: 'PR mailing' },
  services: { title: 'What are you planning?', main: [
    { key: 'influencer', name: 'Influencer campaigns', text: 'Creators who suit your brand, the idea and the posting plan come together in one campaign. Yoca runs it from the selection to the final report.', scope: ['Creator selection', 'Creative idea', 'Posting plan', 'Reporting'] },
    { key: 'pr', name: 'PR and product mailings', text: 'Your product reaches the right people in a box that asks to be opened. Yoca takes care of the list, the box, the shipping and the follow-up.', scope: ['Target list', 'Box concept', 'Shipping coordination', 'Post tracking'], note: 'Whoever receives a gift decides freely whether to post about it.' },
    { key: 'launch', name: 'Launch and event communication', text: 'You get a guest list that fits the evening and event content that is ready to post. Yoca coordinates the invitations, the attendance and the shoot.', scope: ['Guest selection', 'Attendance tracking', 'Event content'] },
    { key: 'ambassador', name: 'Brand ambassadors', text: 'You work with creators who speak for your brand over a season, not in a single post. Yoca prepares the match, the seasonal content plan and the working model.', scope: ['Brand fit', 'Seasonal content plan', 'Long-term working model'] },
    { key: 'ugc', name: 'UGC and content production', text: 'You receive videos filmed and edited for your own channels, in the formats you need. Yoca runs the production from the idea to the edit.', scope: ['Filming', 'Editing', 'Delivery formats'], note: 'The right to use them in ads, and for how long, is settled separately in the proposal.' },
    { key: 'digitalpr', name: 'Digital PR', text: 'You get an angle for the story worth telling and a list of the publications it suits. Yoca handles the contact with the media.', scope: ['Story angle', 'Relevant publications', 'Media relations'], note: 'Whether a story runs is always the decision of the publication.' },
  ], includes: 'Included', cta: 'Apply for this service', unsure: 'Not decided yet? Tell us your goal and we will choose the right service together.', unsureCta: 'Apply without deciding' },
  works: { title: 'Projects' },
  creator: { title: 'Do you make content? Let’s meet', text: 'Apply for campaigns, PR mailings, event invitations, ambassador roles and UGC projects. For UGC your follower count does not matter.', guides: 'Read the Academy guides' },
  closing: { brand: 'Let’s talk about your brand', brandText: 'A campaign, a mailing, a launch or content production. A short summary is enough.', creator: 'Introduce yourself', creatorText: 'A link to one profile or a portfolio and a few details are enough.' },
  academy: { title: 'Yoca Creators Academy', text: 'Short guides for creators. Each one has an example and a checklist.', back: 'All guides', reading: ['{m} min read', '{m} min {s} sec read'], apply: 'We would like to know you', applyText: 'Share your profile and a piece of content you love. When a project suits you, our team will get in touch.' },
  footer: { text: 'Yoca Creators is the influencer and PR agency of Yoca.', explore: 'Explore', yoca: 'Yoca', privacy: 'Privacy' },
  form: {
    brand: {
      title: 'What are you planning?', text: 'Choose the service and describe your project in a few sentences. Our team will reach you by email.', send: 'Send application', many: 'You can choose more than one.',
      done: 'We have your application.', already: 'We already have this application.', steps: ['Our team reads what you wrote.', 'We contact you by email and ask about anything that is missing.', 'Once the need is clear, we prepare a proposal with the scope and the price.'],
      faq: [
        { q: 'What happens after I apply?', a: 'Our team reads your application and writes to you by email. Once we have settled the need together, we prepare a proposal with the scope and the price.' },
        { q: 'What if we do not know which service to choose?', a: 'Pick “I have not decided yet” and describe your goal. We will choose the right service together.' },
        { q: 'Will everyone who receives a product post about it?', a: 'No. A gift does not oblige anyone to post. If you want specific posts, we plan them separately as a paid campaign.' },
        { q: 'Can we use the videos in our ads?', a: 'The right to use them in ads, the period and the channels are settled separately in the proposal.' },
      ],
      errName: 'Write your name.', errEmail: 'Write a valid email address.', errChoice: 'Choose at least one.', errSend: 'Your application could not be saved. What you wrote is still here. Please try again.', errMany: 'Too many entries in a short time. What you wrote is still here. Please try again in an hour.', errSpam: 'This looks automated. Please wait a few seconds and try again.', errPreview: 'Applications are not stored on this preview.',
    },
    creator: {
      title: 'Let us get to know you and your work.', text: 'Share your profile and a piece of content you love. When a project suits you, our team will get in touch.', send: 'Send my application', many: 'You can choose more than one.',
      done: 'We have your application.', already: 'We already have this application.', steps: ['Our team looks at your profile and your content.', 'When a project suits you, we write to your email address.', 'You see the details first and decide whether to join.'],
      faq: [
        { q: 'How many followers do I need?', a: 'There is no minimum. In UGC projects the brand uses the video on its own channels, so we do not look at your follower count.' },
        { q: 'Does applying mean I get a project?', a: 'No. An application is not a promise of representation, products or paid work. We write to you when a project suits your profile.' },
        { q: 'Which link should I share?', a: 'The one that shows your content best: a social account, a portfolio or a single video.' },
        { q: 'Do I have to give my home address?', a: 'No. We ask for it only when there is a mailing you have accepted.' },
      ],
      errName: 'Write your name.', errEmail: 'Write a valid email address.', errChoice: 'Choose at least one.', errSend: 'Your application could not be saved. What you wrote is still here. Please try again.', errMany: 'Too many entries in a short time. What you wrote is still here. Please try again in an hour.', errSpam: 'This looks automated. Please wait a few seconds and try again.', errPreview: 'Applications are not stored on this preview.',
    },
    name: 'Full name', contact: 'Your name', company: 'Brand', email: 'Email', phone: 'Phone', city: 'City', optional: 'optional', need: 'Service', unsure: 'I have not decided yet', summary: 'Describe your project briefly', summaryHint: 'For example: we launch a new coffee range in September and want to send it to 20 people.',
    budget: 'Budget range', budgets: ['Not decided yet', 'Under €1,000', '€1,000–3,000', '€3,000–10,000', 'Over €10,000'], date: 'Target date', site: 'Website',
    social: 'Social profile or portfolio', socialHint: 'One link is enough.', work: 'Portfolio', other: 'Another account', portfolioHint: 'A Drive folder, a website or a video you love.', fields: 'What do you make content about?', categories: ['Beauty', 'Skincare', 'Fashion', 'Fitness', 'Travel', 'Lifestyle', 'Food', 'Technology', 'Gaming', 'Automotive', 'Home', 'Entertainment', 'Pets'],
    interest: 'What interests you?', interests: ['Campaigns', 'PR mailings', 'Event invitations', 'Brand ambassador', 'UGC'], more: 'Anything to add?', mediakit: 'Media kit link', mediakitHint: 'A Drive, Notion or website link.', accounts: 'More accounts', languages: 'Languages you make content in', bio: 'A few words about you', bioHint: 'Tell us about your favourite video format and what you would like to make.', adult: 'I am 18 or older.',
    faq: 'Questions', next: 'What happens next', again: 'Back to Yoca Creators', sending: 'Sending', errLink: 'Add a link to a social profile or a portfolio.', errKit: 'Write a link for the media kit or leave the field empty.', errAdult: 'You need to be 18 or older to apply.', errCompany: 'Write the name of the brand.', errSummary: 'Describe the project in a sentence or two.',
  },
};

const az: CreatorsCopy = {
  meta: { title: 'Yoca Creators | Influencer və PR Agentliyi', description: 'Brendləri və kreatorları kampaniyalarda, təqdimatlarda və tədbirlərdə bir araya gətirən influencer və PR agentliyi.' },
  nav: { brands: 'Brendlər', creators: 'Influencer-lər', services: 'Xidmətlər', projects: 'Layihələr', academy: 'Akademiya', contact: 'Əlaqə', brand: 'Brend müraciəti', apply: 'Influencer müraciəti', back: 'Yoca’ya qayıt', menu: 'Menyunu aç', close: 'Menyunu bağla', language: 'Dil seç' },
  concept: 'Konsept şəkil · Süni intellekt',
  hero: { eyebrow: 'Yoca Creators', title: ['Influencer', 'və PR Agentliyi'], text: 'Brendləri və kreatorları kampaniyalarda, təqdimatlarda və tədbirlərdə bir araya gətiririk.' },
  sheet: { label: 'Nə edirik?', influencer: 'Kampaniya', launch: 'Təqdimat', pr: 'PR göndərişi' },
  services: { title: 'Nə planlaşdırırsınız?', main: [
    { key: 'influencer', name: 'Influencer kampaniyaları', text: 'Brendinizə uyğun kreatorlar, yaradıcı ideya və yayım planı bir kampaniyada birləşir. Seçimdən yayıma və kampaniya hesabatına qədər prosesi Yoca idarə edir.', scope: ['Kreator seçimi', 'Yaradıcı ideya', 'Yayım planı', 'Hesabat'] },
    { key: 'pr', name: 'PR və məhsul göndərişi', text: 'Məhsulunuz açılmağı gözləyən bir qutuda doğru insanlara çatır. Siyahını, qutu ideyasını, göndərişi və paylaşımların izlənməsini Yoca aparır.', scope: ['Hədəf siyahısı', 'Qutu ideyası', 'Göndəriş koordinasiyası', 'Paylaşımların izlənməsi'], note: 'Göndərişi alan şəxs paylaşım edib-etməyəcəyinə özü qərar verir.' },
    { key: 'launch', name: 'Təqdimat və tədbir kommunikasiyası', text: 'Tədbirinizə uyğun qonaq siyahısı və paylaşıma hazır tədbir məzmunu əldə edirsiniz. Dəvətləri, iştirakın izlənməsini və çəkilişi Yoca koordinasiya edir.', scope: ['Qonaq seçimi', 'İştirakın izlənməsi', 'Tədbir məzmunu'] },
    { key: 'ambassador', name: 'Brend səfirliyi', text: 'Brendinizi bir paylaşımla deyil, bütün dövr ərzində danışan kreatorlarla işləyirsiniz. Brendə uyğunluğu, dövri məzmun planını və iş modelini Yoca hazırlayır.', scope: ['Brendə uyğunluq', 'Dövri məzmun planı', 'Uzunmüddətli iş modeli'] },
    { key: 'ugc', name: 'UGC və məzmun istehsalı', text: 'Brendinizin kanalları üçün çəkilmiş, montaj edilmiş və lazım olan formatlarda hazırlanmış videolar alırsınız. İdeyadan montaja qədər istehsalı Yoca idarə edir.', scope: ['Çəkiliş', 'Montaj', 'Təhvil formatları'], note: 'Reklamda istifadə hüququ və müddəti təklifdə ayrıca müəyyən edilir.' },
    { key: 'digitalpr', name: 'Rəqəmsal PR', text: 'Brendinizin danışmağa dəyər xəbəri üçün xəbər bucağı və uyğun nəşrlərin siyahısı hazırlanır. Media ilə əlaqəni Yoca aparır.', scope: ['Xəbər bucağı', 'Uyğun nəşrlər', 'Media ilə əlaqə'], note: 'Xəbərin dərc olunub-olunmayacağına nəşr özü qərar verir.' },
  ], includes: 'Əhatə', cta: 'Bu xidmət üçün müraciət edin', unsure: 'Hələ qərar verməmisiniz? Məqsədinizi yazın, uyğun xidməti birlikdə seçək.', unsureCta: 'Qərar vermədən müraciət edin' },
  works: { title: 'Layihələr' },
  creator: { title: 'Məzmun hazırlayırsansa, tanış olaq', text: 'Kampaniyalar, PR göndərişləri, tədbir dəvətləri, brend səfirliyi və UGC layihələri üçün müraciət edə bilərsən. UGC üçün izləyici sayın önəmli deyil.', guides: 'Akademiya bələdçilərinə bax' },
  closing: { brand: 'Brendiniz haqqında danışaq', brandText: 'Kampaniya, məhsul göndərişi, təqdimat və ya məzmun istehsalı. Qısa məlumat kifayətdir.', creator: 'Bizə özünü tanıt', creatorText: 'Bir profil və ya portfolio linki və bir neçə məlumat kifayətdir.' },
  academy: { title: 'Yoca Creators Akademiyası', text: 'Kreatorlar üçün qısa bələdçilər. Hər birində nümunə və yoxlama siyahısı var.', back: 'Bütün bələdçilər', reading: ['{m} dəq oxu', '{m} dəq {s} san oxu'], apply: 'Səni də tanıyaq', applyText: 'Profilini və sevdiyin bir məzmunu paylaş. Sənə uyğun layihə olanda komandamız səninlə əlaqə saxlasın.' },
  footer: { text: 'Yoca Creators Yoca-nın influencer və PR agentliyidir.', explore: 'Kəşf et', yoca: 'Yoca', privacy: 'Məxfilik' },
  form: {
    brand: {
      title: 'Nə planlaşdırırsınız?', text: 'Xidməti seçin və layihənizi bir neçə cümlə ilə danışın. Komandamız sizə e-poçtla yazsın.', send: 'Müraciəti göndərin', many: 'Bir neçəsini seçə bilərsiniz.',
      done: 'Müraciətinizi aldıq.', already: 'Bu müraciəti artıq almışıq.', steps: ['Komandamız yazdıqlarınızı oxuyur.', 'Sizinlə e-poçtla əlaqə saxlayır, çatışmayan məlumatları soruşur.', 'Ehtiyac dəqiqləşəndən sonra əhatəni və qiyməti göstərən təklif hazırlayırıq.'],
      faq: [
        { q: 'Müraciətdən sonra nə olur?', a: 'Komandamız yazdıqlarınızı oxuyur və sizə e-poçtla yazır. Ehtiyacı birlikdə dəqiqləşdirəndən sonra əhatəni və qiyməti göstərən təklif hazırlayırıq.' },
        { q: 'Hansı xidməti seçəcəyimizi bilmiriksə?', a: '“Hələ qərar verməmişəm” seçimini işarələyin və məqsədinizi yazın. Uyğun xidməti birlikdə seçərik.' },
        { q: 'Məhsul göndərdiyimiz hər kəs paylaşım edir?', a: 'Xeyr. Hədiyyə heç kimi paylaşım etməyə məcbur etmir. Konkret paylaşımlar istəyirsinizsə, bunu ayrıca ödənişli kampaniya kimi planlayırıq.' },
        { q: 'Videoları reklamlarımızda istifadə edə bilərik?', a: 'Reklamda istifadə hüququ, müddəti və kanalları təklifdə ayrıca müəyyən edilir.' },
      ],
      errName: 'Adınızı və soyadınızı yazın.', errEmail: 'Düzgün e-poçt ünvanı yazın.', errChoice: 'Ən azı birini seçin.', errSend: 'Müraciətiniz qeydə alınmadı. Yazdıqlarınız formada qalır. Yenidən cəhd edin.', errMany: 'Qısa müddətdə çox göndəriş oldu. Yazdıqlarınız formada qalır. Bir saatdan sonra yenidən cəhd edin.', errSpam: 'Göndəriş avtomatik görünür. Bir neçə saniyə gözləyib yenidən cəhd edin.', errPreview: 'Bu önizləmədə müraciətlər qeydə alınmır.',
    },
    creator: {
      title: 'Səni və hazırladığın məzmunu tanıyaq.', text: 'Profilini və sevdiyin bir məzmunu paylaş. Sənə uyğun layihə olanda komandamız səninlə əlaqə saxlasın.', send: 'Müraciətimi göndər', many: 'Bir neçəsini seçə bilərsən.',
      done: 'Müraciətini aldıq.', already: 'Bu müraciəti artıq almışıq.', steps: ['Komandamız profilinə və məzmununa baxır.', 'Sənə uyğun layihə olanda e-poçtuna yazırıq.', 'Təfərrüatları görəndən sonra qoşulub-qoşulmayacağına özün qərar verirsən.'],
      faq: [
        { q: 'Neçə izləyicim olmalıdır?', a: 'Minimum hədd yoxdur. UGC layihələrində videonu brend öz kanallarında istifadə edir, izləyici sayına baxmırıq.' },
        { q: 'Müraciət edəndə layihə dəqiq olur?', a: 'Xeyr. Müraciət təmsilçilik, məhsul və ya ödənişli layihə vədi vermir. Profilinə uyğun layihə olanda sənə yazırıq.' },
        { q: 'Hansı linki paylaşım?', a: 'Məzmununu ən yaxşı göstərən link kifayətdir: sosial media hesabı, portfolio və ya bir video.' },
        { q: 'Ev ünvanımı yazmalıyam?', a: 'Xeyr. Ünvanını yalnız qəbul etdiyin bir göndəriş olanda istəyirik.' },
      ],
      errName: 'Adını və soyadını yaz.', errEmail: 'Düzgün e-poçt ünvanı yaz.', errChoice: 'Ən azı birini seç.', errSend: 'Müraciətin qeydə alınmadı. Yazdıqların formada qalır. Yenidən cəhd et.', errMany: 'Qısa müddətdə çox göndəriş oldu. Yazdıqların formada qalır. Bir saatdan sonra yenidən cəhd et.', errSpam: 'Göndəriş avtomatik görünür. Bir neçə saniyə gözləyib yenidən cəhd et.', errPreview: 'Bu önizləmədə müraciətlər qeydə alınmır.',
    },
    name: 'Ad və soyad', contact: 'Adınız və soyadınız', company: 'Brend', email: 'E-poçt', phone: 'Telefon', city: 'Şəhər', optional: 'istəyə bağlı', need: 'Xidmət', unsure: 'Hələ qərar verməmişəm', summary: 'Layihənizi qısaca danışın', summaryHint: 'Məsələn: Yeni qəhvə seriyamızı sentyabrda təqdim edəcəyik, 20 nəfərə məhsul göndərmək istəyirik.',
    budget: 'Büdcə aralığı', budgets: ['Hələ bəlli deyil', '1.000 € altı', '1.000–3.000 €', '3.000–10.000 €', '10.000 € üstü'], date: 'Hədəf tarix', site: 'Veb sayt',
    social: 'Sosial profil və ya portfolio', socialHint: 'Bir link kifayətdir.', work: 'Portfolio', other: 'Digər hesab', portfolioHint: 'Drive qovluğu, sayt və ya sevdiyin bir video.', fields: 'Hansı mövzularda məzmun hazırlayırsan?', categories: ['Gözəllik', 'Dəriyə qulluq', 'Moda', 'Fitnes', 'Səyahət', 'Həyat tərzi', 'Yemək', 'Texnologiya', 'Oyun', 'Avtomobil', 'Ev', 'Əyləncə', 'Ev heyvanı'],
    interest: 'Nələr səni maraqlandırır?', interests: ['Kampaniya', 'PR göndərişi', 'Tədbir dəvəti', 'Brend səfirliyi', 'UGC'], more: 'Əlavə etmək istəsən', mediakit: 'Media kit linki', mediakitHint: 'Drive, Notion və ya sayt linki.', accounts: 'Əlavə hesablar', languages: 'Məzmun hazırladığın dillər', bio: 'Özün haqqında qısaca', bioHint: 'Sevdiyin video formatını və hazırlamaq istədiyin məzmunu yaza bilərsən.', adult: '18 yaşım tamam olub.',
    faq: 'Tez-tez verilən suallar', next: 'Bundan sonra', again: 'Yoca Creators’a qayıt', sending: 'Göndərilir', errLink: 'Sosial profil və ya portfolio linki əlavə et.', errKit: 'Media kit üçün link yaz və ya xananı boş burax.', errAdult: 'Müraciət üçün 18 yaşın tamam olmalıdır.', errCompany: 'Brendin adını yazın.', errSummary: 'Layihənizi bir-iki cümlə ilə danışın.',
  },
};

const ar: CreatorsCopy = {
  meta: { title: 'Yoca Creators | وكالة مؤثرين وعلاقات عامة', description: 'وكالة المؤثرين والعلاقات العامة التي تجمع العلامات التجارية بصنّاع المحتوى في الحملات وحفلات الإطلاق والفعاليات.' },
  nav: { brands: 'العلامات', creators: 'المؤثرون', services: 'الخدمات', projects: 'المشاريع', academy: 'الأكاديمية', contact: 'تواصل', brand: 'طلب للعلامات', apply: 'طلب للمؤثرين', back: 'العودة إلى Yoca', menu: 'فتح القائمة', close: 'إغلاق القائمة', language: 'اختر اللغة' },
  concept: 'صورة تصوّرية · ذكاء اصطناعي',
  hero: { eyebrow: 'Yoca Creators', title: ['وكالة مؤثرين', 'وعلاقات عامة'], text: 'نجمع العلامات التجارية بصنّاع المحتوى في الحملات وحفلات الإطلاق والفعاليات.' },
  sheet: { label: 'ماذا نقدّم؟', influencer: 'حملة', launch: 'إطلاق', pr: 'إرسال المنتجات' },
  services: { title: 'ما الذي تخطّطون له؟', main: [
    { key: 'influencer', name: 'حملات المؤثرين', text: 'يجتمع صنّاع المحتوى المناسبون لعلامتكم والفكرة الإبداعية وخطة النشر في حملة واحدة. وتدير Yoca العمل من الاختيار حتى تقرير الحملة.', scope: ['اختيار صنّاع المحتوى', 'الفكرة الإبداعية', 'خطة النشر', 'التقارير'] },
    { key: 'pr', name: 'العلاقات العامة وإرسال المنتجات', text: 'يصل منتجكم إلى الأشخاص المناسبين في علبة تدعو إلى فتحها. وتتولّى Yoca القائمة وفكرة العلبة والإرسال ومتابعة المنشورات.', scope: ['القائمة المستهدفة', 'فكرة العلبة', 'تنسيق الإرسال', 'متابعة المنشورات'], note: 'من يستلم الهدية يقرّر بنفسه ما إذا كان سينشر عنها.' },
    { key: 'launch', name: 'التواصل لحفلات الإطلاق والفعاليات', text: 'تحصلون على قائمة ضيوف تناسب فعاليتكم ومحتوى جاهز للنشر. وتنسّق Yoca الدعوات ومتابعة الحضور والتصوير.', scope: ['اختيار الضيوف', 'متابعة الحضور', 'محتوى الفعالية'] },
    { key: 'ambassador', name: 'سفراء العلامة', text: 'تعملون مع صنّاع محتوى يتحدثون عن علامتكم طوال الموسم لا في منشور واحد. وتُعدّ Yoca التوافق وخطة المحتوى الموسمية ونموذج العمل.', scope: ['التوافق مع العلامة', 'خطة محتوى موسمية', 'نموذج عمل طويل الأمد'] },
    { key: 'ugc', name: 'إنتاج UGC والمحتوى', text: 'تستلمون فيديوهات مصوّرة وممنتجة لقنوات علامتكم وبالصيغ التي تحتاجونها. وتدير Yoca الإنتاج من الفكرة حتى المونتاج.', scope: ['التصوير', 'المونتاج', 'صيغ التسليم'], note: 'يُحدَّد حق الاستخدام في الإعلانات ومدته في العرض على حدة.' },
    { key: 'digitalpr', name: 'العلاقات العامة الرقمية', text: 'نُعدّ زاوية خبرية للقصة التي تستحق أن تُروى وقائمة بالمنصات الإعلامية المناسبة. وتتولّى Yoca التواصل مع الإعلام.', scope: ['الزاوية الخبرية', 'المنصات المناسبة', 'التواصل الإعلامي'], note: 'قرار نشر الخبر يعود دائمًا إلى الجهة الإعلامية.' },
  ], includes: 'يشمل', cta: 'قدّموا طلبًا لهذه الخدمة', unsure: 'لم تقرّروا بعد؟ اكتبوا لنا هدفكم ونختار الخدمة المناسبة معًا.', unsureCta: 'قدّموا طلبًا قبل أن تقرّروا' },
  works: { title: 'المشاريع' },
  creator: { title: 'تصنع محتوى؟ لنتعارف', text: 'يمكنك التقديم للحملات وإرساليات المنتجات ودعوات الفعاليات وبرامج السفراء ومشاريع UGC. وفي UGC لا يهمّنا عدد متابعيك.', guides: 'تصفّح أدلة الأكاديمية' },
  closing: { brand: 'لنتحدث عن علامتكم', brandText: 'حملة أو إرسال منتجات أو إطلاق أو إنتاج محتوى. يكفي ملخّص قصير.', creator: 'عرّفنا بنفسك', creatorText: 'يكفي رابط لحساب أو ملف أعمال وبعض المعلومات.' },
  academy: { title: 'أكاديمية Yoca Creators', text: 'أدلة قصيرة لصنّاع المحتوى، في كل منها مثال وقائمة تحقق.', back: 'كل الأدلة', reading: ['{m} د قراءة', '{m} د {s} ث قراءة'], apply: 'نودّ أن نتعرّف إليك', applyText: 'شاركنا حسابك ومحتوى تحبه. وعندما يناسبك مشروع يتواصل معك فريقنا.' },
  footer: { text: 'Yoca Creators هي وكالة المؤثرين والعلاقات العامة لدى Yoca.', explore: 'استكشف', yoca: 'Yoca', privacy: 'الخصوصية' },
  form: {
    brand: {
      title: 'ما الذي تخطّطون له؟', text: 'اختاروا الخدمة وصفوا مشروعكم في بضع جمل. سيتواصل معكم فريقنا عبر البريد الإلكتروني.', send: 'إرسال الطلب', many: 'يمكنكم اختيار أكثر من خدمة.',
      done: 'استلمنا طلبكم.', already: 'هذا الطلب موجود لدينا.', steps: ['يقرأ فريقنا ما كتبتموه.', 'نتواصل معكم عبر البريد ونسأل عمّا ينقص.', 'بعد أن تتّضح الحاجة نُعدّ عرضًا يبيّن النطاق والسعر.'],
      faq: [
        { q: 'ماذا يحدث بعد تقديم الطلب؟', a: 'يقرأ فريقنا طلبكم ويراسلكم عبر البريد الإلكتروني. وبعد أن نوضّح الحاجة معًا نُعدّ عرضًا يبيّن النطاق والسعر.' },
        { q: 'ماذا لو لم نعرف أي خدمة نختار؟', a: 'اختاروا «لم أقرّر بعد» واكتبوا هدفكم. ونختار الخدمة المناسبة معًا.' },
        { q: 'هل ينشر كل من نرسل إليه منتجًا؟', a: 'لا. الهدية لا تُلزم أحدًا بالنشر. وإذا أردتم منشورات محددة نخطّط لها على حدة كحملة مدفوعة.' },
        { q: 'هل يمكننا استخدام الفيديوهات في إعلاناتنا؟', a: 'يُحدَّد حق الاستخدام في الإعلانات ومدته وقنواته في العرض على حدة.' },
      ],
      errName: 'اكتبوا الاسم الكامل.', errEmail: 'اكتبوا بريدًا إلكترونيًا صحيحًا.', errChoice: 'اختاروا خيارًا واحدًا على الأقل.', errSend: 'تعذّر حفظ طلبكم، وما كتبتموه ما زال في النموذج. حاولوا مجددًا.', errMany: 'عدد كبير من الإرسالات في وقت قصير. ما كتبتموه ما زال هنا، حاولوا بعد ساعة.', errSpam: 'يبدو الإرسال آليًا. انتظروا بضع ثوانٍ وحاولوا مجددًا.', errPreview: 'لا تُحفظ الطلبات في هذه المعاينة.',
    },
    creator: {
      title: 'لنتعرّف إليك وإلى محتواك.', text: 'شاركنا حسابك ومحتوى تحبه. وعندما يناسبك مشروع يتواصل معك فريقنا.', send: 'أرسل طلبي', many: 'يمكنك اختيار أكثر من واحد.',
      done: 'استلمنا طلبك.', already: 'هذا الطلب موجود لدينا.', steps: ['يطّلع فريقنا على حسابك ومحتواك.', 'عندما يناسبك مشروع نراسلك على بريدك.', 'ترى التفاصيل أولًا ثم تقرّر إن كنت ستشارك.'],
      faq: [
        { q: 'كم متابعًا أحتاج؟', a: 'لا يوجد حدّ أدنى. في مشاريع UGC تستخدم العلامة الفيديو في قنواتها، فلا ننظر إلى عدد متابعيك.' },
        { q: 'هل يضمن التقديم مشاركتي في مشروع؟', a: 'لا. الطلب ليس وعدًا بالتمثيل أو بمنتجات أو بعمل مدفوع. نراسلك عندما يناسب مشروعٌ ملفك.' },
        { q: 'أي رابط أشارك؟', a: 'الرابط الذي يُظهر محتواك أفضل: حساب أو ملف أعمال أو فيديو واحد.' },
        { q: 'هل عليّ كتابة عنوان منزلي؟', a: 'لا. نطلبه فقط عند وجود إرسال وافقت عليه.' },
      ],
      errName: 'اكتب اسمك الكامل.', errEmail: 'اكتب بريدًا إلكترونيًا صحيحًا.', errChoice: 'اختر واحدًا على الأقل.', errSend: 'تعذّر حفظ طلبك، وما كتبته ما زال في النموذج. حاول مجددًا.', errMany: 'عدد كبير من الإرسالات في وقت قصير. ما كتبته ما زال هنا، حاول بعد ساعة.', errSpam: 'يبدو الإرسال آليًا. انتظر بضع ثوانٍ وحاول مجددًا.', errPreview: 'لا تُحفظ الطلبات في هذه المعاينة.',
    },
    name: 'الاسم الكامل', contact: 'الاسم الكامل', company: 'العلامة', email: 'البريد الإلكتروني', phone: 'الهاتف', city: 'المدينة', optional: 'اختياري', need: 'الخدمة', unsure: 'لم أقرّر بعد', summary: 'صفوا مشروعكم بإيجاز', summaryHint: 'مثال: سنطلق سلسلة قهوة جديدة في سبتمبر ونريد إرسالها إلى 20 شخصًا.',
    budget: 'نطاق الميزانية', budgets: ['لم تُحدَّد بعد', 'أقل من 1,000 €', '1,000–3,000 €', '3,000–10,000 €', 'أكثر من 10,000 €'], date: 'التاريخ المستهدف', site: 'الموقع الإلكتروني',
    social: 'حساب اجتماعي أو ملف أعمال', socialHint: 'يكفي رابط واحد.', work: 'ملف الأعمال', other: 'حساب آخر', portfolioHint: 'مجلد Drive أو موقع أو فيديو تحبه.', fields: 'عن ماذا تصنع المحتوى؟', categories: ['الجمال', 'العناية بالبشرة', 'الأزياء', 'اللياقة', 'السفر', 'نمط الحياة', 'الطعام', 'التقنية', 'الألعاب', 'السيارات', 'المنزل', 'الترفيه', 'الحيوانات الأليفة'],
    interest: 'ما الذي يهمّك؟', interests: ['حملات', 'إرساليات المنتجات', 'دعوات الفعاليات', 'سفير علامة', 'UGC'], more: 'إن أردت أن تضيف', mediakit: 'رابط الملف الإعلامي', mediakitHint: 'رابط Drive أو Notion أو موقع.', accounts: 'حسابات أخرى', languages: 'لغات محتواك', bio: 'نبذة قصيرة عنك', bioHint: 'حدّثنا عن صيغة الفيديو التي تفضّلها وما تودّ صنعه.', adult: 'عمري 18 عامًا أو أكثر.',
    faq: 'أسئلة شائعة', next: 'الخطوات التالية', again: 'العودة إلى Yoca Creators', sending: 'جارٍ الإرسال', errLink: 'أضف رابطًا لحساب اجتماعي أو ملف أعمال.', errKit: 'اكتب رابط الملف الإعلامي أو اترك الحقل فارغًا.', errAdult: 'يجب أن يكون عمرك 18 عامًا أو أكثر.', errCompany: 'اكتبوا اسم العلامة.', errSummary: 'صفوا المشروع في جملة أو جملتين.',
  },
};

export const CREATORS_COPY: Record<Locale, CreatorsCopy> = { en, tr, az, ar };
/** Page name for the browser tab; the site is named once. */
export const tabTitle = (name: string) => (name.includes('Yoca Creators') ? name : `${name.replace(/[.]$/, '')} | Yoca Creators`);
