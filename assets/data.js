window.IHR = {
  ver: 1,
  module: {
    title: "1-modul: Inson hayoti davomida rivojlanişi",
    short: "Inson rivojlanişi",
    subtitle: "1-modul · Pearson BTEC · 20 dars",
    author: "Majidova Nigina",
    initials: "MN",
    org: "Şahrisabz Abu Ali ibn Sino nomidagi jamoat salomatligi texnikumi",
    region: "Qaşqadaryo viloyati",
    year: "2026–2027 öquv yili",
    program: "Pearson BTEC — Soğliqni saqlaş va ijtimoiy parvariş",
    hours: { jami: 60, darslar: 20, davomiylik: 3, maqsadlar: 3 }
  },

  sections: [
    { n: "A", color: "teal",   title: "A öquv maqsadi: Hayot bosqiçlari davomida inson ösişi va rivojlanişini tuşuniş" },
    { n: "B", color: "purple", title: "B öquv maqsadi: Inson ösişi va rivojlanişiga taʼsir qiluvçi omillarni örganiş" },
    { n: "C", color: "blue",   title: "C öquv maqsadi: Hayot bosqiçlari davomida salomatlikni mustahkamlaş va parvarişni örganiş" }
  ],

  /* [nomi, dars turi, bo'lim indeksi (1=A,2=B,3=C), kod, interaktivlar] */
  topics: [
    ["1-modulga kiriş. Hayot bosqiçlari va yaxlit rivojlaniş (PIES)", "IS/C", 1, "Kiriş", ["pies_order"]],
    ["A1 Gödaklik davrida jismoniy va intellektual rivojlaniş (0–2 yoş)", "IS/C", 1, "A1", ["milestones"]],
    ["A1 Gödaklik davrida hissiy va ijtimoiy rivojlaniş: boğlaniş nazariyalari", "IS/C", 1, "A1", ["attachment"]],
    ["A2 Erta bolalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlaniş (3–8 yoş)", "IS/C", 1, "A2", ["play_match"]],
    ["A3 Ösmirlik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlaniş (9–18 yoş)", "IS/C", 1, "A3"],
    ["A4 Erta kattalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlaniş (19–45 yoş)", "IS/C", 1, "A4"],
    ["A5 Örta kattalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlaniş (46–65 yoş)", "IS/C", 1, "A5"],
    ["A6 Keksalik davrida jismoniy, intellektual, hissiy va ijtimoiy rivojlaniş (65+ yoş)", "IS/C", 1, "A6", ["pies_order"]],
    ["Rivojlanişga taʼsir qiluvçi omillarga kiriş", "IS/C", 2, "B kiriş", ["factors_sort"]],
    ["B1 Genetik omillar va «Tabiat va tarbiya» bahsi", "IS/C", 2, "B1"],
    ["B2 Turmuş tarzi omillari va ona salomatligi", "IS/C/GS", 2, "B2", ["health_calc"]],
    ["B3 Soğliqni saqlaşdagi tengsizliklar va tibbiy yordamdan foydalaniş", "IS/C", 2, "B3"],
    ["B4 Atrof-muhit, iqtisodiy va kasbiy taʼsirlar", "IS/C", 2, "B4", ["factors_sort"]],
    ["Bir neçta omillarning özaro taʼsiri va 1.1-baholaş topşiriği", "IS/C", 2, "1.1-baholaş"],
    ["Salomatlikni mustahkamlaşga kiriş", "IS/C", 3, "C kiriş"],
    ["C1 Turli hayot bosqiçlarida uçraydigan keng tarqalgan soğliq holatlari", "IS/C", 3, "C1", ["cond_match"]],
    ["C2 Salomatlikni mustahkamlaş va kasalliklarning oldini oliş strategiyalari", "IS/C", 3, "C2"],
    ["C3 Soğliqni saqlaş va ijtimoiy parvariş mutaxassislarining rollari", "IS/C/GS", 3, "C3", ["roles_match"]],
    ["C4 Köp tarmoqli (multidisiplinar) va şaxsga yönaltirilgan parvariş", "IS/C", 3, "C4"],
    ["Şaxsga yönaltirilgan parvariş va salomatlikni mustahkamlaş böyiça takrorlaş (1.2-baholaş)", "IS", 3, "1.2-baholaş"]
  ]
};
