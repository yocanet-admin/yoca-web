import type { Locale } from '@/types';

/**
 * Yoca Creators — the photographs of the agency pages (V8). They are part of
 * the media document (site.ts), so draft, preview, publish and going back work
 * for them as for everything else. BUILT_IN_PHOTOS ships with the code and also
 * stands in for a slot that is empty, unreadable or without a permission.
 *
 * kind: 'concept' is a picture made with AI and is labelled on the page; 'real'
 * needs an approved permission (creators_consents) before it can be published.
 * origin: where the picture comes from. Panel only, never sent to visitors.
 */
type Loc = Record<Locale, string>;
type Point = [number, number];
export interface Photo {
  id: string;
  kind: 'concept' | 'real';
  src: string;
  /** Lighter copy of an uploaded picture; the built-in ones have files in every size. */
  small: string;
  width: number;
  height: number;
  alt: Loc;
  focus: { mobile: Point; desktop: Point };
  origin: string;
}
/** opening: wide screens; openingTall: the same scene for phones. The six services share their codes with the forms. coverBeauty, coverTravel: V6.3. */
export const PHOTO_SLOTS = ['opening', 'openingTall', 'influencer', 'pr', 'launch', 'ambassador', 'ugc', 'digitalpr', 'creator', 'coverBeauty', 'coverTravel'] as const;
/** The three covers of the invitation to creators, each with the subject it stands for (index in form.categories) and its accent. creator is also the portrait of the application page. */
export const COVERS: { slot: PhotoSlot; subject: number; accent: string }[] = [{ slot: 'creator', subject: 2, accent: '#a2ff00' }, { slot: 'coverBeauty', subject: 0, accent: '#ff7a59' }, { slot: 'coverTravel', subject: 4, accent: '#8fd0ff' }];
export type PhotoSlot = (typeof PHOTO_SLOTS)[number];
export type Photos = Record<PhotoSlot, Photo>;

/** Widths written by scripts/creators-photos.mjs, as AVIF and WebP. */
export const WIDTHS = [480, 800, 1200, 1672];
const SHIPPED = /^\/creators\/photo\/([a-z0-9-]+)\.webp$/;
export const isShippedPhoto = (src: string) => SHIPPED.test(src);

const MADE = 'Yapay zekâ ile üretildi: ChatGPT görsel üretimi, 25 Aralık 2026. Kişiler gerçek değil, bir müşteri projesine ait değil.';
const MADE_COVERS = 'Yapay zekâ ile üretildi: ChatGPT görsel üretimi, 26 Aralık 2026. Kişiler gerçek değil, bir müşteri projesine ait değil.';
const shipped = (slot: string, name: string, width: number, height: number, mobile: Point, desktop: Point, alt: Loc, origin = MADE): Photo => ({ id: `photo-${slot.toLowerCase()}`, kind: 'concept', src: `/creators/photo/${name}.webp`, small: '', width, height, alt, focus: { mobile, desktop }, origin });

