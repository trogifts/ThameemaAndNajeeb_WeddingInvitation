/**
 * FATHIMATH THAMEEMA WAFIYYA & MOHAMMED NAJEEB -- WEDDING INVITATION
 * CENTRAL CONFIGURATION FILE
 */

const weddingConfig = {

  /* ---- COUPLE ------------------------------------------------- */
  brideName: "Fathimath Thameema Wafiyya",
  groomName: "Mohammed Najeeb",
  displayName: "Fathimath Thameema Wafiyya & Mohammed Najeeb",

  /* ---- NIKAH CEREMONY ----------------------------------------- */
  wedding: {
    date: "2026-12-23",       // ISO YYYY-MM-DD
    time: "16:15",            // 24-hour HH:MM (After Asar Namaz)
    timeDisplay: "After Asar Namaz",
    dateDisplay: "Wednesday, 23 December 2026",
    hijriDate: "١٤ رجب ١٤٤٨ هـ",
    hijriDisplay: "14 Rajab 1448 AH",
    venue: "Groom's Residence",
    location: "Chembirika, Kasaragod",
    mapsUrl: "https://maps.app.goo.gl/WQ8y82bCjZhphhzv8?g_st=ac",
    timeZone: "Asia/Kolkata"
  },

  /* ---- WEDDING RECEPTION -------------------------------------- */
  reception: {
    date: "2026-12-23",
    time: "18:00",
    timeDisplay: "6:00 PM Onwards",
    dateDisplay: "Wednesday, 23 December 2026",
    hijriDate: "١٤ رجب ١٤٤٨ هـ",
    hijriDisplay: "14 Rajab 1448 AH",
    venue: "Kolikkadavu House",
    location: "Panalam, Kasaragod",
    mapsUrl: "https://maps.app.goo.gl/6DRdp1D1d8db4sk57?g_st=ac",
    timeZone: "Asia/Kolkata"
  },

  /* ---- DATES -------------------------------------------------- */
  dates: {
    gregorian: "23 December 2026",
    gregorianShort: "23 . 12 . 2026",
    hijriArabic: "١٤ رجب ١٤٤٨ هـ",
    hijriEnglish: "14 Rajab 1448 AH",
    combined: "Wednesday, 23 December 2026 · 14 Rajab 1448 AH"
  },

  /* ---- FAMILY ------------------------------------------------- */
  family: {
    brideFather: "Mr. Zainudeen Kolikkadavu",
    brideMother: "Mrs. Ayshat Thahira",
    brideResidence: "Kolikkadavu House, Panalam, Kasaragod",
    groomFather: "Late Ibrahim K. M",
    groomMother: "Mrs. Jameela",
  },

  /* ---- CONTACT & RSVP ---------------------------------------- */
  contact: {
    whatsappNumber: "",
    rsvpDeadline: "",
  },

  /* ---- AUDIO -------------------------------------------------- */
  audio: {
    backgroundMusic: "assets/audio/wedding-music.mp3",
    volume: 0.55,
  },

  /* ---- META / SEO --------------------------------------------- */
  meta: {
    title: "Fathimath Thameema Wafiyya & Mohammed Najeeb — Wedding Invitation",
    description: "Mr. Zainudeen Kolikkadavu & Mrs. Ayshat Thahira cordially invite you to the wedding ceremony of their daughter Fathimath Thameema Wafiyya & Mohammed Najeeb on Wednesday, 23 December 2026 in Kasaragod.",
    themeColor: "#2C0712",
    ogImage: "assets/images/og-image.jpg",
  },

  /* ---- INVITATION MESSAGE ------------------------------------ */
  invitationMessage:
  "With hearts full of gratitude to Allah, Mr. Zainudeen Kolikkadavu & Mrs. Ayshat Thahira " +
    "of Kolikkadavu House, Panalam, Kasaragod cordially invite you to the auspicious occasion " +
    "of the wedding ceremony of our daughter Fathimath Thameema Wafiyya with Mohammed Najeeb. " +
    "We delightedly seek your esteemed presence and heartfelt duas to grace the occasion.",

  /* ---- CLOSING DUA ------------------------------------------ */
  closingMessage: "We delightedly seek your esteemed presence to grace the occasion.",

};

if (typeof module !== "undefined") module.exports = weddingConfig;
