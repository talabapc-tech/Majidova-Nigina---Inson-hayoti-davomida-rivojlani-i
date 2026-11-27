window.IHR_S = window.IHR_S || {};
window.IHR_S.all = [
  {
    id: "boglanish",
    title: "Go‘dakda bog‘lanish va erta rivojlanish",
    stage: "A1 · Go‘daklik (0–2 yosh)",
    level: "Oson",
    intro: "Siz poliklinika hamshirasiz. 14 oylik Jasurni onasi rejali ko‘rikka olib keldi. Ona ishga chiqqanidan beri bolaning tez-tez yig‘lashi va begonalardan cho‘chishidan xavotirda.",
    start: "n1",
    nodes: {
      n1: {
        text: "Ko‘rikda Jasur onasi xonadan bir daqiqaga chiqqanda yig‘ladi, ona qaytib quchoqlaganda esa 20 soniyada tinchlanib, o‘yinchoq bilan o‘ynashda davom etdi. Bo‘yi va vazni me’yorda, 5–6 ta so‘z aytadi.",
        opts: [
          { t: "Onani tinchlantirish: bu Ainsworth bo‘yicha «ishonchli bog‘lanish» belgisi ekanini tushuntirish va o‘yin/muloqotni davom ettirishni tavsiya qilish", next: "n2", ok: true, fb: "To‘g‘ri! Ona ketganda xavotirlanib, qaytganda tez tinchlanish ishonchli bog‘lanishning sog‘lom belgisidir." },
          { t: "Bolada og‘ir ruhiy buzilish bor deb zudlik bilan statsionarga yotqizishni aytish", next: "e3", ok: false, fb: "Ajralish xavotiri 14 oylik go‘dakda tabiiy bosqich; asossiz qo‘rqitish noto‘g‘ri." },
          { t: "Onaga bolani umuman quchoqlamaslikni, yig‘lasa e’tibor bermaslikni maslahat berish", next: "e2", ok: false, fb: "Hissiy javob bermaslik ishonchsiz bog‘lanish xavfini oshiradi." }
        ]
      },
      n2: {
        text: "Ona: «Jasur hali 2 so‘zli gap aytmayapti, faqat 5–6 so‘z aytadi va endi mustaqil yurayapti. Bu normalmi?» deb so‘raydi.",
        opts: [
          { t: "14 oyda ilk so‘zlar va mustaqil yurish me’yorga mosligini tushuntirish, har kuni kitob ko‘rsatish va suhbatlashish orqali nutqni rag‘batlantirishni tavsiya etish", next: "e1", ok: true, fb: "To‘g‘ri. 12–15 oyda ilk so‘zlar va yurish me’yoriy ko‘rsatkich, 2 so‘zli iboralar odatda 18–24 oyda paydo bo‘ladi." },
          { t: "Bolaga kuniga 4 soat telefon/multfilm qo‘yib berishni tavsiya qilish", next: "e2", ok: false, fb: "JSST 2 yoshgacha ekran vaqtini cheklashni tavsiya etadi; jonli muloqot muhim." }
        ]
      },
      e1: { end: true, result: "good", text: "Ona tinchlandi, go‘dakning jismoniy, intellektual va hissiy rivojlanishi to‘g‘ri baholandi. Ishonchli bog‘lanish va rag‘batlantiruvchi muhit kelajakdagi rivojlanish poydevoridir." },
      e2: { end: true, result: "ok", text: "Asosiy xavf yo‘q, ammo onaga zamonaviy dalillarga asoslangan (JSST va Bowlby/Ainsworth) maslahat berilmadi." },
      e3: { end: true, result: "bad", text: "Asossiz tashxis onada kuchli stress uyg‘otdi va tibbiy xizmatga ishonch pasaydi. Yoshga xos rivojlanish me’yorlarini aniq bilish zarur." }
    }
  },
  {
    id: "osmir_kiberbulling",
    title: "O‘smir, tengdoshlar bosimi va kiberbulling",
    stage: "A3 · O‘smirlik (9–18 yosh)",
    level: "O‘rta",
    intro: "Siz maktab hamshirasiz. 14 yoshli Malika tez-tez bosh og‘rig‘i va charchoq bilan xonangizga kirmoqda. Suhbatda uning uyqusi buzilgani va maktabga kelgisi kelmayotgani ma’lum bo‘ldi.",
    start: "n1",
    nodes: {
      n1: {
        text: "Malika ishonib aytadiki, ijtimoiy tarmoqda uning tashqi ko‘rinishi haqida salbiy izohlar yozishyapti, sinfdoshlari esa «zamonaviy bo‘lish uchun» elektron sigareta sinab ko‘rishga undayapti.",
        opts: [
          { t: "Malikani hukm qilmasdan faol tinglash, his-tuyg‘ularini tasdiqlash, dalillarni saqlash va xavfsizlik rejasini birga muhokama qilish", next: "n2", ok: true, fb: "To‘g‘ri! O‘smirda ishonchli muloqot va ayblamasdan qo‘llab-quvvatlash birinchi qadam." },
          { t: "«O‘zing telefon ishlatmasang bunday bo‘lmasdi» deb uni ayblash", next: "e3", ok: false, fb: "Jabrlanuvchini ayblash o‘smirning o‘zini baholashini yanada tushiradi va yordam so‘rashdan qaytaradi." },
          { t: "Faqat bosh og‘rig‘i haqida gapirib, ijtimoiy tarmoq mavzusini e’tiborsiz qoldirish", next: "e2", ok: false, fb: "Psixosomatik shikoyatlar ortidagi hissiy sabab hal qilinmay qoladi." }
        ]
      },
      n2: {
        text: "Keyingi bosqichda kiberbulling va tengdoshlar bosimini hal qilish uchun qanday jamoaviy harakat to‘g‘ri?",
        opts: [
          { t: "Malikaning roziligi bilan ota-ona va maktab psixologini jalb qilish, onlayn xavfsizlik (bloklash, shikoyat) va tengdoshlar bosimiga «yo‘q» deyish ko‘nikmalarini mashq qilish", next: "e1", ok: true, fb: "A’lo! Ko‘p tomonlama qo‘llab-quvvatlash (oila + psixolog + tibbiy xodim) eng samarali yondashuv." },
          { t: "Malikaga sinfdoshlariga xuddi shunday haqorat bilan javob qaytarishni maslahat berish", next: "e3", ok: false, fb: "Qarama-qarshi tajovuz kiberbullingni kuchaytiradi." }
        ]
      },
      e1: { end: true, result: "good", text: "Malika o‘zini xavfsiz his qildi, psixolog va ota-onasi bilan birga qo‘llab-quvvatlandi. Uyqusi va o‘ziga ishonchi tiklandi." },
      e2: { end: true, result: "ok", text: "Jismoniy belgi yumshadi, lekin kiberbulling va ruhiy bosim davom etdi." },
      e3: { end: true, result: "bad", text: "Malika o‘zini yolg‘iz his qilib yordamdan voz kechdi va xavotir/depressiya xavfi ortdi." }
    }
  },
  {
    id: "orta_kattalik_stress",
    title: "O‘rta kattalikda parvarish yuki va stress",
    stage: "A5 · O‘rta kattalik (46–65 yosh)",
    level: "O‘rta",
    intro: "53 yoshli Dilnoza opa ham to‘liq stavkada ishlaydi, ham insult o‘tkazgan keksa onasini parvarish qiladi. Qabulda qon bosimi 155/95, uyqusizlik va issiq quyilishlaridan shikoyat qildi.",
    start: "n1",
    nodes: {
      n1: {
        text: "Dilnoza opa: «O‘zimga vaqtim yo‘q, ovqatni yo‘l-yo‘lakay yeyman, kechalari 4–5 soat uxlayman. Menopauza ham boshlandi shekilli» deydi.",
        opts: [
          { t: "Shifokor ko‘rigi (qon bosimi va menopauza bahosi) hamda stress, uyqu, ovqatlanish va oilaviy parvarish yukini kamaytirish bo‘yicha yaxlit reja tuzish", next: "n2", ok: true, fb: "To‘g‘ri! O‘rta kattalikda jismoniy (menopauza, AB) va hissiy/ijtimoiy (parvarish yuki) omillar birga baholanadi." },
          { t: "«Bu yoshda hamma shunday bo‘ladi, chidash kerak» deb hech qanday tavsiya bermaslik", next: "e3", ok: false, fb: "Nazoratsiz gipertoniya va surunkali stress yurak-qon tomir asoratlariga olib keladi." },
          { t: "Faqat qon bosimini o‘lchab, turmush tarzi va parvarish yuki haqida so‘ramaslik", next: "e2", ok: false, fb: "Sababiy omillar (uyqu, stress, ovqatlanish) e’tibordan chetda qoladi." }
        ]
      },
      n2: {
        text: "Parvarish qiluvchi oila a’zosi sifatida Dilnoza opaning farovonligini qanday qo‘llab-quvvatlash mumkin?",
        opts: [
          { t: "Ijtimoiy parvarish xizmatlari, oila a’zolari bilan navbatchilikni bo‘lishish, haftasiga 150 daqiqa yengil yurish va muntazam skriningni tavsiya etish", next: "e1", ok: true, fb: "To‘g‘ri. Parvarish qiluvchining o‘zi ham qo‘llab-quvvatlanishi shart." },
          { t: "Onasini parvarish qilishni to‘xtatib, ishdan bo‘shashga majburlash", next: "e2", ok: false, fb: "Shaxsga yo‘naltirilgan yondashuvda qarorni bemor bilan birga, muvozanatli yechimlar asosida tanlash kerak." }
        ]
      },
      e1: { end: true, result: "good", text: "Dilnoza opaning qon bosimi nazoratga olindi, menopauza bo‘yicha shifokor maslahati va ijtimoiy yordam orqali farovonligi tiklandi." },
      e2: { end: true, result: "ok", text: "Qisman yordam ko‘rsatildi, lekin surunkali stress omillari to‘liq hal qilinmadi." },
      e3: { end: true, result: "bad", text: "Gipertoniya va charchash kuchayib, gipertonik kriz xavfi ortdi." }
    }
  },
  {
    id: "keksalik_harakat",
    title: "Keksa yoshda harakatlanish va yolg‘izlik",
    stage: "A6 · Keksalik (65+ yosh)",
    level: "O‘rta",
    intro: "76 yoshli Karim bobo yolg‘iz yashaydi. Yaqinda uyda sirpanib yiqilib tushgan, shundan beri tashqariga chiqishdan qo‘rqadi va do‘stlari bilan ko‘rishmay qo‘ygan.",
    start: "n1",
    nodes: {
      n1: {
        text: "Bobo bo‘g‘imlarida og‘riq (artrit) va suyak zaifligi (osteoporoz) borligini, do‘konga borishga qiynalayotganini aytadi. Kayfiyati tushkun.",
        opts: [
          { t: "Uy xavfsizligini baholash (tutqichlar, yorug‘lik, sirpanmaydigan gilam), fizioterapevt va ijtimoiy ishchini jalb etish hamda boboning o‘z xohishlarini tinglash", next: "n2", ok: true, fb: "To‘g‘ri! Jismoniy xavfsizlik + mustaqillikni saqlash + ijtimoiy aloqa birgalikda hal qilinadi." },
          { t: "Yiqilmasligi uchun boboga umuman o‘rnidan turmaslikni aytish", next: "e3", ok: false, fb: "Harakatsizlik mushak va suyak zaifligini hamda depressiyani tezlashtiradi." },
          { t: "Faqat og‘riq qoldiruvchi tabletka yozib berish bilan cheklanish", next: "e2", ok: false, fb: "Uy xavfsizligi va ijtimoiy izolyatsiya muammosi hal bo‘lmaydi." }
        ]
      },
      n2: {
        text: "Yolg‘izlik va ijtimoiy izolyatsiyani kamaytirish uchun qaysi qadam eng foydali?",
        opts: [
          { t: "Boboning qiziqishiga mos mahalla/keksalar klubi, qo‘shnilar va oila bilan muntazam uchrashuvlar hamda xavfsiz yurish rejasini birga tuzish", next: "e1", ok: true, fb: "A’lo! Faol qarish va shaxsga yo‘naltirilgan reja ruhiy hamda jismoniy salomatlikni yaxshilaydi." },
          { t: "Bobo bilan maslahatlashmasdan uni darhol qariyalar uyiga joylashtirish", next: "e3", ok: false, fb: "Shaxsning avtonomiyasi va mustaqillik istagi hurmat qilinishi shart." }
        ]
      },
      e1: { end: true, result: "good", text: "Karim bobo uyida xavfsiz moslamalar va fizioterapiya yordamida ishonch bilan yura boshladi, ijtimoiy aloqalari tiklandi." },
      e2: { end: true, result: "ok", text: "Og‘riq kamaydi, ammo yiqilish qo‘rquvi va yolg‘izlik saqlanib qoldi." },
      e3: { end: true, result: "bad", text: "Bobo mustaqilligini yo‘qotganini his qilib, jismoniy va ruhiy holati keskin yomonlashdi." }
    }
  },
  {
    id: "genetik_omil",
    title: "Genetik holat va atrof-muhit o‘zaro ta’siri",
    stage: "B1/B4 · Omillar o‘zaro ta’siri",
    level: "Qiyin",
    intro: "9 yoshli Sardorda kistoz fibroz (irsiy kasallik) tashxisi bor. Oila kam daromadli, uyi biroz zax va ota-onasi dori-darmon hamda parhezni boshqarishda qiynalmoqda.",
    start: "n1",
    nodes: {
      n1: {
        text: "Bu vaziyatda Sardorning rivojlanishiga qaysi omillar birgalikda ta’sir qilmoqda?",
        opts: [
          { t: "Genetik omil (kistoz fibroz) + atrof-muhit (zax uy-joy nafas yo‘llarini og‘irlashtiradi) + ijtimoiy-iqtisodiy omil (daromad va xizmatlardan foydalanish)", next: "n2", ok: true, fb: "To‘g‘ri! B o‘quv maqsadida bir nechta omillarning o‘zaro ta’sirini ko‘ra bilish eng muhim ko‘nikma." },
          { t: "Faqat genetik omil; uy sharoiti va daromadning hech qanday ta’siri yo‘q", next: "e3", ok: false, fb: "Zax va mog‘orli havo kistoz fibrozda o‘pka infeksiyalarini keskin ko‘paytiradi." },
          { t: "Faqat bolaning o‘z turmush tarzi aybdor", next: "e3", ok: false, fb: "Kistoz fibroz — tug‘ma genetik kasallik, bola bunga aybdor emas." }
        ]
      },
      n2: {
        text: "Sardor va uning oilasini qo‘llab-quvvatlash uchun qanday yondashuv eng to‘g‘ri?",
        opts: [
          { t: "Pulmonolog, fizioterapevt (nafas gimnastikasi), dietolog (yuqori kaloriyali ovqat) va ijtimoiy ishchini (uy-joy va imtiyozli dorilar) birgalikda jalb qilish", next: "e1", ok: true, fb: "A’lo! Genetik kasallikni o‘zgartirib bo‘lmasa-da, muhit va parvarishni yaxshilash hayot sifatini keskin oshiradi." },
          { t: "Sardorni maktabga borishdan butunlay chetlatish", next: "e2", ok: false, fb: "Ta’lim va ijtimoiy rivojlanishni xavfsiz sharoitda davom ettirish muhim." }
        ]
      },
      e1: { end: true, result: "good", text: "Kompleks tibbiy va ijtimoiy qo‘llab-quvvatlash tufayli Sardorning o‘pka infeksiyalari kamaydi va maktabda muvaffaqiyatli o‘qishda davom etdi." },
      e2: { end: true, result: "ok", text: "Tibbiy nazorat bor, lekin bolaning intellektual va ijtimoiy rivojlanishi cheklanib qoldi." },
      e3: { end: true, result: "bad", text: "Atrof-muhit va ijtimoiy omillar e’tiborsiz qolgani uchun kasallik tez-tez zo‘rayib bordi." }
    }
  },
  {
    id: "mdt_parvarish",
    title: "Ko‘p tarmoqli jamoa (MDT) yig‘ilishi",
    stage: "C3/C4 · Shaxsga yo‘naltirilgan parvarish",
    level: "Qiyin",
    intro: "68 yoshli Rustam aka yengil insultdan keyin uyiga qaytishga tayyorlanmoqda. Unda o‘ng qo‘lda kuchsizlik, nutqda biroz qiynalish va 2-tur qandli diabet bor.",
    start: "n1",
    nodes: {
      n1: {
        text: "MDT yig‘ilishida parvarish rejasini tuzishda kimlar qatnashishi va markazda kim turishi kerak?",
        opts: [
          { t: "Markazda Rustam aka va uning oilasi; jamoada shifokor, hamshira, fizioterapevt, logoped, dietolog va ijtimoiy ishchi", next: "n2", ok: true, fb: "To‘g‘ri! Shaxsga yo‘naltirilgan parvarishda bemorning o‘zi qaror qabul qilishda faol ishtirok etadi." },
          { t: "Faqat shifokor bir o‘zi yopiq qaror qabul qiladi, bemordan so‘rash shart emas", next: "e3", ok: false, fb: "Bu shaxsga yo‘naltirilgan parvarish tamoyiliga zid." },
          { t: "Faqat hamshira va qo‘shnilar", next: "e2", ok: false, fb: "Insult va diabetda fizioterapevt, logoped va dietolog yordami juda muhim." }
        ]
      },
      n2: {
        text: "MDT a’zolari o‘rtasida axborot almashinuvi yomon bo‘lsa nima sodir bo‘lishi mumkin va uni qanday oldini olamiz?",
        opts: [
          { t: "Qarama-qarshi tavsiyalar va dori xatolari yuz berishi mumkin; yechim — yagona parvarish rejasi, muntazam MDT yig‘ilishlari va aniq hujjatlashtirish", next: "e1", ok: true, fb: "A’lo! Muvofiqlashtirilgan muloqot xavfsizlik va parvarish sifatini ta’minlaydi." },
          { t: "Har bir mutaxassis boshqalarga aytmasdan alohida daftar yuritishi kerak", next: "e3", ok: false, fb: "Alohida va yopiq yozuvlar takrorlanish va xavfli xatolarga olib keladi." }
        ]
      },
      e1: { end: true, result: "good", text: "Rustam aka o‘z maqsadlariga (mustaqil choy ichish va bog‘da yurish) moslashtirilgan MDT reja asosida tez tiklandi." },
      e2: { end: true, result: "ok", text: "Bemor uyga qaytdi, ammo ayrim mutaxassislar jalb qilinmagani uchun tiklanish sekin kechdi." },
      e3: { end: true, result: "bad", text: "Muvofiqlashtirish yetishmagani va bemor fikri inobatga olinmagani uchun qayta kasalxonaga yotish xavfi yuzaga keldi." }
    }
  }
];