export const BUILT_IN_PHOTOS: Photos = {
  opening: shipped('opening', 'opening', 1672, 941, [78, 30], [100, 30], {
    tr: 'Akşam bir davette iki kişi sohbet ediyor. Kiremit rengi saten gömlekli kadın gülerek arkadaşına dönmüş, arkada sıcak ışıklar ve flu bir kalabalık var.',
    en: 'Two people talk at an evening event. A woman in a rust satin shirt turns to her friend and laughs; behind them warm lights and a blurred crowd.',
    az: 'Axşam tədbirində iki nəfər söhbət edir. Kərpici rəngli atlaz köynəkli qadın gülərək dostuna tərəf çevrilib, arxada isti işıqlar və bulanıq izdiham var.',
    ar: 'شخصان يتحدثان في مناسبة مسائية. امرأة بقميص ساتان بلون القرميد تلتفت إلى صديقها ضاحكة، وخلفهما أضواء دافئة وحشد غير واضح.',
  }),
  openingTall: shipped('openingTall', 'opening-tall', 1122, 1402, [50, 18], [50, 25], {
    tr: 'Akşam bir davette iki kişi yan yana sohbet ediyor. Kadın kiremit rengi saten gömlek, erkek siyah örgü ceket giymiş.',
    en: 'Two people talk side by side at an evening event. She wears a rust satin shirt, he a black knitted jacket.',
    az: 'Axşam tədbirində iki nəfər yan-yana söhbət edir. Qadın kərpici rəngli atlaz köynək, kişi qara toxunma gödəkçə geyinib.',
    ar: 'شخصان يتحدثان جنبًا إلى جنب في مناسبة مسائية. ترتدي هي قميص ساتان بلون القرميد ويرتدي هو سترة سوداء محبوكة.',
  }),
  influencer: shipped('influencer', 'campaign', 1122, 1402, [50, 48], [50, 35], {
    tr: 'Gün ışığı alan bir stüdyoda mavi gömlekli bir kadın ile gözlüklü bir adam kamera monitörüne bakıyor, monitörde kiremit rengi bir kumaş görünüyor.',
    en: 'In a daylight studio a woman in a blue shirt and a man with glasses look at a camera monitor showing rust-coloured cloth.',
    az: 'Gün işığı düşən studiyada mavi köynəkli qadın və eynəkli kişi kamera monitoruna baxır, monitorda kərpici rəngli parça görünür.',
    ar: 'في استوديو يغمره ضوء النهار تنظر امرأة بقميص أزرق ورجل بنظارة إلى شاشة كاميرا يظهر عليها قماش بلون القرميد.',
  }),
  pr: shipped('pr', 'mailer', 1536, 1024, [50, 50], [50, 50], {
    tr: 'Açık bir gönderim kutusu: kapağında kabartma desen, kiremit rengi kâğıdın içinde kobalt mavisi seramik bir kupa, kenarından sarkan keten kurdele.',
    en: 'An open mailer: an embossed pattern on the lid, a cobalt blue ceramic mug in rust-coloured paper and a linen ribbon over the edge.',
    az: 'Açıq göndəriş qutusu: qapağında qabartma naxış, kərpici rəngli kağızın içində kobalt mavisi keramika fincan, kənarından sallanan kətan lent.',
    ar: 'علبة إرسال مفتوحة: نقش بارز على الغطاء، وكوب خزفي أزرق داخل ورق بلون القرميد، وشريط من الكتان يتدلى من الحافة.',
  }),
  launch: shipped('launch', 'launch', 1536, 1024, [50, 30], [50, 45], {
    tr: 'Alacakaranlıkta davetliler bir galeriye giriyor, içeriden sokağa sıcak ışık vuruyor ve bir fotoğrafçı çekim yapıyor.',
    en: 'Guests arrive at a gallery at dusk, warm light falls onto the street and a photographer is at work.',
    az: 'Alaqaranlıqda qonaqlar qalereyaya daxil olur, içəridən küçəyə isti işıq düşür və fotoqraf çəkiliş edir.',
    ar: 'ضيوف يصلون إلى معرض فني عند الغسق، وضوء دافئ ينسكب على الشارع ومصوّر يلتقط الصور.',
  }),
  ambassador: shipped('ambassador', 'ambassador', 1122, 1402, [50, 18], [50, 35], {
    tr: 'Bir atölyede iki kişi ahşap masanın üstündeki mavi, kiremit, krem ve yeşil kumaş örneklerine bakıyor.',
    en: 'In a workshop two people look at blue, rust, cream and green fabric samples on a wooden table.',
    az: 'Emalatxanada iki nəfər taxta masanın üstündəki mavi, kərpici, krem və yaşıl parça nümunələrinə baxır.',
    ar: 'في ورشة ينظر شخصان إلى عيّنات قماش زرقاء وقرميدية وكريمية وخضراء على طاولة خشبية.',
  }),
  ugc: shipped('ugc', 'ugc', 1122, 1402, [50, 16], [50, 30], {
    tr: 'Gün ışığı alan bir evde sakallı bir adam, üçayaktaki telefonuna bakarak boynuna desenli ipek bir fular bağlıyor.',
    en: 'In a daylight apartment a bearded man looks at his phone on a tripod while he ties a patterned silk scarf around his neck.',
    az: 'Gün işığı düşən evdə saqqallı kişi üçayaqdakı telefonuna baxaraq boynuna naxışlı ipək şərf bağlayır.',
    ar: 'في شقة يغمرها ضوء النهار ينظر رجل ملتحٍ إلى هاتفه المثبّت على حامل وهو يربط وشاحًا حريريًا منقوشًا حول عنقه.',
  }),
  digitalpr: shipped('digitalpr', 'press', 1122, 1402, [50, 40], [50, 40], {
    tr: 'Sabah ışığında bir masa: açık dergiler, not defteri ve bir telefon görüşmesi yapan kişinin eli.',
    en: 'A desk in morning light: open magazines, a notebook and the hand of someone on a call.',
    az: 'Səhər işığında masa: açıq jurnallar, qeyd dəftəri və telefonla danışan adamın əli.',
    ar: 'مكتب في ضوء الصباح: مجلات مفتوحة ودفتر ملاحظات ويد شخص يجري مكالمة.',
  }),
  creator: shipped('creator', 'creator', 1122, 1402, [50, 13], [50, 30], {
    tr: 'Kendi stüdyosunda sandalyede oturan kâküllü bir kadın kameraya hafifçe gülümsüyor. Üstünde hardal ve yeşil çizgili bir kazak var, masada fotoğraf makinesi duruyor.',
    en: 'A woman with a fringe sits on a chair in her studio and smiles slightly at the camera. She wears a mustard and green striped jumper; a photo camera rests on the table.',
    az: 'Öz studiyasında stulda oturan kəkilli qadın kameraya yüngülcə gülümsəyir. Əynində xardal və yaşıl zolaqlı sviter var, masada fotoaparat durur.',
    ar: 'امرأة ذات غُرّة تجلس على كرسي في مرسمها وتبتسم ابتسامة خفيفة للكاميرا. ترتدي كنزة مخططة بالخردلي والأخضر، وعلى الطاولة كاميرا تصوير.',
  }),
  coverBeauty: shipped('coverBeauty', 'cover-beauty', 1122, 1402, [52, 45], [52, 45], {
    tr: 'Güneş alan bir odada kısa kıvırcık saçlı, çilli bir kadın objektifin biraz ötesine bakıp gülümsüyor. Göz kapaklarında hafif mercan rengi far var, ön planda flu bir makyaj fırçası duruyor.',
    en: 'In a sunlit room a woman with short dark curls and freckles smiles, looking just past the lens. She wears a touch of coral eyeshadow; a blurred makeup brush sits in the foreground.',
    az: 'Günəşli otaqda qısa qıvrım saçlı, çilli qadın obyektivin bir az kənarına baxıb gülümsəyir. Göz qapaqlarında yüngül mərcan rəngli kölgə var, ön planda bulanıq makiyaj fırçası görünür.',
    ar: 'في غرفة مشمسة تبتسم امرأة ذات شعر قصير مجعّد ونمش وهي تنظر إلى ما وراء العدسة قليلًا. على جفنيها ظل مرجاني خفيف، وفي المقدمة فرشاة مكياج غير واضحة.',
  }, MADE_COVERS),
  coverTravel: shipped('coverTravel', 'cover-travel', 1122, 1402, [50, 35], [50, 35], {
    tr: 'İstanbul’da bir şehir hatları vapurunun güvertesinde duran bir adam; omzunda fotoğraf makinesi askısı var, rüzgâr ince ceketini savuruyor, arkada Boğaz ve uzakta şehir görünüyor.',
    en: 'A man stands on the deck of an Istanbul commuter ferry with a camera strap over his shoulder; the wind moves his light jacket, the Bosphorus and the distant city behind him.',
    az: 'İstanbulda şəhər bərəsinin göyərtəsində dayanan kişi; çiynində fotoaparat kəməri var, külək nazik gödəkçəsini yelləyir, arxada Boğaz və uzaqda şəhər görünür.',
    ar: 'رجل يقف على سطح عبّارة في إسطنبول وحزام الكاميرا على كتفه؛ الريح تحرّك سترته الخفيفة، وخلفه البوسفور والمدينة في البعيد.',
  }, MADE_COVERS),
};

