window.IHR = {
  ver: 1,
  module: {
    title: "1-modul: Inson hayoti davomida rivojlanishi",
    short: "Inson rivojlanishi",
    subtitle: "1-modul · Pearson BTEC · 20 dars",
    author: "Sog‘liqni saqlash va ijtimoiy parvarish fani o‘qituvchisi",
    initials: "IR",
    org: "Shahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi",
    region: "Qashqadaryo viloyati",
    year: "2026–2027 o‘quv yili",
    program: "Pearson BTEC — Sog‘liqni saqlash va ijtimoiy parvarish",
    hours: { jami: 60, darslar: 20, davomiylik: 3, maqsadlar: 3 }
  },

  sections: [
    { n: "A", color: "teal",   title: "A o‘quv maqsadi: Hayot bosqichlari davomida inson o‘sishi va rivojlanishini tushunish" },
    { n: "B", color: "purple", title: "B o‘quv maqsadi: Inson o‘sishi va rivojlanishiga ta’sir qiluvchi omillarni o‘rganish" },
    { n: "C", color: "blue",   title: "C o‘quv maqsadi: Hayot bosqichlari davomida salomatlikni mustahkamlash va parvarishni o‘rganish" }
  ],

  /* [nomi, dars turi, bo'lim indeksi (1=A,2=B,3=C), kod, interaktivlar] */
  topics: [
    ["1-modulga kirish. Hayot bosqichlari va yaxlit rivojlanish (PIES)", "IS/C", 1, "Kirish", ["pies_order"]],
    ["A1 Go‘daklik davrida jismoniy va intellektual rivojlanish (0–2 yosh)", "IS/C", 1, "A1", ["milestones"]],
    ["A1 Go‘daklik davrida hissiy va ijtimoiy rivojlanish: bog‘lanish nazariyalari", "IS/C", 1, "A1", ["attachment"]],
    ["A2 Erta bolalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlanish (3–8 yosh)", "IS/C", 1, "A2", ["play_match"]],
    ["A3 O‘smirlik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlanish (9–18 yosh)", "IS/C", 1, "A3"],
    ["A4 Erta kattalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlanish (19–45 yosh)", "IS/C", 1, "A4"],
    ["A5 O‘rta kattalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlanish (46–65 yosh)", "IS/C", 1, "A5"],
    ["A6 Keksalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlanish (65+ yosh)", "IS/C", 1, "A6", ["pies_order"]],
    ["Rivojlanishga ta’sir qiluvchi omillarga kirish", "IS/C", 2, "B kirish", ["factors_sort"]],
    ["B1 Genetik omillar va «Tabiat va tarbiya» bahsi", "IS/C", 2, "B1"],
    ["B2 Turmush tarzi omillari va ona salomatligi", "IS/C/GS", 2, "B2", ["health_calc"]],
    ["B3 Sog‘liqni saqlashdagi tengsizliklar va tibbiy yordamdan foydalanish", "IS/C", 2, "B3"],
    ["B4 Atrof-muhit, iqtisodiy va kasbiy ta’sirlar", "IS/C", 2, "B4", ["factors_sort"]],
    ["Bir nechta omillarning o‘zaro ta’siri va 1.1-baholash topshirig‘i", "IS/C", 2, "1.1-baholash"],
    ["Salomatlikni mustahkamlashga kirish", "IS/C", 3, "C kirish"],
    ["C1 Turli hayot bosqichlarida uchraydigan keng tarqalgan sog‘liq holatlari", "IS/C", 3, "C1", ["cond_match"]],
    ["C2 Salomatlikni mustahkamlash va kasalliklarning oldini olish strategiyalari", "IS/C", 3, "C2"],
    ["C3 Sog‘liqni saqlash va ijtimoiy parvarish mutaxassislarining rollari", "IS/C/GS", 3, "C3", ["roles_match"]],
    ["C4 Ko‘p tarmoqli (multidisiplinar) va shaxsga yo‘naltirilgan parvarish", "IS/C", 3, "C4"],
    ["Shaxsga yo‘naltirilgan parvarish va salomatlikni mustahkamlash bo‘yicha takrorlash (1.2-baholash)", "IS", 3, "1.2-baholash"]
  ]
};
