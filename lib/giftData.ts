// ============================================================
// 🎁 GIFT DATA — EDIT HERE to add or change customer content
// ============================================================
// Each key is the URL slug: /gift/aya → id = "aya"
// ============================================================

export interface GiftData {
  name: string;           // Shown in the intro "Make a wish, [name]!"
  senderName?: string;    // Signature at the bottom of the letter (e.g., "Aya ✨")
  envelopeImage: string;  // Path inside /public — the envelope image
  birthdayImage: string;  // Path inside /public — the main birthday card image
  message: string;        // The birthday message (supports \n for line breaks)
  musicUrl?: string;      // Optional: URL to a background music mp3
  accentColor?: string;   // Optional: custom accent color (default: #38bdf8)
}

// ============================================================
// CUSTOMER DATA
// ============================================================
const defaultGift: GiftData = {
  name: "Habiby",                                     // اسم مستلم الهدية
  senderName: "your love",                            // التوقيع في آخر الرسالة (اختياري)
  envelopeImage: "/images/envelope-aya.png",          // صورة الظرف
  birthdayImage: "/images/birthday-aya.png",          // صورة الهدية النهائية
  accentColor: "#38bdf8",                             // اللون الأزرق الفاتح المتوافق مع التصميم الجديد
  musicUrl: "",                                       // رابط الموسيقى هنا
  message: `Happy birthday le ahla 3amory fe eldonia habet eny a3ml haga gdeda lek tfag2k wa yarab t3gbk wa habet enk ths en ehna ma3 ba3d , yarab tb2a sana helwa 3lekkkk wa 3lena yarab wa Yb2a kolha kheir wa yb3d 3nna ay shar wa yarab tb2a ahsan mn el sana ely ableha be million mara wa mfesh haga thsl abdan tany tkhlena nftr2 wa nb2a laz2en fe ba3d keda dayman wa ashofk ang7 had fe eldonia wa ab2a so proud bek enta kol haga helwa fe hayaty wallahy wa m2drsh a3esh mn8erk enta habeby wa sahby wa sandy wa el koty boty bta3y ana ba appreciate kol haga bt3mlha 3shan hata law msh bbyn dah bas ha2e2y btb2a kbeera awy belnzbaly for more and more memories helwa mabena yarab wa nwsl ll ely ehna 3ayzeno ma3 ba3d hkhtark dayman enta fe hayaty bhbkkk❤️❤️❤️❤️`,
};

const giftData: Record<string, GiftData> = {
  ahmed: defaultGift,
  aya: defaultGift,
};

export default giftData;