/** Turkish names and hints for the panel. */
export const PHOTO_TEXT: Record<PhotoSlot, [string, string]> = {
  opening: ['Açılış, masaüstü', 'Yatay 16:9. Yüzler sağda, sol taraf koyu ve boş kalsın: başlık oraya gelir.'],
  openingTall: ['Açılış, telefon', 'Aynı sahnenin dikey kadrajı, 4:5. Yüzler üst yarıda, alt kısım koyu.'],
  influencer: ['Influencer kampanyaları', 'Dikey 4:5.'],
  pr: ['PR ve ürün gönderimi', 'Yatay 3:2. Açılışın altındaki üç kareden biri.'],
  launch: ['Lansman ve etkinlik iletişimi', 'Yatay 3:2.'],
  ambassador: ['Marka elçiliği', 'Dikey 4:5.'],
  ugc: ['UGC ve içerik prodüksiyonu', 'Dikey 4:5.'],
  digitalpr: ['Dijital PR', 'Dikey 4:5.'],
  creator: ['Influencer daveti ve başvurusu · Moda kapağı', 'Dikey 4:5 portre. Ana sayfadaki Moda kapağı ve başvuru sayfasının portresi.'],
  coverBeauty: ['Güzellik kapağı', 'Dikey 4:5 portre. Yüz ortada; üstte başlık, altta kategori şeridi fotoğrafın dışında durur.'],
  coverTravel: ['Seyahat kapağı', 'Dikey 4:5 portre. Yüz ortada; üstte başlık, altta kategori şeridi fotoğrafın dışında durur.'],
};

/** Addresses of one picture for <picture>: AVIF and WebP for the built-in ones, two sizes of what was uploaded otherwise. */
export function sourcesOf(photo: Pick<Photo, 'src' | 'small' | 'width'>) {
  const name = SHIPPED.exec(photo.src)?.[1];
  if (!name) return { avif: '', set: photo.small ? `${photo.small} 900w, ${photo.src} ${photo.width}w` : '', src: photo.src };
  const all = WIDTHS.filter((w) => w < photo.width).concat(photo.width);
  const list = (ext: string) => all.map((w) => `/creators/photo/${name}-${w}.${ext} ${w}w`).join(', ');
  return { avif: list('avif'), set: list('webp'), src: `/creators/photo/${name}-${all[Math.min(1, all.length - 1)]}.webp` };
}
