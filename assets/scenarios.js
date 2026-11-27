window.IHR_S = window.IHR_S || {};
window.IHR_S.all = [
  {
    id: "boglanish",
    title: "Gödakda boğlaniş va erta rivojlaniş",
    stage: "A1 · Gödaklik (0–2 yoş)",
    level: "Oson",
    intro: "Siz poliklinika hamşirasiz. 14 oylik Jasurni onasi rejali körikka olib keldi. Ona işga çiqqanidan beri bolaning tez-tez yiğlaşi va begonalardan çöçişidan xavotirda.",
    start: "n1",
    nodes: {
      n1: {
        text: "Körikda Jasur onasi xonadan bir daqiqaga çiqqanda yiğladi, ona qaytib quçoqlaganda esa 20 soniyada tinçlanib, öyinçoq bilan öynaşda davom etdi. Böyi va vazni meʼyorda, 5–6 ta söz aytadi.",
        opts: [
          { t: "Onani tinçlantiriş: bu Ainsworth böyiça «işonçli boğlaniş» belgisi ekanini tuşuntiriş va öyin/muloqotni davom ettirişni tavsiya qiliş", next: "n2", ok: true, fb: "Töğri! Ona ketganda xavotirlanib, qaytganda tez tinçlaniş işonçli boğlanişning soğlom belgisidir." },
          { t: "Bolada oğir ruhiy buziliş bor deb zudlik bilan statsionarga yotqizişni aytiş", next: "e3", ok: false, fb: "Ajraliş xavotiri 14 oylik gödakda tabiiy bosqiç; asossiz qörqitiş notöğri." },
          { t: "Onaga bolani umuman quçoqlamaslikni, yiğlasa eʼtibor bermaslikni maslahat beriş", next: "e2", ok: false, fb: "Hissiy javob bermaslik işonçsiz boğlaniş xavfini oşiradi." }
        ]
      },
      n2: {
        text: "Ona: «Jasur hali 2 sözli gap aytmayapti, faqat 5–6 söz aytadi va endi mustaqil yurayapti. Bu normalmi?» deb söraydi.",
        opts: [
          { t: "14 oyda ilk sözlar va mustaqil yuriş meʼyorga mosligini tuşuntiriş, har kuni kitob körsatiş va suhbatlaşiş orqali nutqni rağbatlantirişni tavsiya etiş", next: "e1", ok: true, fb: "Töğri. 12–15 oyda ilk sözlar va yuriş meʼyoriy körsatkiç, 2 sözli iboralar odatda 18–24 oyda paydo böladi." },
          { t: "Bolaga kuniga 4 soat telefon/multfilm qöyib berişni tavsiya qiliş", next: "e2", ok: false, fb: "JSST 2 yoşgaça ekran vaqtini çeklaşni tavsiya etadi; jonli muloqot muhim." }
        ]
      },
      e1: { end: true, result: "good", text: "Ona tinçlandi, gödakning jismoniy, intellektual va hissiy rivojlanişi töğri baholandi. Işonçli boğlaniş va rağbatlantiruvçi muhit kelajakdagi rivojlaniş poydevoridir." },
      e2: { end: true, result: "ok", text: "Asosiy xavf yöq, ammo onaga zamonaviy dalillarga asoslangan (JSST va Bowlby/Ainsworth) maslahat berilmadi." },
      e3: { end: true, result: "bad", text: "Asossiz taşxis onada kuçli stress uyğotdi va tibbiy xizmatga işonç pasaydi. Yoşga xos rivojlaniş meʼyorlarini aniq biliş zarur." }
    }
  },
  {
    id: "osmir_kiberbulling",
    title: "Ösmir, tengdoşlar bosimi va kiberbulling",
    stage: "A3 · Ösmirlik (9–18 yoş)",
    level: "Örta",
    intro: "Siz maktab hamşirasiz. 14 yoşli Malika tez-tez boş oğriği va çarçoq bilan xonangizga kirmoqda. Suhbatda uning uyqusi buzilgani va maktabga kelgisi kelmayotgani maʼlum böldi.",
    start: "n1",
    nodes: {
      n1: {
        text: "Malika işonib aytadiki, ijtimoiy tarmoqda uning taşqi körinişi haqida salbiy izohlar yozişyapti, sinfdoşlari esa «zamonaviy böliş uçun» elektron sigareta sinab körişga undayapti.",
        opts: [
          { t: "Malikani hukm qilmasdan faol tinglaş, his-tuyğularini tasdiqlaş, dalillarni saqlaş va xavfsizlik rejasini birga muhokama qiliş", next: "n2", ok: true, fb: "Töğri! Ösmirda işonçli muloqot va ayblamasdan qöllab-quvvatlaş birinçi qadam." },
          { t: "«Özing telefon işlatmasang bunday bölmasdi» deb uni ayblaş", next: "e3", ok: false, fb: "Jabrlanuvçini ayblaş ösmirning özini baholaşini yanada tuşiradi va yordam söraşdan qaytaradi." },
          { t: "Faqat boş oğriği haqida gapirib, ijtimoiy tarmoq mavzusini eʼtiborsiz qoldiriş", next: "e2", ok: false, fb: "Psixosomatik şikoyatlar ortidagi hissiy sabab hal qilinmay qoladi." }
        ]
      },
      n2: {
        text: "Keyingi bosqiçda kiberbulling va tengdoşlar bosimini hal qiliş uçun qanday jamoaviy harakat töğri?",
        opts: [
          { t: "Malikaning roziligi bilan ota-ona va maktab psixologini jalb qiliş, onlayn xavfsizlik (bloklaş, şikoyat) va tengdoşlar bosimiga «yöq» deyiş könikmalarini maşq qiliş", next: "e1", ok: true, fb: "Aʼlo! Köp tomonlama qöllab-quvvatlaş (oila + psixolog + tibbiy xodim) eng samarali yondaşuv." },
          { t: "Malikaga sinfdoşlariga xuddi şunday haqorat bilan javob qaytarişni maslahat beriş", next: "e3", ok: false, fb: "Qarama-qarşi tajovuz kiberbullingni kuçaytiradi." }
        ]
      },
      e1: { end: true, result: "good", text: "Malika özini xavfsiz his qildi, psixolog va ota-onasi bilan birga qöllab-quvvatlandi. Uyqusi va öziga işonçi tiklandi." },
      e2: { end: true, result: "ok", text: "Jismoniy belgi yumşadi, lekin kiberbulling va ruhiy bosim davom etdi." },
      e3: { end: true, result: "bad", text: "Malika özini yolğiz his qilib yordamdan voz keçdi va xavotir/depressiya xavfi ortdi." }
    }
  },
  {
    id: "orta_kattalik_stress",
    title: "Örta kattalikda parvariş yuki va stress",
    stage: "A5 · Örta kattalik (46–65 yoş)",
    level: "Örta",
    intro: "53 yoşli Dilnoza opa ham töliq stavkada işlaydi, ham insult ötkazgan keksa onasini parvariş qiladi. Qabulda qon bosimi 155/95, uyqusizlik va issiq quyilişlaridan şikoyat qildi.",
    start: "n1",
    nodes: {
      n1: {
        text: "Dilnoza opa: «Özimga vaqtim yöq, ovqatni yöl-yölakay yeyman, keçalari 4–5 soat uxlayman. Menopauza ham boşlandi şekilli» deydi.",
        opts: [
          { t: "Şifokor körigi (qon bosimi va menopauza bahosi) hamda stress, uyqu, ovqatlaniş va oilaviy parvariş yukini kamaytiriş böyiça yaxlit reja tuziş", next: "n2", ok: true, fb: "Töğri! Örta kattalikda jismoniy (menopauza, AB) va hissiy/ijtimoiy (parvariş yuki) omillar birga baholanadi." },
          { t: "«Bu yoşda hamma şunday böladi, çidaş kerak» deb heç qanday tavsiya bermaslik", next: "e3", ok: false, fb: "Nazoratsiz gipertoniya va surunkali stress yurak-qon tomir asoratlariga olib keladi." },
          { t: "Faqat qon bosimini ölçab, turmuş tarzi va parvariş yuki haqida söramaslik", next: "e2", ok: false, fb: "Sababiy omillar (uyqu, stress, ovqatlaniş) eʼtibordan çetda qoladi." }
        ]
      },
      n2: {
        text: "Parvariş qiluvçi oila aʼzosi sifatida Dilnoza opaning farovonligini qanday qöllab-quvvatlaş mumkin?",
        opts: [
          { t: "Ijtimoiy parvariş xizmatlari, oila aʼzolari bilan navbatçilikni bölişiş, haftasiga 150 daqiqa yengil yuriş va muntazam skriningni tavsiya etiş", next: "e1", ok: true, fb: "Töğri. Parvariş qiluvçining özi ham qöllab-quvvatlanişi şart." },
          { t: "Onasini parvariş qilişni töxtatib, işdan böşaşga majburlaş", next: "e2", ok: false, fb: "Şaxsga yönaltirilgan yondaşuvda qarorni bemor bilan birga, muvozanatli yeçimlar asosida tanlaş kerak." }
        ]
      },
      e1: { end: true, result: "good", text: "Dilnoza opaning qon bosimi nazoratga olindi, menopauza böyiça şifokor maslahati va ijtimoiy yordam orqali farovonligi tiklandi." },
      e2: { end: true, result: "ok", text: "Qisman yordam körsatildi, lekin surunkali stress omillari töliq hal qilinmadi." },
      e3: { end: true, result: "bad", text: "Gipertoniya va çarçaş kuçayib, gipertonik kriz xavfi ortdi." }
    }
  },
  {
    id: "keksalik_harakat",
    title: "Keksa yoşda harakatlaniş va yolğizlik",
    stage: "A6 · Keksalik (65+ yoş)",
    level: "Örta",
    intro: "76 yoşli Karim bobo yolğiz yaşaydi. Yaqinda uyda sirpanib yiqilib tuşgan, şundan beri taşqariga çiqişdan qörqadi va döstlari bilan körişmay qöygan.",
    start: "n1",
    nodes: {
      n1: {
        text: "Bobo böğimlarida oğriq (artrit) va suyak zaifligi (osteoporoz) borligini, dökonga borişga qiynalayotganini aytadi. Kayfiyati tuşkun.",
        opts: [
          { t: "Uy xavfsizligini baholaş (tutqiçlar, yoruğlik, sirpanmaydigan gilam), fizioterapevt va ijtimoiy işçini jalb etiş hamda boboning öz xohişlarini tinglaş", next: "n2", ok: true, fb: "Töğri! Jismoniy xavfsizlik + mustaqillikni saqlaş + ijtimoiy aloqa birgalikda hal qilinadi." },
          { t: "Yiqilmasligi uçun boboga umuman örnidan turmaslikni aytiş", next: "e3", ok: false, fb: "Harakatsizlik muşak va suyak zaifligini hamda depressiyani tezlaştiradi." },
          { t: "Faqat oğriq qoldiruvçi tabletka yozib beriş bilan çeklaniş", next: "e2", ok: false, fb: "Uy xavfsizligi va ijtimoiy izolyatsiya muammosi hal bölmaydi." }
        ]
      },
      n2: {
        text: "Yolğizlik va ijtimoiy izolyatsiyani kamaytiriş uçun qaysi qadam eng foydali?",
        opts: [
          { t: "Boboning qiziqişiga mos mahalla/keksalar klubi, qöşnilar va oila bilan muntazam uçraşuvlar hamda xavfsiz yuriş rejasini birga tuziş", next: "e1", ok: true, fb: "Aʼlo! Faol qariş va şaxsga yönaltirilgan reja ruhiy hamda jismoniy salomatlikni yaxşilaydi." },
          { t: "Bobo bilan maslahatlaşmasdan uni darhol qariyalar uyiga joylaştiriş", next: "e3", ok: false, fb: "Şaxsning avtonomiyasi va mustaqillik istagi hurmat qilinişi şart." }
        ]
      },
      e1: { end: true, result: "good", text: "Karim bobo uyida xavfsiz moslamalar va fizioterapiya yordamida işonç bilan yura boşladi, ijtimoiy aloqalari tiklandi." },
      e2: { end: true, result: "ok", text: "Oğriq kamaydi, ammo yiqiliş qörquvi va yolğizlik saqlanib qoldi." },
      e3: { end: true, result: "bad", text: "Bobo mustaqilligini yöqotganini his qilib, jismoniy va ruhiy holati keskin yomonlaşdi." }
    }
  },
  {
    id: "genetik_omil",
    title: "Genetik holat va atrof-muhit özaro taʼsiri",
    stage: "B1/B4 · Omillar özaro taʼsiri",
    level: "Qiyin",
    intro: "9 yoşli Sardorda kistoz fibroz (irsiy kasallik) taşxisi bor. Oila kam daromadli, uyi biroz zax va ota-onasi dori-darmon hamda parhezni boşqarişda qiynalmoqda.",
    start: "n1",
    nodes: {
      n1: {
        text: "Bu vaziyatda Sardorning rivojlanişiga qaysi omillar birgalikda taʼsir qilmoqda?",
        opts: [
          { t: "Genetik omil (kistoz fibroz) + atrof-muhit (zax uy-joy nafas yöllarini oğirlaştiradi) + ijtimoiy-iqtisodiy omil (daromad va xizmatlardan foydalaniş)", next: "n2", ok: true, fb: "Töğri! B öquv maqsadida bir neçta omillarning özaro taʼsirini köra biliş eng muhim könikma." },
          { t: "Faqat genetik omil; uy şaroiti va daromadning heç qanday taʼsiri yöq", next: "e3", ok: false, fb: "Zax va moğorli havo kistoz fibrozda öpka infeksiyalarini keskin köpaytiradi." },
          { t: "Faqat bolaning öz turmuş tarzi aybdor", next: "e3", ok: false, fb: "Kistoz fibroz — tuğma genetik kasallik, bola bunga aybdor emas." }
        ]
      },
      n2: {
        text: "Sardor va uning oilasini qöllab-quvvatlaş uçun qanday yondaşuv eng töğri?",
        opts: [
          { t: "Pulmonolog, fizioterapevt (nafas gimnastikasi), dietolog (yuqori kaloriyali ovqat) va ijtimoiy işçini (uy-joy va imtiyozli dorilar) birgalikda jalb qiliş", next: "e1", ok: true, fb: "Aʼlo! Genetik kasallikni özgartirib bölmasa-da, muhit va parvarişni yaxşilaş hayot sifatini keskin oşiradi." },
          { t: "Sardorni maktabga borişdan butunlay çetlatiş", next: "e2", ok: false, fb: "Taʼlim va ijtimoiy rivojlanişni xavfsiz şaroitda davom ettiriş muhim." }
        ]
      },
      e1: { end: true, result: "good", text: "Kompleks tibbiy va ijtimoiy qöllab-quvvatlaş tufayli Sardorning öpka infeksiyalari kamaydi va maktabda muvaffaqiyatli öqişda davom etdi." },
      e2: { end: true, result: "ok", text: "Tibbiy nazorat bor, lekin bolaning intellektual va ijtimoiy rivojlanişi çeklanib qoldi." },
      e3: { end: true, result: "bad", text: "Atrof-muhit va ijtimoiy omillar eʼtiborsiz qolgani uçun kasallik tez-tez zörayib bordi." }
    }
  },
  {
    id: "mdt_parvarish",
    title: "Köp tarmoqli jamoa (MDT) yiğilişi",
    stage: "C3/C4 · Şaxsga yönaltirilgan parvariş",
    level: "Qiyin",
    intro: "68 yoşli Rustam aka yengil insultdan keyin uyiga qaytişga tayyorlanmoqda. Unda öng qölda kuçsizlik, nutqda biroz qiynaliş va 2-tur qandli diabet bor.",
    start: "n1",
    nodes: {
      n1: {
        text: "MDT yiğilişida parvariş rejasini tuzişda kimlar qatnaşişi va markazda kim turişi kerak?",
        opts: [
          { t: "Markazda Rustam aka va uning oilasi; jamoada şifokor, hamşira, fizioterapevt, logoped, dietolog va ijtimoiy işçi", next: "n2", ok: true, fb: "Töğri! Şaxsga yönaltirilgan parvarişda bemorning özi qaror qabul qilişda faol iştirok etadi." },
          { t: "Faqat şifokor bir özi yopiq qaror qabul qiladi, bemordan söraş şart emas", next: "e3", ok: false, fb: "Bu şaxsga yönaltirilgan parvariş tamoyiliga zid." },
          { t: "Faqat hamşira va qöşnilar", next: "e2", ok: false, fb: "Insult va diabetda fizioterapevt, logoped va dietolog yordami juda muhim." }
        ]
      },
      n2: {
        text: "MDT aʼzolari örtasida axborot almaşinuvi yomon bölsa nima sodir bölişi mumkin va uni qanday oldini olamiz?",
        opts: [
          { t: "Qarama-qarşi tavsiyalar va dori xatolari yuz berişi mumkin; yeçim — yagona parvariş rejasi, muntazam MDT yiğilişlari va aniq hujjatlaştiriş", next: "e1", ok: true, fb: "Aʼlo! Muvofiqlaştirilgan muloqot xavfsizlik va parvariş sifatini taʼminlaydi." },
          { t: "Har bir mutaxassis boşqalarga aytmasdan alohida daftar yuritişi kerak", next: "e3", ok: false, fb: "Alohida va yopiq yozuvlar takrorlaniş va xavfli xatolarga olib keladi." }
        ]
      },
      e1: { end: true, result: "good", text: "Rustam aka öz maqsadlariga (mustaqil çoy içiş va boğda yuriş) moslaştirilgan MDT reja asosida tez tiklandi." },
      e2: { end: true, result: "ok", text: "Bemor uyga qaytdi, ammo ayrim mutaxassislar jalb qilinmagani uçun tiklaniş sekin keçdi." },
      e3: { end: true, result: "bad", text: "Muvofiqlaştiriş yetişmagani va bemor fikri inobatga olinmagani uçun qayta kasalxonaga yotiş xavfi yuzaga keldi." }
    }
  }
];
