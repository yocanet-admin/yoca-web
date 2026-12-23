import type { Locale } from '@/types';

/** Words around the small games on the live screens (key = scene of the service). */
interface GameWords { play: string; stop: string; again: string; score: string; best: string; games: Record<string, { name: string; how: string }> }

export const GAME_COPY: Record<Locale, GameWords> = {
  tr: {
    play: 'Oyna', stop: 'Bitir', again: 'Tekrar oyna', score: 'Skor', best: 'Rekorun',
    games: {
      brand: { name: 'Logoyu tamamla', how: 'Parça yerine gelince dokun.' },
      web: { name: 'Siteyi üst üste kur', how: 'Blok hizaya gelince dokun.' },
      growth: { name: 'Fırsatları topla', how: 'Huniyi sağa sola kaydır. Lime kareler 3 puan.' },
      media: { name: 'Ritmi yakala', how: 'Kare çerçeveye girince dokun.' },
      flow: { name: 'Doğru kapıya yolla', how: 'Dokun, yolu değiştir: lime yukarı, beyaz aşağı.' },
      product: { name: 'Uygulamayı ortaya çıkar', how: 'Çubuğu kaydır, topu düşürme.' },
      creator: { name: 'Kalpleri yakala', how: 'Uçup gitmeden kalplere dokun.' },
    },
  },
  en: {
    play: 'Play', stop: 'Stop', again: 'Play again', score: 'Score', best: 'Your best',
    games: {
      brand: { name: 'Complete the logo', how: 'Tap when the piece is in place.' },
      web: { name: 'Stack the site', how: 'Tap when the block lines up.' },
      growth: { name: 'Catch the chances', how: 'Move the funnel. Lime tiles score 3.' },
      media: { name: 'Hit the beat', how: 'Tap when the tile enters the frame.' },
      flow: { name: 'Send it the right way', how: 'Tap to switch the path: lime up, white down.' },
      product: { name: 'Uncover the app', how: 'Move the bar, keep the ball in play.' },
      creator: { name: 'Catch the hearts', how: 'Tap the hearts before they float away.' },
    },
  },
  az: {
    play: 'Oyna', stop: 'Bitir', again: 'Yenidən oyna', score: 'Xal', best: 'Rekordun',
    games: {
      brand: { name: 'Loqonu tamamla', how: 'Hissə yerinə gələndə toxun.' },
      web: { name: 'Saytı üst-üstə qur', how: 'Blok düz gələndə toxun.' },
      growth: { name: 'Fürsətləri topla', how: 'Qıfı sağa-sola sürüşdür. Laym kvadratlar 3 xaldır.' },
      media: { name: 'Ritmi tut', how: 'Kvadrat çərçivəyə girəndə toxun.' },
      flow: { name: 'Düzgün qapıya göndər', how: 'Toxun, yolu dəyiş: laym yuxarı, ağ aşağı.' },
      product: { name: 'Tətbiqi üzə çıxar', how: 'Çubuğu sürüşdür, topu salma.' },
      creator: { name: 'Ürəkləri tut', how: 'Uçub getməmiş ürəklərə toxun.' },
    },
  },
  ar: {
    play: 'العب', stop: 'إنهاء', again: 'العب مجددًا', score: 'النقاط', best: 'أفضل نتيجة لك',
    games: {
      brand: { name: 'أكمل الشعار', how: 'انقر عندما تصل القطعة إلى مكانها.' },
      web: { name: 'ابنِ الموقع طبقة فوق طبقة', how: 'انقر عندما تصطف الكتلة.' },
      growth: { name: 'اجمع الفرص', how: 'حرّك القمع. المربعات الليمونية بثلاث نقاط.' },
      media: { name: 'اضبط الإيقاع', how: 'انقر عندما يدخل المربع الإطار.' },
      flow: { name: 'أرسلها إلى الباب الصحيح', how: 'انقر لتغيير المسار: الليموني للأعلى والأبيض للأسفل.' },
      product: { name: 'اكشف التطبيق', how: 'حرّك المضرب ولا تدع الكرة تسقط.' },
      creator: { name: 'التقط القلوب', how: 'انقر على القلوب قبل أن تطير.' },
    },
  },
};
