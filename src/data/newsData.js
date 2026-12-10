const MONTH_MAP = {
    'yanvar': 0,
    'fevral': 1,
    'mart': 2,
    'aprel': 3,
    'may': 4,
    'iyun': 5,
    'iyul': 6,
    'avgust': 7,
    'sentabr': 8,
    'sentyabr': 8,
    'oktyabr': 9,
    'noyabr': 10,
    'dekabr': 11
};

export const isRealTimeToday = (dateStr) => {
    if (!dateStr || typeof dateStr !== 'string') return false;
    const clean = dateStr.trim().toLowerCase();
    if (clean === 'bugun') return true;

    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const currentDay = now.getDate();

    // 1. ISO format: 2026-11-13 or 2026-11-13T...
    const isoMatch = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (isoMatch) {
        const y = parseInt(isoMatch[1], 10);
        const m = parseInt(isoMatch[2], 10) - 1;
        const d = parseInt(isoMatch[3], 10);
        return y === currentYear && m === currentMonth && d === currentDay;
    }

    // 2. Uzbek format: "11 Noyabr, 2026", "11-noyabr 2026-yil", "11 noyabr 2026"
    const uzMatch = clean.match(/^(\d{1,2})[-.\s]+([a-z‘'ʻ]+)[,-.\s]+(\d{4})/);
    if (uzMatch) {
        const d = parseInt(uzMatch[1], 10);
        const mName = uzMatch[2].replace(/[^a-z]/g, '');
        const y = parseInt(uzMatch[3], 10);
        const m = MONTH_MAP[mName];
        if (m !== undefined) {
            return y === currentYear && m === currentMonth && d === currentDay;
        }
    }

    return false;
};

export const formatNewsDate = (itemOrDate) => {
    if (!itemOrDate) return "";
    const rawDate = typeof itemOrDate === 'object' ? itemOrDate.date : itemOrDate;
    if (!rawDate) return "";

    if (isRealTimeToday(rawDate)) {
        return "Bugun";
    }

    return rawDate;
};

const rawNewsData = [
    {
        id: 1,
        title: "Termiz şahridagi Prezident maktabida 'STEM Expo-2026' körgazmasi yakunlandi",
        date: "25 Aprel, 2026",
        category: "Tadbir",
        image: "/images/01.jpg",
        images: ["/images/01.jpg", "/images/02.jpg", "/images/03.jpg", "/images/04.jpg"],
        desc: "Öquvçilar tomonidan tayyorlangan innovatsion işlanmalar va muhandislik loyihalari mutaxassislar tomonidan yuqori baholandi. Körgazma davomida öquvçilar robotexnika, yaşil energiya va aqlli şahar texnologiyalari böyiça öz işlarini namoyiş etişdi.",
        content: `
            <p>Termiz şahridagi Prezident maktabida öquvçilarning ijodiy va ilmiy salohiyatini röyobga çiqariş maqsadida taşkil etilgan "STEM Expo-2026" körgazmasi öz yakuniga yetdi.</p>
            <p>Uşbu tadbirda maktabning 5-11-sinf öquvçilari özlari işlab çiqqan 50 dan ortiq loyihalarni taqdim etişdi. Loyihalar orasida ayniqsa quyidagilar diqqat markazida böldi:</p>
            <ul>
                <li>Quyoş panellari yordamida işlaydigan aqlli suğoriş tizimi;</li>
                <li>Sun'iy intellekt asosida işlaydigan saralaş roboti;</li>
                <li>Ekologik toza plastik muqobillari.</li>
            </ul>
            <p>Körgazmaga taşrif buyurgan mutaxassislar öquvçilarning bilimi va loyihalarning amaliy ahamiyatiga yuqori baho berdilar. Eng yaxşi loyiha mualliflari Agentlikning maxsus diplom va esdalik sovğalari bilan taqdirlandilar.</p>
        `
    },
    {
        id: 2,
        title: "Prezident maktabiga qabul: Eng köp beriladigan savollarga mutaxassis javobi",
        date: "24 Aprel, 2026",
        category: "E'lonlar",
        image: "/images/02.jpg",
        images: ["/images/02.jpg", "/images/03.jpg", "/images/04.jpg", "/images/05.jpg"],
        desc: "2026-2027 öquv yili uçun qabul jarayoni boşlanişi munosabati bilan barça savollarga oçiq oydin javob berildi.",
        content: `
            <p>Ixtisoslaştirilgan ta'lim muassasalari agentligi 2026-2027 öquv yili uçun Prezident maktablariga qabul jarayonlari boşlanganini e'lon qildi. Şu munosabat bilan ota-onalarni qiziqtirgan asosiy savollarga javob berib ötamiz.</p>
            <p><b>Hujjatlar qaçon qabul qilinadi?</b><br/>Hujjatlar onlayn tarzda ariza.piima.uz sayti orqali joriy yilning iyun oyi davomida qabul qilinadi.</p>
            <p><b>Qaysi sinflarga qabul bor?</b><br/>Prezident maktablariga faqat 5-sinfga qabul amalga oşiriladi. Nomzodlar 4-sinfni bitirayotgan bölişlari lozim.</p>
            <p>Batafsil ma'lumot oliş uçun Telegram kanalimiz yoki rasmiy <a href="/qabul-2026" class="text-blue-500 hover:underline">qabul saytimizni</a> kuzatib boring.</p>
        `
    },
    {
        id: 3,
        title: "Maktabimizda kitobxonlik haftaligi munosabati bilan adabiy keça ötkazildi",
        date: "23 Aprel, 2026",
        category: "Ma'naviyat",
        image: "/images/03.jpg",
        images: ["/images/03.jpg", "/images/04.jpg", "/images/05.jpg", "/images/01.jpg"],
        desc: "Öquvçilar örtasida mutolaa madaniyatini yuksaltiriş maqsadida taşkil etilgan tadbirda yangi kitoblar taqdimoti bölib ötdi.",
        content: `
            <p>Inson kamolotida kitobning örni beqiyos. Şu maqsadda maktabimizda "Kitob - ma'naviyat sarçaşmasi" mavzusida adabiy-badiiy keça taşkil etildi.</p>
            <p>Tadbir davomida öquvçilar özlari sevgan asarlardan parçalar öqib berdilar, buyuk mutafakkirlar hayoti va ijodi haqida sahnalaştirilgan körinişlarni namoyiş etişdi. Şuningdek, maktab kutubxonasiga yangi keltirilgan badiiy adabiyotlar körgazmasi ham taşkil qilindi.</p>
            <p>Tadbir yakunida "Eng faol kitobxon" nominatsiyasi böyiça ğoliblar aniqlandi va ularga kitoblar töplami sovğa qilingandi.</p>
        `
    },
    {
        id: 4,
        title: "Ota-onalar uçun 'Oçiq eşiklar kuni' tadbiri taşkil etildi",
        date: "19 Aprel, 2026",
        category: "Tadbir",
        image: "/images/04.jpg",
        images: ["/images/04.jpg", "/images/05.jpg", "/images/01.jpg", "/images/02.jpg"],
        desc: "Mehmonlar maktabning zamonaviy öquv xonalari, laboratoriyalari va yaşaş şaroitlari bilan yaqindan tanişdilar.",
        content: `
            <p>Termiz şahridagi Prezident maktabida navbatdagi "Oçiq eşiklar kuni" bölib ötdi. Unda ota-onalar va jamoatçilik vakillari iştirok etişdi.</p>
            <p>Taşrif buyuruvçilar dars jarayonlarini kuzatişdi, STEM laboratoriyalaridagi şaroitlar bilan tanişişdi. Şuningdek, öquvçilarning yaşaş yotoqxonasi va oşxonadagi taomnoma ham közdan keçirildi.</p>
            <p>Maktab ma'muriyati ota-onalarni qiziqtirgan barça savollarga javob berdi va kelgusidagi rejalar bilan örtoqlaşdi.</p>
        `
    },
    {
        id: 5,
        title: "Ixtisoslaştirilgan ta'lim muassasalari agentligi: Yangi istiqbollar",
        date: "16 Aprel, 2026",
        category: "Tadbir",
        image: "/images/01.jpg",
        images: ["/images/01.jpg", "/images/02.jpg", "/images/03.jpg"],
        desc: "Agentlik tomonidan rejalaştirilgan yangi loyihalar va ularning ta'lim tizimidagi ahamiyati tuşuntirildi.",
        content: `
            <p>Respublika miqyosida ötkazilgan matbuot anjumanida Ixtisoslaştirilgan ta'lim muassasalari agentligi vakillari 2026-yilda amalga oşiriladigan yangi loyihalar haqida söz yuritdilar.</p>
            <p>Asosiy e'tibor ta'lim sifatini xalqaro standartlarga muvofiqlaştiriş, öquvçilarning kreativ fikrlaşini rivojlantirişga qaratilgan yangi öquv dasturlarini joriy etişga qaratiladi.</p>
            <p>Şuningdek, iqtidorli yoşlarni qöllab-quvvatlaş uçun qöşimça grantlar va xalqaro almaşinuv dasturlari köpaytirilişi ma'lum qilindi.</p>
        `
    },
    {
        id: 6,
        title: "Amaliy sayohat",
        date: "14 May, 2026",
        category: "Sayohat",
        image: "/images/1_14_05_2026.jpg",
        images: [
            "/images/1_14_05_2026.jpg",
            "/images/2_14_05_2026.jpg",
            "/images/3_14_05_2026.jpg",
            "/images/4_14_05_2026.jpg",
            "/images/5_14_05_2026.jpg",
            "/images/6_14_05_2026.jpg",
            "/images/7_14_05_2026.jpg"
        ],
        desc: "Termiz şahridagi Prezident maktabi öquvçilarini kasbga yönaltiriş maqsadida “Özaeronavigatsiya” markaziga amaliy sayohat taşkil etildi.",
        content: `
            <p>Termiz şahridagi Prezident maktabi öquvçilarini kasbga yönaltiriş va oliy ta’lim muassasalariga tayyorlaş maqsadida “Özaeronavigatsiya” markazi DUK Havo harakatini boşqariş hududiy boşqarmasiga amaliy sayohat taşkil etildi.</p>
            <p>Ekskursiyadan közlangan asosiy maqsad öquvçi-yoşlarga aviatsiya sohasi, aeronavigatsiya tizimi, zamonaviy texnologiyalar hamda uşbu yönalişdagi kasb imkoniyatlari haqida tuşunça berişdan iborat böldi.</p>
            <p>Mutaxassislar tomonidan aeronavigatsiya xizmatlari, parvozlar xavfsizligini ta’minlaş jarayonlari, işlatiladigan texnik vositalar hamda sohada talab yuqori bölgan kasblar haqida batafsil ma’lumotlar berildi.</p>
        `
    },
    {
        id: 7,
        title: "Termiz şahridagi Prezident maktabida “Yoşlar kuni” tadbiri ötkazildi",
        date: "25 Aprel, 2026",
        category: "Taşrif",
        image: "/images/02.jpg",
        images: ["/images/02.jpg", "/images/01.jpg", "/images/03.jpg", "/images/04.jpg"],
        desc: "Davra suhbati Surxondaryo viloyati IIB huzuridagi Qöriqlaş xizmati rahbari va xodimlari iştirokida, Amir Temur tavalludining 690 yilligiga bağişlandi.",
        content: `
            <p>Özbekiston Respublikasi Prezidentining 2026-yil 24-fevraldagi yoşlar bilan muloqotida belgilangan topşiriqlariga muvofiq har haftaning payşanba kuni vazirlik va idoralarda “Yoşlar kuni” etib belgilangan edi.</p>
            <p>Termiz şahridagi Prezident maktabida “Yoşlar kuni” munosabati taşkil etilgan Surxondaryo viloyati IIB huzuridagi Qöriqlaş xizmati rahbari hamda xodimlari iştirokidagi davra suhbati Amir Temur tavalludining 690 yilligiga bağişlandi.</p>
            <p>Uçraşuv davomida yoşlarga içki işlar organlariga xizmatga qabul qiliş tartibi, mazkur yönalişda özlaştiriş zarur bölgan fanlar haqida ham töxtalib ötildi.</p>
            <p>Tadbir yakunida yoşlar bilan oçiq muloqot ötkazilib, ularni qiziqtirgan savollariga batafsil javoblar berildi. Bu kabi uçraşuvlar yoşlarning ma’naviy-axloqiy tarbiyasini mustahkamlaşda, vatanparvarlik ruhida voyaga yetişida muhim ahamiyat kasb etadi.</p>
        `
    },
    {
        id: 9,
        title: "Qabul davom etmoqda",
        date: "19 May, 2026",
        category: "E'lonlar",
        image: "/images/infografika.jpg",
        images: ["/images/infografika.jpg"],
        desc: "Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi maktablarga ariza.piima.uz sayti orqali arizalar kelib tuşmoqda.",
        content: `
            <p>Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi maktablarga ariza.piima.uz sayti orqali arizalar kelib tuşmoqda.</p>
            <p>Uşbu arizalarning 19-may soat 11:00 holatidagi statistikasi bilan yuqoridagi infografikada tanişişingiz mumkin.</p>
            <p><strong>Call-markaz: 1206</strong></p>
        `
    },
    {
        id: 10,
        title: "“Yangi Özbekistonning iqtidorli farzandiman” ijodiy çellenji",
        date: "12 Avgust, 2026",
        category: "Tanlov",
        image: "/images/35_yillik.jpg",
        images: ["/images/35_yillik.jpg"],
        desc: "Mustaqillikning 35 yilligi munosabati bilan “Yangi Özbekistonning iqtidorli farzandiman” ijodiy çellenji e’lon qilinadi.",
        content: `
            <p>Ixtisoslaştirilgan ta’lim muassasalari agentligi taşabbusi bilan Mustaqillikning 35 yilligi munosabati bilan “Yagona Vatan, yagona xalq bölib, yangi hayot va kelajak yaratamiz!” şiori ostida “Yangi Özbekistonning iqtidorli farzandiman” ijodiy çellenji e’lon qilinadi.</p>
            <p><strong>Çellenj quyidagi yönalişlarda bölib ötadi:</strong></p>
            <ul>
                <li>✅ #YagonaVatan35 çellenji — öquvçilarning Vatan haqidagi fikrlari, tabriklari va ezgu tilaklari;</li>
                <li>✅ “Mustaqillik menga nima berdi?” mavzusida 30–60 soniyalik videorolik;</li>
                <li>✅ “Bir bayroq – bir yurak” fleşmobi;</li>
                <li>✅ Öquvçilar ijrosida Vatan haqidagi şe’r yoki vatanparvarlik qöşiği;</li>
                <li>✅ Mustaqillik aks etgan binolar va manzillarda rasmga tuşiş;</li>
                <li>✅ “Mening maktabim – Yangi Özbekiston kelajagi” mavzusida ijodiy videorolik;</li>
                <li>✅ Prezident, ijod, ixtisoslaştirilgan va sport maktablari yutuqlarini aks ettiruvçi motivatsion video;</li>
                <li>✅ Öqituvçi, ota-ona va bitiruvçilarning Mustaqillik haqidagi samimiy fikrlari jamlangan videorolik;</li>
                <li>✅ Davlat ramzlariga hurmat, Vatanga sadoqat va milliy qadriyatlarni tarğib qiluvçi kreativ videolar.</li>
            </ul>
            <p><strong>Qatnaşiş uçun:</strong></p>
            <ul>
                <li>⚪️ Özingiz tanlagan yönalişda ijodiy iş tayyorlang.</li>
                <li>⚪️ Işingizni Telegram yoki Instagram sahifangizga joylang.</li>
                <li>⚪️ Postga #YagonaVatan35 heştegini qöying.</li>
            </ul>
            <p>Eng muhimi — ijodingizni namoyon eting va “Yangi Özbekistonning iqtidorli farzandiman!” degan ğoyani öz uslubingizda ifodalang!</p>
            <p>🏆 Eng faol va kreativ iştirokçilarning ijodiy işlari e’tirof etilib, munosib taqdirlanadi.</p>
        `
    },
    {
        id: 11,
        title: "Mustaqillik buyuk neʼmat va erkinlikdir",
        date: "20 Avgust, 2026",
        category: "Tadbir",
        image: "/images/reklama.jpg",
        images: ["/images/reklama.jpg"],
        video: "/images/video2.mp4",
        desc: "Termiz şahridagi Prezident maktabi jamoasi Özbekiston Respublikasi mustaqilligining 35 yilligi munosabati bilan ijtimoiy rolik tayyorladi.",
        content: `
            <p>Termiz şahridagi Prezident maktabi jamoasi Özbekiston Respublikasi mustaqilligining 35 yilligi munosabati bilan ijtimoiy rolik tayyorladi.</p>
            <p>Yurtimiz mustaqilligi, xalqimiz farovonligi, sarhadlarimiz daxlsizligiga heç qaçon köz tegmasin. Istiqlolimiz abadiy bölsin.</p>
        `
    },
    {
        id: 12,
        title: "Ustozga ehtirom-millatga ehtirom",
        date: "1 Oktabr, 2026",
        category: "Tadbir",
        image: "/images/01.jpg",
        images: ["/images/01.jpg"],
        video: "/images/ustozlar_bayrami.mp4",
        desc: "Termiz şahridagi Prezident maktabida erta tongdan 1-oktabr — Öqituvçilar va murabbiylar kuni munosabati bilan bayramona kayfiyat hukm surdi.",
        content: `
            <p>Termiz şahridagi Prezident maktabida erta tongdan 1-oktabr — Öqituvçilar va murabbiylar kuni munosabati bilan bayramona kayfiyat hukm surdi.</p>
            <p>Ertalab öquvçilarimiz ustoz va murabbiylarni musiqa sadolari ostida kötarinki kayfiyatda kutib oldilar. Samimiy tabriklar, çiroyli tilaklar va bayramona muhit uşbu kunni yanada unutilmas qildi.</p>
            <p>Ustoz — qalblarga ilm va ma’rifat nurini olib kiruvçi, kelajak avlod tarbiyasiga beqiyos hissa qöşuvçi uluğ insondir.</p>
            <p>Aziz ustozlar! Sizlarni 1-oktabr — Öqituvçilar va murabbiylar kuni bilan çin qalbimizdan muborakbod etamiz!</p>
            <p>Sizlarga mustahkam soğlik, oilaviy xotirjamlik, şarafli va mas’uliyatli faoliyatingizda ulkan zafarlar tilaymiz!</p>
        `
    },
    {
        id: 13,
        title: "XALQARO HAMKORLIK: UNESCO tarixida ilk bor ustozlar vazirlar panelida",
        date: "11 Sentyabr, 2026",
        category: "Xalqaro",
        image: "/images/durdona_0.jpg",
        images: [
            "/images/durdona_0.jpg",
            "/images/durdona_1.jpg",
            "/images/durdona_2.jpg",
            "/images/durdona_3.jpg"
        ],
        desc: "UNESCO tarixida ilk bor maktab öqituvçilari ta'lim vazirlari bilan bir qatorda panel sessiyalarida iştirok etişdi. Özbekistonlik ustoz Durdona Boynazarova jahon pedagoglari nomidan sözga çiqdi.",
        content: `
            <p><b>UNESCO tarixida ilk bor ustozlar vazirlar panelida: özbekistonlik öqituvçi jahon pedagoglari nomidan sözga çiqdi</b></p>
            <p>Joriy yilning 8-11-sentabr kunlari Fransiyaning Parij şahrida “Sun’iy intellekt davrida ta’lim: Faktlar, muammolar, yangi ufqlar" mavzusida YUNESKOning Raqamli ta’lim haftaligi — 2026 bölib ötdi.</p>
            <p>Unda dunyoning qator mamlakatlaridan kelgan pedagoglar, ekspertlar va ta‘lim sohasi xodimlari, xususan IŞONÇ — Vision 2030 loyihasi mentorlari iştirok etişdi.</p>
            <p>Tadbirlar davomida sun‘iy intellekt, raqamli ta‘lim va kelgusi rejalarga bağişlangan muhokamalar bölib ötdi.</p>
            <p>Unda Özbekiston delegatsiyasi vakillari sözga çiqib, ta'limdagi yangi tendensiyalar, sohada raqamli texnologiyalardan foydalaniş, şuningdek, mamlakatimizda amalga oşirilayotgan islohotlar, ta‘limga e‘tibor va ta‘limda sun‘iy intellekt yönalişidagi tajribalar haqida söz yuritişdi.</p>
            <p>Ta‘kidlaş joiz: 15 yildan beri UNESCOning Parijdagi Boş qarorgohida ötkazib kelinayotgan Raqamli ta’lim haftaligi tarixida ilk bor maktab öqituvçilari ta'lim vazirlari bilan bir qatorda panel sessiyalarida iştirok etişdi.</p>
            <p>Bunda özbekistonlik ustoz — Durdona Boynazarova butun dunyo ustozlari nomidan sözga çiqib, ta’limda sun’iy intellekt, bu boradagi siyosatni işlab çiqişda ustozlarning roli haqida söz yuritdi.</p>
            <p>Şuningdek, Behruz Ruziyev va Sevara Şamsiyevalar tadbirda öz taqdimotlari bilan qatnaşişdi.</p>
        `
    },
    {
        id: 14,
        title: "Çavondozlik mahorat maktabi bilan hamkorlik",
        date: "11 Sentyabr, 2026",
        category: "Hamkorlik",
        image: "/images/ot_0.jpg",
        images: ["/images/ot_0.jpg"],
        video: "/images/video3.mp4",
        desc: "Termiz şahridagi Prezident maktabi Çavandozlik mahorat maktabi hamda Turon yakka kuraş federatsiyalari bilan hamkorlik aloqalarini yölga qöydi.",
        content: `
            <p>Termiz şahridagi Prezident maktabi Çavandozlik mahorat maktabi hamda Turon yakka kuraş federatsiyalari bilan tuzilgan hamkorlikdan videolavha.</p>
            <p>Bizni kuzatib boring!</p>
        `
    },
    {
        id: 15,
        title: "Ta'lim sohasidagi islohotlar: “Ta’limga bekorga eng işongan kadrimni olib kelmadim” — Şavkat Mirziyoyev",
        date: "12 Oktyabr, 2026",
        category: "Islohotlar",
        image: "/images/yangilik_0.jpg",
        images: ["/images/yangilik_0.jpg"],
        desc: "Prezident Yangi Toşkentda ötkazilgan uçraşuv davomida Boş vazirning birinçi örinbosari — ta’lim va ilm-fan vaziri haqida töxtalib ötdi.",
        content: `
            <p>❗️<b>“Ta’limga bekorga eng işongan kadrimni olib kelmadim” — Şavkat Mirziyoyev</b></p>
            <p>Prezident Yangi Toşkentda ötkazilgan uçraşuv davomida Özbekiston Respublikasi Boş vazirining birinçi örinbosari — ta’lim va ilm-fan vaziri Erkinjon Turdimov haqida töxtalib ötdi. Bu haqda tadbirda iştirok etgan “Daryo” muxbiri <a href="https://t.me/daryo_live/148051" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline">xabar berdi</a>.</p>
            <p>“Son köpaydi, sifat esa kam. Bundan keyin har bir universitet kim uçun qanday kadr tayyorlaşini özi uçun aniq belgilab olişi kerak. Törtta viloyatga hokim bölgan odamni Ta’lim vazirligiga bekorga olib kelmadim”, — dedi prezident.</p>
        `
    },
    {
        id: 16,
        title: "«OVOZ» — Ğoyalar minbari loyihasi uçun röyxatdan ötiş boşlandi",
        date: "13 Oktyabr, 2026",
        category: "Loyiha",
        image: "/images/yangilik_1.jpg",
        images: ["/images/yangilik_1.jpg"],
        desc: "Ixtisoslaştirilgan ta'lim muassasalari agentligi tizimida öquvçilar uçun «OVOZ» intellektual ma’ruzalar loyihasi uçun röyxatdan ötiş boşlandi.",
        content: `
            <p>Ixtisoslaştirilgan ta'lim muassasalari agentligi tizimida öquvçilarning intellektual salohiyati, mustaqil fikrlaşi va notiqlik mahoratini rivojlantirişga qaratilgan «OVOZ» intellektual ma’ruzalar loyihasi uçun röyxatdan ötiş boşlandi. TED va TED-Ed formatlaridan ilhomlangan loyiha yoşlarning dolzarb masalalar yuzasidan öz qaraşlarini erkin ifoda etişi, yangi ğoyalarni ilgari surişi va ularni keng auditoriyaga yetkazişi uçun imkoniyat yaratadi.</p>
            <p>Iştirokçilar raqamli texnologiyalar va innovatsiyalar, tarix va şaxsiyat, şaxsiy qaraşlar hamda jamiyat va maktab hayotiga oid yönalişlarda öz ğoyalarini taqdim etişlari mumkin. Loyihaning asosiy maqsadi — yoşlarning fikrlaş madaniyati, nutq könikmalari va öz ğoyalarini asosli ravişda ifoda etiş qobiliyatini rivojlantiriş, şuningdek, ularning taşabbuslarini qöllab-quvvatlaşdir.</p>
            <p>Röyxatdan ötiş 17-oktabrga qadar davom etadi. Iştirok etiş şartlari va barça talablar bilan quyidagi <a href="https://ovoz.prteam.uz/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:underline font-semibold">havola</a> orqali tanişiş mumkin.</p>
            <p>Qöşimça ma’lumot uçun: <b>@ovozadm1n</b></p>
        `
    },
    {
        id: 17,
        title: "“Rahbar kubogi” sport musobaqasining Surxondaryo viloyati bosqiçi bölib ötdi",
        date: "13 Oktyabr, 2026",
        category: "Sport",
        image: "/images/school.jpg",
        images: ["/images/school.jpg"],
        video: "/images/video4.mp4",
        desc: "Termiz şahridagi Prezident maktabida Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi maktablar örtasida “Rahbar kubogi” sport musobaqasi ötkazildi.",
        content: `
            <p>Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi Termiz şahridagi Prezident maktabida Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi maktablar örtasida <b>“Rahbar kubogi”</b> sport musobaqasining Surxondaryo viloyati bosqiçi bölib ötdi.</p>
            <p>Uşbu nufuzli sport musobaqasida öquvçilar sportning bir qança turlari böyiça öz mahorat va çaqqonliklarini namoyiş etib, özaro bellaşdilar.</p>
        `
    },
    {
        id: 18,
        title: "Termiz garnizoni harbiy xizmatçisi bilan “Uç avlod uçraşuvi” tadbiri bölib ötdi",
        date: "13 Oktyabr, 2026",
        category: "Tadbir",
        image: "/images/school.jpg",
        images: ["/images/school.jpg"],
        video: "/images/video5.mp4",
        desc: "Termiz şahridagi Prezident maktabida Termiz garnizoni harbiy xizmatçisi, faxriylar hamda öquvçi-yoşlar iştirokida “Uç avlod uçraşuvi” tadbiri bölib ötdi.",
        content: `
            <p>Termiz şahridagi Prezident maktabida Termiz garnizoni harbiy xizmatçisi, faxriylar hamda öquvçi-yoşlar iştirokida <b>“Uç avlod uçraşuvi”</b> tadbiri bölib ötdi.</p>
            <p>Samimiy muloqot va özaro tajriba almaşiş ruhida ötgan uçraşuvda faxriylar mustaqillik yillarida mamlakatimiz erişgan yutuqlar, boy hayotiy tajribalari hamda samarali mehnat faoliyati haqida sözlab berdilar.</p>
            <p>Şuningdek, yoş avlod vakillariga çuqur bilim oliş, zamonaviy kasb-hunarlarni puxta egallaş, yurt ravnaqi yölida munosib hissa qöşiş va Vatanga sadoqatli farzand bölib kamol topiş yuzasidan qimmatli tavsiyalar berildi.</p>
            <p>Bunday uçraşuvlar avlodlar örtasidagi mehr-oqibat, hurmat va hamjihatlikni mustahkamlaş, yoşlarda milliy qadriyatlarga sadoqat hamda vatanparvarlik tuyğularini yanada yuksaltirişga xizmat qiladi.</p>
        `
    },
    {
        id: 19,
        title: "“Zukko kitobxon” tanlovining yangi mavsumiga start berildi",
        date: "13 Oktyabr, 2026",
        category: "Tanlov",
        image: "/images/yangilik_3.jpg",
        images: ["/images/yangilik_3.jpg"],
        desc: "Termiz şahridagi Prezident maktabida an’anaviy “Zukko kitobxon” tanlovining yangi mavsum saralaş bosqiçiga start berildi.",
        content: `
            <blockquote class="italic text-slate-600 border-l-4 border-[#0088cc] pl-4 my-3 bg-slate-50 py-2.5 rounded-r">
                Agar yolğiz esang, hamdam kitobdir,<br/>
                Bilim subhidagi nur ham kitobdir.<br/>
                <span class="text-xs font-semibold not-italic block mt-1.5 text-slate-500">— Abdurahmon Jomiy</span>
            </blockquote>
            <p>Termiz şahridagi Prezident maktabida <b>“Zukko kitobxon”</b> tanlovining yangi mavsumiga start berildi!</p>
            <p>Har yili ötkazilişi an’anaga aylangan uşbu tanlovda faol iştirok etiş uçun barça kitobxon, zukko yoşlarimizni çorlab qolamiz.</p>
            <p>Tanlovning joriy mavsum saralaş bosqiçiga <b>19-noyabr</b> kuni start beriladi.</p>
            <div class="my-4">
                <a href="https://telegra.ph/Termiz-shahridagi-Prezident-maktabida-otkaziladigan-Zukko-kitobxon-tanlovi-nizomi-10-09" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-white bg-[#0088cc] hover:bg-[#0077b3] px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-sm hover:shadow">
                    Tanlov nizomi bilan tanişing ➡️
                </a>
            </div>
            <div class="mt-6 pt-4 border-t border-slate-100">
                <p class="font-semibold text-slate-800 mb-2">Termiz şahridagi Prezident maktabining rasmiy ijtimoiy tarmoq sahifalari:</p>
                <div class="flex flex-wrap items-center gap-3 text-sm">
                    <a href="http://t.me/pmtermiz" target="_blank" rel="noopener noreferrer" class="text-[#0088cc] hover:underline font-semibold flex items-center gap-1">
                        Telegram
                    </a> | 
                    <a href="https://www.instagram.com/pmtermiz/?r=nametag" target="_blank" rel="noopener noreferrer" class="text-pink-600 hover:underline font-semibold flex items-center gap-1">
                        Instagram
                    </a> | 
                    <a href="https://m.facebook.com/pmtermiz" target="_blank" rel="noopener noreferrer" class="text-blue-700 hover:underline font-semibold flex items-center gap-1">
                        Facebook
                    </a> | 
                    <a href="https://www.youtube.com/channel/UCFZmnpi6L7K5GgPSYgKB_hA" target="_blank" rel="noopener noreferrer" class="text-red-600 hover:underline font-semibold flex items-center gap-1">
                        YouTube
                    </a>
                </div>
            </div>
        `
    },
    {
        id: 20,
        title: "Özbekiston Respublikasi Prezidenti Farmoni: Ta’lim va ilm-fan vaziri lavozimi kiritildi",
        date: "13 Oktyabr, 2026",
        category: "Islohotlar",
        image: "/images/yangilik_4.jpg",
        images: ["/images/yangilik_4.jpg", "/images/durdona_0.jpg", "/images/durdona_1.jpg"],
        desc: "Özbekiston Respublikasi Prezidentining “Özbekiston Respublikasi Vazirlar Mahkamasining ijro etuvçi tuzilmasini yanada takomillaştiriş çora-tadbirlari töğrisida”gi Farmoni qabul qilindi.",
        content: `
            <p>✅ Özbekiston Respublikasi Prezidentining <b>“Özbekiston Respublikasi Vazirlar Mahkamasining ijro etuvçi tuzilmasini yanada takomillaştiriş çora-tadbirlari töğrisida”</b>gi Farmoni qabul qilindi. Unga köra, Vazirlar Mahkamasi ijro etuvçi tuzilmasida:</p>
            <ul class="list-disc pl-5 space-y-1.5 my-3 text-slate-700">
                <li>Özbekiston Respublikasi Boş vazirining birinçi örinbosari — ta’lim va ilm-fan vaziri lavozimi kiritildi;</li>
                <li>12 nafar ştat birligidan iborat bölgan Ta’lim, ilm-fan va soğliqni saqlaş masalalari kotibiyati taşkil qilindi.</li>
            </ul>
            <p class="font-semibold text-slate-800 mt-4">👉 Vazirlar Mahkamasi Ta’lim, ilm-fan va soğliqni saqlaş masalalari kotibiyatining:</p>
            <ul class="list-disc pl-5 space-y-1.5 my-2 text-slate-700">
                <li>5 ta ştat birligi — Vazirlar Mahkamasining Ijtimoiy rivojlaniş masalalari bölimi hisobidan;</li>
                <li>7 ta ştat birligi — qayta taşkil etilgan Maktabgaça va maktab ta’limi vazirligi hamda Oliy ta’lim, fan va innovatsiyalar vazirligining ştat birliklarini maqbullaştiriş hisobidan şakllantiriladi.</li>
            </ul>
            <p class="font-semibold text-slate-800 mt-4">👉 Farmonga köra:</p>
            <p>Boş vazirning birinçi örinbosari — ta’lim va ilm-fan vaziri respublika ijro etuvçi hokimiyat organlari — vazirliklar, qömitalar, agentliklar va inspeksiyalar rahbarlari hamda Qoraqalpoğiston Respublikasi Vazirlar Kengaşi Raisi, viloyatlar va Toşkent şahar hokimlarining ta’lim, ilm-fan va soğliqni saqlaş sohalarida zimmasiga yuklatilgan vazifa va funksiyalarni amalga oşiriş böyiça faoliyatiga vakolati doirasida umumiy rahbarlik qiladi, ularni muvofiqlaştiradi.</p>
            <div class="mt-5 p-4 bg-blue-50/80 border border-blue-200/80 rounded-xl">
                <a href="https://lex.uz/uz/pdfs/8530785" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[#0088cc] hover:text-[#006699] font-bold text-sm md:text-base transition-colors hover:underline">
                    <span class="material-symbols-outlined text-[22px]">description</span>
                    👉 Farmonning töliq matni bilan tanişing (lex.uz)
                </a>
            </div>
        `
    },
    {
        id: 23,
        title: "Dunyo universitetlari Özbekistonda jamlanadi: Toşkentda ilk bor “Silk Road University Fair – 2026” ötkaziladi!",
        date: "24 Oktyabr, 2026",
        category: "Ilm-fan",
        image: "/images/silk_road.jpg",
        images: ["/images/silk_road.jpg"],
        desc: "27–28-oktabr kunlari Toşkent şahridagi Muhammad al-Xorazmiy nomidagi ixtisoslaştirilgan maktabda ilk bor “Silk Road University Fair – 2026” xalqaro ta’lim körgazmasi bölib ötadi.",
        content: `
            <p class="font-semibold text-slate-800">Xorijda tahsil olişni orzu qilayotgan yoşlar uçun ajoyib imkoniyat!</p>
            <p>27–28-oktabr kunlari Özbekiston Maktab Maslahatçilari Tarmoği (CCNU) hamda Ixtisoslaştirilgan ta’lim muassasalari agentligi hamkorligida Toşkent şahridagi Muhammad al-Xorazmiy nomidagi ixtisoslaştirilgan maktabda ilk bor <b>“Silk Road University Fair – 2026”</b> xalqaro ta’lim körgazmasi bölib ötadi.</p>
            <p>Dunyoning 10 dan ortiq mamlakatidan taşrif buyuradigan 40 dan ziyod universitet vakillari yoşlarimiz uçun nufuzli xorijiy oliy ta’lim muassasalarida tahsil oliş imkoniyatlari bilan tanişişga keng yöl oçadi.</p>
            <p>Ikki kun davomida xalqaro oliy ta’lim muassasalari vakillari bir maydonda jamlanib, öquvçilarga xorijda ta’lim oliş imkoniyatlari, universitetlarga kiriş jarayonlari va xalqaro ta’lim istiqbollari haqida ma’lumot beradi.</p>
            <p>Körgazmada AQŞ, Avstraliya, Belgiya, Birlaşgan Arab Amirliklari, Buyuk Britaniya, Germaniya, Ispaniya, Qozoğiston, Xitoy, Fransiya, Şveysariya, Janubiy Koreya universitetlari vakillari iştirok etişi rejalaştirilgan.</p>
            <p><b>“Silk Road University Fair – 2026”</b> maktab maslahatçilari hamda yuqori sinf öquvçilari uçun xalqaro ta’lim eşiklarini oçişga qaratilgan muhim tadbirlardan biri böladi.</p>
            <p>Uşbu xalqaro ta’lim körgazmasi Ixtisoslaştirilgan ta’lim muassasalari agentligi tizimidagi maktablar, umumta'lim va xususiy maktablarining yuqori sinf öquvçilari hamda maktab maslahatçilari uçun taşkil etilmoqda.</p>
            <div class="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm">
                <b>Muhim eslatma!</b> Xalqaro ta’lim körgazmasida iştirok etiş istagini bildirgan öquvçilar maktab maslahatçilari yoki öquv işlari böyiça direktor örinbosarlari hamrohligida qatnaşişlari şart.
            </div>
            <div class="mt-6 pt-4 border-t border-slate-200">
                <h4 class="font-bold text-slate-800 mb-1">World Universities Come Together in Uzbekistan: “Silk Road University Fair – 2026” to Be Held in Tashkent for the First Time!</h4>
                <p class="text-slate-600 text-sm italic">An exciting opportunity for young people aspiring to study abroad!</p>
            </div>
        `
    },
    {
        id: 24,
        title: "Toşkentda Markaziy Osiyo xalqaro ta’lim forumi öz işini boşladi",
        date: "28 Oktyabr, 2026",
        category: "Ilm-fan",
        image: "/images/forum08.jpg",
        images: [
            "/images/forum08.jpg",
            "/images/forum00.jpg",
            "/images/forum01.jpg",
            "/images/forum02.jpg",
            "/images/forum03.jpg",
            "/images/forum04.jpg",
            "/images/forum05.jpg",
            "/images/forum06.jpg",
            "/images/forum07.jpg",
            "/images/forum09.jpg"
        ],
        desc: "Toşkentda Markaziy Osiyo xalqaro ta’lim forumi öz işini boşladi. Unda 40 dan ortiq davlat vakillari, jumladan, ta’lim va fan vazirlari hamda mingdan ziyod ekspert iştirok etmoqda.",
        content: `
            <p>Toşkentda Markaziy Osiyo xalqaro ta’lim forumi öz işini boşladi. Unda 40 dan ortiq davlat vakillari, jumladan, ta’lim va fan vazirlari, 500 ga yaqin mahalliy va xorijiy oliygoh rahbarlari hamda mingdan ziyod ekspert iştirok etmoqda.</p>
            <p>Forumning oçiliş marosimida Prezidentimiz Şavkat Mirziyoyevning anjuman iştirokçilariga murojaatini öqib eşittirdim.</p>
            <p>Davlatimiz rahbari qutlovida Markaziy Osiyo mamlakatlari örtasida özaro işonç, yaxşi qöşniçilik va şeriklik mustahkamlanayotgani ta’kidlandi. Qariyb 85 million aholiga ega mintaqamizning eng katta boyligi esa bilimga intilayotgan yoş avloddir.</p>
            <blockquote class="italic text-slate-700 border-l-4 border-[#0088cc] pl-4 my-3 bg-blue-50/50 py-2.5 rounded-r">
                “Ana şu ulkan demografik salohiyatni qudratli intellektual kuçga aylantirişda eng samarali yöl – sifatli, zamonaviy ta’lim va tarbiyadir”,
                <span class="text-xs font-semibold not-italic block mt-1 text-slate-500">— deyiladi murojaatda.</span>
            </blockquote>
            <p>Prezidentimiz Özbekistonda ta’lim islohotlari davlat siyosatining ustuvor yönalişiga aylanganini qayd etgan. Yaqinda maktabgaça va maktab ta’limi, kasbiy va oliy ta’lim hamda ilm-fan boşqaruvi yagona tizimga birlaştirildi. Bundan maqsad – bolaning dastlabki bilim olişidan yetuk mutaxassis va olim bölib şakllanişigaça bölgan bosqiçlar uzviyligini ta’minlaş.</p>
            <p>Murojaatda ta’lim yoşlarni mustaqil fikrlaş, ijod qiliş va umri davomida örganişga tayyorlaşi zarurligi ta’kidlangan. Öqituvçi va murabbiylarning rolini oşiriş, maktab, texnikum, universitet hamda işlab çiqariş örtasidagi hamkorlikni kuçaytiriş, ayniqsa, qizlar, çekka hududlardagi bolalar va alohida ta’limga ehtiyoji bölgan yoşlar uçun imkoniyatlarni kengaytiriş muhim vazifalar sifatida körsatildi.</p>
            <p>Prezidentimiz sun’iy intellekt va zamonaviy muhandislik yönalişlarini rivojlantiriş, universitetlar örtasidagi qöşma dasturlar va tadqiqotlarni köpaytiriş, talaba hamda olimlar almaşinuvini qöllab-quvvatlaşga çaqirdi.</p>
            <p>Davlatimiz rahbari Markaziy Osiyoni ilm-ma’rifat, yuksak texnologiyalar va innovasiyalar birlaşgan umumiy intellektual makonga aylantirişdek strategik maqsad yölida forumda amaliy takliflar ilgari surilişiga işonç bildirdi.</p>
            <hr class="my-6 border-slate-200" />
            <div class="text-slate-700 space-y-3">
                <p>В Ташкенте начал работу Международный образовательный форум Центральной Азии. В нем участвуют представители более 40 стран, в том числе министры образования и науки, около 500 руководителей узбекистанских и зарубежных вузов и свыше тысячи экспертов.</p>
                <p>На церемонии открытия форума зачитал послание Президента Шавката Мирзиёева к участникам мероприятия.</p>
                <p>В приветствии главы нашего государства отмечено укрепление взаимного доверия, добрососедства и партнерства между странами Центральной Азии. Главное богатство региона при населении около 85 миллионов человек – молодое поколение, стремящееся к знаниям.</p>
                <blockquote class="italic text-slate-700 border-l-4 border-slate-400 pl-4 my-3 bg-slate-50 py-2.5 rounded-r">
                    «Самый действенный путь к превращению этого огромного демографического потенциала в мощную интеллектуальную силу – качественное современное образование и воспитание»,
                    <span class="text-xs font-semibold not-italic block mt-1 text-slate-500">— говорится в обращении.</span>
                </blockquote>
                <p>Президент нашей страны отметил, что реформы образования в Узбекистане стали одним из приоритетов государственной политики. Недавно управление дошкольным, школьным, профессиональным и высшим образованием, а также наукой объединено в единую систему. Цель – обеспечить преемственность всех этапов: от получения ребенком первых знаний до становления квалифицированного специалиста и ученого.</p>
                <p>Подчеркнуто, что образование должно готовить молодежь к самостоятельному мышлению, творчеству и обучению на протяжении всей жизни. Среди важных задач названы повышение роли педагогов и наставников, укрепление сотрудничества между школами, техникумами, университетами и производством, расширение возможностей для девочек, детей из отдаленных районов и молодых людей с особыми образовательными потребностями.</p>
                <p>Глава нашего государства выразил уверенность, что на форуме будут выдвинуты практические предложения, служащие стратегической цели – превратить Центральную Азию в общее интеллектуальное пространство, объединяющее просвещение, высокие технологии и инновации.</p>
            </div>
        `
    },
    {
        id: 25,
        title: "Prezident maktabi — bilim, tarbiya, ma’naviyat maskanidir!",
        date: "29 Oktyabr, 2026",
        category: "Ma'naviyat",
        image: "/images/maktab.jpg",
        images: ["/images/maktab.jpg"],
        video: "/images/maktabim.mp4",
        desc: "Termiz şahridagi Prezident maktabida tahsil olayotgan öquvçilar yuqori malakali mutaxassislardan bilim oliş bilan birga 10 ga yaqin tögaraklar orqali mahoratlarini oşirmoqdalar.",
        content: `
            <p>Termiz şahridagi Prezident maktabida tahsil olayotgan öquvçilar yuqori malakali öqituvçilardan bilim oliş bilan bir qatorda mahoratli, öz kasbining fidoyi mutaxassislaridan turli kasb va könikmalarni egallaş imkoniga ham egadirlar.</p>
            <p>Hozirgi kunda maktabimizda musiqa, raqs, kulolçilik, Turon yakka kuraşi, robototexnika, dasturlaş kabi 10 ga yaqin tögaraklar faoliyati yölga qöyilgan.</p>
            <p>Mazkur tögaraklar öquvçi-yoşlar qalbida milliy qadriyatlarimiz, urf-odat va an’analarimizga bölgan hurmati hissini oşirişga, ularda mardlik va jasorat kabi oliyjanob hislatlarning şakllanişiga hamda zamonaviy texnologiyalardan samarali foydalaniş, musiqa va raqs san’ati kabi könikmalar rivojlanişiga xizmat qiladi.</p>
            <p>Mazkur videolavhada Termiz şahridagi Prezident maktabida taşkil etilgan tögarak maşğulotlaridan lavhalar namoyiş etilgan.</p>
        `
    },
    {
        id: 26,
        title: "“Raqamli avlod IT haftaligi” yakunlandi: unda mingga yaqin yoş iştirok etdi",
        date: "6 Noyabr, 2026",
        category: "Texnologiya",
        image: "/images/it00.jpg",
        images: [
            "/images/it00.jpg",
            "/images/it01.jpg",
            "/images/it02.jpg",
            "/images/it03.jpg",
            "/images/it04.jpg",
            "/images/it05.jpg",
            "/images/it06.jpg",
            "/images/it07.jpg",
            "/images/it08.jpg",
            "/images/it09.jpg"
        ],
        desc: "2026-yil 4–6-noyabr kunlari Muhammad al-Xorazmiy nomidagi maktabda “Raqamli avlod IT haftaligi” bölib ötdi. Unda mingga yaqin yoş iştirok etdi.",
        content: `
            <p>2026-yil 4–6-noyabr kunlari Muhammad al-Xorazmiy nomidagi ixtisoslaştirilgan maktabda <b>“Raqamli avlod IT haftaligi”</b> bölib ötdi. Unda mamlakatimizning turli hududlaridan 14 yoşdan 30 yoşgaça bölgan mingga yaqin yoş iştirok etdi.</p>
            <p>Haftalik yoşlarning axborot texnologiyalari sohasidagi bilim va könikmalarini rivojlantiriş, iqtidorli yoşlarni qöllab-quvvatlaş, innovasion ğoyalarni rağbatlantiriş hamda zamonaviy texnologiyalar imkoniyatlarini keng tarğib etiş maqsadida taşkil etildi.</p>
            <p>Tadbir Digital Generation Uzbekistan va Ixtisoslaştirilgan ta’lim muassasalari agentligi tomonidan, Oliy Majlis huzuridagi Jamoat fondi hamda Muhammad al-Xorazmiy nomidagi ixtisoslaştirilgan maktab hamkorligida ötkazildi.</p>
            <p>Uç kun davomida iştirokçilar sport dasturlaş, robototexnika, ixtiroçilik va sun’iy intellekt yönalişlaridagi musobaqalar, amaliy bellaşuvlar va ma’rifiy tadbirlarda öz bilim va mahoratlarini namoyon etdilar.</p>
            <p>Dastur doirasida Robo Futbol, Robo Sumo, Robo War Mini musobaqalari, innovasion işlanmalar taqdimoti hamda DG Contest sport dasturlaş bellaşuvi ötkazildi. Şuningdek, 6-noyabr kuni AI DAY tadbiri taşkil etilib, unda sun’iy intellekt, AI agentlar, mehnat bozorining kelajagi, ta’lim, ijtimoiy tarmoqlar va biznes jarayonlarida AI texnologiyalaridan foydalaniş masalalari muhokama qilindi.</p>
            <p>Haftalik yakunida turli yönalişlarda ğolib va sovrindorlar aniqlanib, faol iştirokçilarning bilim va mahorati e’tirof etildi.</p>
            <p><b>“Raqamli avlod IT haftaligi”</b> yoşlarning texnologik salohiyatini röyobga çiqariş, ularni zamonaviy kasblarga yönaltiriş, dasturlaş va robototexnikaga bölgan qiziqişini oşiriş hamda innovasion taşabbuslarini qöllab-quvvatlaşga xizmat qildi.</p>
            <p>Mingga yaqin yoşni birlaştirgan mazkur haftalik yangi ğoyalar, istiqbolli loyihalar va kelajak texnologiyalari atrofida tajriba almaşiş uçun muhim maydon böldi.</p>
            <div class="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-xl">
                <a href="https://gov.uz/oz/ima/news/view/243860" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 text-[#0088cc] hover:underline font-bold text-sm">
                    <span class="material-symbols-outlined text-[20px]">link</span>
                    Batafsil ma'lumot (gov.uz)
                </a>
            </div>
        `
    },
    {
        id: 27,
        title: "Termiz şahridagi Prezident maktabi öqituvçisi xalqaro forumda Özbekiston şarafini himoya qiladi!",
        date: "6 Noyabr, 2026",
        category: "Pedagoglar",
        image: "/images/shoxista.jpg",
        images: ["/images/shoxista.jpg"],
        desc: "Termiz şahridagi Prezident maktabining ingliz tili fani öqituvçisi Şoxista Xamdamova Berlin Global Forum 2026 xalqaro forumida töliq grant asosida iştirok etiş imkoniyatini qölga kiritdi.",
        content: `
            <p>Termiz şahridagi Prezident maktabining ingliz tili fani öqituvçisi <b>Şoxista Xamdamova</b> Germaniyaning Berlin şahrida 6–9-noyabr kunlari bölib ötadigan <b>Berlin Global Forum 2026</b> xalqaro forumida töliq grant (Fully Funded Delegate) asosida iştirok etiş imkoniyatini qölga kiritdi.</p>
            <p>U dunyoning turli mamlakatlaridan tanlab olingan <b>25 nafar</b> töliq grant sohiblaridan biri bölişga muvaffaq böldi.</p>
            <p>Mazkur forum Organisation for Global Peace and Sustainability (OGPS) tomonidan taşkil etilib, dunyoning 100 dan ortiq mamlakatidan yoş yetakçilar va faol mutaxassislarni birlaştiradi. Forum doirasida xalqaro hamkorlik, ta’lim, yetakçilik, tinçlik va barqaror rivojlaniş masalalari muhokama qilinadi.</p>
            <p>Ustozimizning uşbu yutuği maktabimiz pedagoglarining xalqaro maydondagi faolligi va salohiyatining yana bir yorqin namunasidir.</p>
            <p class="font-semibold text-slate-800">Hamkasbimizga xalqaro forumda muvaffaqiyatli iştirok etib, yurtimiz va maktabimiz nufuzini munosib namoyon etişini tilaymiz!</p>
        `
    },
    {
        id: 28,
        title: "TIBBIYOT XODIMLARI KUNI MUBORAK BÖLSIN!",
        date: "8 Noyabr, 2026",
        category: "Ma'naviyat",
        image: "/images/tibbiyot.jpg",
        images: ["/images/tibbiyot.jpg"],
        desc: "Termiz şahridagi Prezident maktabida faoliyat olib borayotgan fidoyi hamşira opalarimizni va yurtimizdagi barça tibbiyot sohasi xodimlarini kasb bayramlari bilan samimiy muborakbod etamiz!",
        content: `
            <p>Termiz şahridagi Prezident maktabida faoliyat olib borayotgan fidoyi hamşira opalarimizni, ular orqali esa yurtimizdagi barça şifokorlar, hamşiralar va tibbiyot sohasi xodimlarini kasb bayramlari bilan çin qalbimizdan samimiy muborakbod etamiz!</p>
            <p>Inson salomatligi yölida körsatayotgan mehringiz, fidoyiligingiz va maşaqqatli mehnatingiz uçun sizlarga çuqur minnatdorlik bildiramiz.</p>
            <p>Barçangizga mustahkam soğliq, oilaviy baxt, xotirjamlik va şarafli faoliyatingizda ulkan muvaffaqiyatlar tilaymiz!</p>
            <p class="font-bold text-[#0088cc] text-base md:text-lg mt-3">Doimo soğ böling, insonlar salomatligi yölidagi şarafli mehnatingizdan çarçamang!</p>
        `
    },
    {
        id: 21,
        title: "Prezident maktablari tarixida ilk mukofot",
        date: "11 Noyabr, 2026",
        category: "Mukofot",
        image: "/images/prezident_mukofot.png",
        images: ["/images/prezident_mukofot.png", "/images/prezident00.jpg", "/images/prezident01.jpg", "/images/prezident02.jpg", "/images/prezident03.jpg"],
        video: "/images/video6.mp4",
        desc: "Prezident maktablari tarixida ilk bor: Bir guruh öquvçilar nufuzli “Outstanding Pearson Learner Awards” xalqaro mukofotiga sazovor böldi.",
        content: `
            <p>Prezident maktablari tarixida ilk bor: Bir guruh öquvçilar nufuzli <b>“Outstanding Pearson Learner Awards”</b> xalqaro mukofotiga <a href="https://t.me/piimauz/33321" target="_blank" rel="noopener noreferrer" class="text-[#0088cc] hover:underline font-semibold">sazovor böldi</a>.</p>
        `
    },
    {
        id: 22,
        title: "MADANIYAT — DUNYONI BIRLAŞTIRUVÇI KÖPRIK!",
        date: "11 Noyabr, 2026",
        category: "Madaniyat",
        image: "/images/11_02.jpg",
        images: [
            "/images/11_02.jpg",
            "/images/11_01.jpg",
            "/images/11_03.jpg",
            "/images/11_04.jpg",
            "/images/11_05.jpg",
            "/images/11_06.jpg",
            "/images/11_07.jpg",
            "/images/11_08.jpg"
        ],
        desc: "Termiz şahridagi Prezident maktabining 9-sinf öquvçilari iştirokida zamonaviy yondaşuv fanidan “Tradition, Culture and Identity” (An’ana, madaniyat va özlik) mavzusi doirasida “Cultural Exhibition” — Madaniyatlar körgazmasi taşkil etildi.",
        content: `
            <p>Termiz şahridagi Prezident maktabining 9-sinf öquvçilari iştirokida zamonaviy yondaşuv fanidan <b>“Tradition, Culture and Identity”</b> (An’ana, madaniyat va özlik) mavzusi doirasida <b>“Cultural Exhibition”</b> — Madaniyatlar körgazmasi taşkil etildi.</p>
            <p>Tadbir davomida öquvçilar jamoalarga bölinib, özlari tanlagan xalqlar va mamlakatlar madaniyatini namoyiş etdilar. Har bir jamoa öz taqdimotlari orqali turli xalqlarning milliy liboslari, an’anaviy taomlari, musiqa va raqslari, tarixiy obidalari, anʼana va urf-odatlari haqida qiziqarli ma’lumotlar bilan örtoqlaşdi.</p>
            <p>Körgazma öquvçilarga nafaqat turli xalqlarning boy madaniy merosi bilan yaqindan tanişiş, balki özaro hurmat, bağrikenglik va madaniyatlararo muloqot könikmalarini rivojlantiriş imkonini ham berdi.</p>
        `
    },
    {
        id: 29,
        title: "Vakansiya: Termiz shahridagi Prezident maktabi jamoasiga malakali va tashabbuskor pedagoglarni taklif etadi!",
        date: "18 Noyabr, 2026",
        category: "E'lonlar",
        image: "/images/vakansiya.jpg",
        images: [
          "/images/vakansiya.jpg"
],
        desc: "Termiz shahridagi Prezident maktabi jamoasiga malakali va tashabbuskor pedagoglarni taklif etadi! Biologiya, uslubchi, robototexnika, shaxmat va laboratoriya yo'nalishlarida vakant o'rinlar mavjud.",
        content: `<div class="space-y-6 not-prose">
                <p class="text-base md:text-lg font-semibold text-slate-800 leading-relaxed">
                    Termiz shahridagi Prezident maktabi jamoasiga malakali va tashabbuskor pedagoglarni taklif etadi!
                </p>

                <div class="bg-gradient-to-br from-blue-50/90 via-sky-50/50 to-slate-50 border border-blue-100 rounded-2xl p-5 md:p-6 shadow-xs">
                    <h3 class="text-base md:text-lg font-extrabold text-slate-900 mb-4 flex items-center gap-2">
                        <span class="w-2.5 h-2.5 rounded-full bg-[#0088cc]"></span>
                        Quyidagi yo‘nalishlar bo'yicha vakant o'rinlar mavjud:
                    </h3>
                    <div class="grid grid-cols-1 gap-3">
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">Biologiya fani o'qituvchisi</b> — birinchi hamda oliy toifali (til bilish darajasi kamida B2)
                            </div>
                        </div>
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">Uslubchi (pedagog)</b> — hujjatlar bilan mukammal ishlash ko‘nikmasiga ega bo‘lishi lozim
                            </div>
                        </div>
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">To'garak rahbari</b> — robototexnika bo'yicha
                            </div>
                        </div>
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">To'garak rahbari</b> — shaxmat bo'yicha
                            </div>
                        </div>
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">Fizika fani laboranti</b>
                            </div>
                        </div>
                        <div class="flex items-start gap-3 bg-white p-3.5 rounded-xl border border-slate-100 shadow-xs hover:border-blue-200 transition-colors">
                            <span class="text-blue-500 font-bold text-lg leading-none mt-0.5 select-none">🔹</span>
                            <div class="text-slate-700 text-sm md:text-base">
                                <b class="text-slate-900 font-bold">Yoshlarni innovatsion ijodkorlik laboranti</b> — Informatika yoki amaliy matematika mutaxassisi
                            </div>
                        </div>
                    </div>
                </div>

                <div class="p-4 bg-amber-50/80 border border-amber-200/70 rounded-xl text-amber-900 text-sm md:text-base leading-relaxed">
                    Agar siz zamonaviy ta'lim muhitida faoliyat yuritish, iqtidorli o'quvchilar bilan ishlash va professional jamoaning bir qismi bo'lishni istasangiz, biz sizni kutamiz!
                </div>

                <div class="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
                    <p class="text-slate-700 text-sm md:text-base font-medium">
                        Nomzodlar joriy yilning <b>25-noyabr</b> sanasiga qadar soʻralgan maʼlumotlarni quyidagi manzilga yuborishlari talab etiladi:
                    </p>
                    <div class="flex items-center gap-3 flex-wrap">
                        <span class="text-slate-500 font-semibold text-sm">Bog‘lanish:</span>
                        <a href="https://t.me/Aziza1114" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 bg-[#0088cc] hover:bg-[#0077b5] text-white font-bold text-sm rounded-lg shadow-sm transition-all hover:scale-105">
                            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                            @Aziza1114
                        </a>
                    </div>
                </div>
            </div>`
    },
    {
        id: 30,
        title: "18-noyabr — O‘zbekiston Respublikasi Davlat bayrog‘i qabul qilingan kun!",
        date: "18 Noyabr, 2026",
        category: "Ma'naviyat",
        image: "/images/bayroq00.jpg",
        images: [
          "/images/bayroq00.jpg",
          "/images/bayroq3.jpg"
],
        video: "/images/bayroq.mp4",
        videos: ["/images/bayroq.mp4","/images/bayroq2.mp4","/images/bayroq4.mp4"],
        desc: "Davlatimiz bayrog‘i qabul qilinganining 35 yilligi munosabati bilan Surxondaryo viloyati harbiy orkestri hamda Termiz shahridagi Prezident maktabi orkestr jamoalari hamkorligida ko‘tarinki ruhda bayram konsert dasturi tashkil etildi.",
        content: `<p>Davlatimiz bayrog‘i qabul qilinganining 35 yilligi munosabati bilan Surxondaryo viloyati harbiy orkestri hamda Termiz shahridagi Prezident maktabi orkestr jamoalari hamkorligida ko‘tarinki ruhda bayram konsert dasturi tashkil etildi.</p>
            <p>Tantanali tadbirda Surxondaryo viloyati Milliy gvardiya bo‘linmasi vakillari, Surxondaryo faxriylar kengashi a’zolari hamda maktab jamoasi ishtirok etishdi.</p>
            <p>Vatanparvarlik ruhidagi kuy-qo‘shiqlar va musiqiy chiqishlar bayramga o‘zgacha shukuh bag‘ishlab, ishtirokchilarga unutilmas taassurotlar ulashdi.</p>
            <p>Bayram konserti yakunida o‘quvchilar uchun harbiy texnika va qurol-aslahalar ko‘rgazmasi tashkil etildi. Ko‘rgazma davomida yoshlar harbiy soha, harbiy texnikalar va Vatan himoyachilarining sharafli faoliyati bilan yaqindan tanishish imkoniga ega bo‘ldilar.</p>`
    },
    {
        id: 31,
        title: "Ilm, innovatsiya va hamkorlik: Prezident maktabi Denov institutiga tashrif buyurdi",
        date: "23 Noyabr, 2026",
        category: "Taşrif",
        image: "/images/roadshow_00.jpg",
        images: [
          "/images/roadshow_00.jpg",
          "/images/roadshow_01.jpg"
],
        video: "/images/roadshow_video.mp4",
        desc: "Termiz shahridagi Prezident maktabi o‘quvchilari maktab maslahatchisi Azizbek Asamov hamrohligida Denov tadbirkorlik va pedagogika institutida bo‘lib, fizika va kimyo laboratoriyalari, o‘quv jarayonlari bilan tanishdilar hamda o‘zaro hamkorlik memorandumi imzolandi.",
        content: `<p>Termiz shahridagi Prezident maktabi o‘quvchilari maktab maslahatchisi Azizbek Asamov hamrohligida Denov tadbirkorlik va pedagogika institutida bo‘lib, fizika va kimyo laboratoriyalari, o‘quv jarayonlari bilan tanishdilar hamda o‘zaro hamkorlik memorandumi imzolandi.</p>
            <p>Shu bilan birga, o‘quvchilar institutda o‘tkazilgan IT Roadshow tadbirida faol qatnashib, sovrinli o‘rinlarni qo‘lga kiritdilar, AI, freelancing va startaplar bo‘yicha yetakchi kompaniyalar spikerlarining ma’ruzalarini tingladilar.</p>`
    },
    {
        id: 32,
        title: "Denov Tadbirkorlik va Pedagogika universitetida IT Community of Uzbekistan tomonidan navbatdagi Roadshow tadbiri tashkil etildi",
        date: "23 Noyabr, 2026",
        category: "Texnologiya",
        image: "/images/roadshow_00.jpg",
        images: [
          "/images/roadshow_00.jpg",
          "/images/roadshow_01.jpg",
          "/images/roadshow_02.jpg",
          "/images/roadshow_03.jpg",
          "/images/roadshow_04.jpg",
          "/images/roadshow_05.jpg",
          "/images/roadshow_06.jpg"
],
        desc: "Denov Tadbirkorlik va Pedagogika universitetida IT Community of Uzbekistan tomonidan navbatdagi Roadshow tadbiri tashkil etildi. Tadbirda Termiz shahridagi Prezident maktabi o‘quvchilari ham faol ishtirok etib, bir qancha sovrinli o‘rinlarni qo‘lga kiritishdi!",
        content: `<p>Denov Tadbirkorlik va Pedagogika universitetida IT Community of Uzbekistan tomonidan navbatdagi Roadshow tadbiri tashkil etildi. Tadbirda Termiz shahridagi Prezident maktabi o‘quvchilari ham faol ishtirok etib, o‘z bilim va salohiyatlarini namoyon etishdi hamda bir qancha sovrinli o‘rinlarni qo‘lga kiritishdi!</p>
            <p>Roadshow doirasida Huawei, Uzum, School 21, WomanTech kabi yetakchi kompaniya va tashkilotlar vakillari ham ishtirok etib, o‘z tajribalari bilan o‘rtoqlashdilar. Shuningdek, spikerlar tomonidan sun’iy intellekt (AI), freelancing, startaplar, zamonaviy texnologiyalar va IT sohasidagi istiqbolli imkoniyatlar haqida qiziqarli ma’ruzalar taqdim etildi.</p>
            <p>Bunday tadbirlar yoshlarning texnologiyalarga bo‘lgan qiziqishini oshirish, soha mutaxassislari bilan muloqot qilish, yangi bilim va tajribalar orttirish uchun muhim platforma hisoblanadi.</p>`
    },
    {
        id: 33,
        title: "Termiz şahridagi Prezident maktabida Yangi yil şukuhi!",
        date: "8 Dekabr, 2026",
        category: "Ma'naviyat",
        image: "/images/obloshka.jpg",
        images: ["/images/obloshka.jpg"],
        video: "/images/yangi_yil_01.mp4",
        desc: "Bayramona kayfiyat, kötarinki ruh va yangi yil möjizalariga tayyorgarlik! Archa bezatiş jarayonida har bir bezakka mehr, har bir lahzaga özgaça zavq mujassam.",
        content: `
            <p>Bayramona kayfiyat, kötarinki ruh va yangi yil möjizalariga tayyorgarlik!</p>
            <p>Archa bezatiş jarayonida har bir bezakka mehr, har bir lahzaga özgaça zavq mujassam.</p>
            <p>Yangi yil nafasi qalblarga quvonç, xonadonlarga fayz-u baraka olib kelsin!</p>
        `
    },
    {
        id: 34,
        title: "Agentlik tizimidagi maktab öquvçilari xalqaro olimpiadada sovrindor böldi",
        date: "9 Dekabr, 2026",
        category: "Olimpiada",
        image: "/images/xalqaro_00.jpg",
        images: [
            "/images/xalqaro_00.jpg",
            "/images/xalqaro_01.jpg",
            "/images/xalqaro_02.jpg"
        ],
        desc: "Bolgariya poytaxti Sofiya şahrida ötgan 23-Xalqaro yoşlar tabiiy fanlar olimpiadasida (IJSO 2026) Özbekiston terma jamoasi 4 ta bronza medalini qölga kiritdi.",
        content: `
            <p>Avvalroq Bolgariya poytaxti Sofiya şahrida 23-Xalqaro yoşlar tabiiy fanlar olimpiadasi (IJSO 2026) bölib ötayotgani haqida <a href="https://t.me/piimauz/33616" target="_blank" rel="noopener noreferrer" class="text-[#0088cc] hover:underline font-semibold">xabar bergan edik.</a></p>
            <p>Bugun öz yakuniga yetgan nufuzli musobaqada dunyoning 48 ta davlatidan jami 288 nafar iqtidorli öquvçi iştirok etib, fizika, kimyo va biologiya fanlari böyiça nazariy hamda amaliy bilimlarini sinovdan ötkazdi.</p>
            <p>Quvonarlisi, Özbekiston terma jamoasi safida iştirok etgan 6 nafar öquvçidan 4 nafari sovrindorlar qatoridan joy oldi. Mamlakatimiz şarafini munosib himoya qilgan yoşlarimiz 4 ta bronza medalini qölga kiritdi.</p>
            <p><b>Bronza medali sohiblari:</b></p>
            <ul>
                <li>✔️ Jasurbek Murodullayev — Navoiy viloyati, Navoiy şahridagi Prezident maktabi öquvçisi;</li>
                <li>✔️ Uluğbek Botirboyev — Xorazm viloyati, Urganç tumanidagi ixtisoslaştirilgan maktab öquvçisi;</li>
                <li>✔️ Asadbek Abdullayev — Toşkent şahridagi Prezident maktabi öquvçisi;</li>
                <li>✔️ Ğolib Xidirov — Toşkent şahri, Olmazor tumanidagi ixtisoslaştirilgan maktab öquvçisi.</li>
            </ul>
            <p>Mazkur natija öquvçilarimizning tabiiy fanlar böyiça bilim va salohiyati, puxta tayyorgarligi hamda ustozlarining fidokorona mehnati samarasidir.</p>
            <p>Olimpiadaning yopiliş marosimida yana bir muhim voqea yuz berdi: IJSO bayroği ramziy tarzda Özbekistonga topşirildi.</p>
            <p><b>Demak, 2027-yilda 24-Xalqaro yoşlar tabiiy fanlar olimpiadasiga Özbekiston mezbonlik qiladi!</b></p>
            <p>Bu esa mamlakatimiz yoşlarining xalqaro ilmiy maydondagi iştirokini yanada kengaytiriş, iqtidorli öquvçilarni qöllab-quvvatlaş va tabiiy fanlarga bölgan qiziqişni oşiriş yölida muhim imkoniyatdir.</p>
            <p>Medal sohiblarini, ularning ustozlari va ota-onalarini erişilgan yutuq bilan samimiy muborakbod etamiz!</p>
            <hr class="my-6 border-slate-200" />
            <p><b>Students of schools under the Agency win medals at an international olympiad</b></p>
            <p>As previously reported, the 23rd International Junior Science Olympiad (IJSO 2026) was held in Sofia, the capital of Bulgaria. The prestigious competition, which concluded today, brought together 288 talented students from 48 countries around the world. Participants tested their theoretical knowledge and practical skills in physics, chemistry and biology.</p>
            <p>We are pleased to announce that four of the six students representing Uzbekistan’s national team were among the medal winners. Our young participants proudly represented the country and secured four bronze medals.</p>
            <p><b>Bronze medalists:</b></p>
            <ul>
                <li>✔️ Jasurbek Murodullayev — student of the Presidential School in Navoi, Navoi Region;</li>
                <li>✔️ Ulugbek Botirboyev — student of the specialized school in Urganch District, Khorezm Region;</li>
                <li>✔️ Asadbek Abdullayev — student of the Presidential School in Tashkent;</li>
                <li>✔️ G‘olib Xidirov — student of the specialized school in Almazar District, Tashkent.</li>
            </ul>
            <p>These achievements are the result of our students’ strong knowledge and abilities in natural sciences, thorough preparation, and the dedicated efforts of their teachers.</p>
            <p>Another significant moment took place during the closing ceremony of the Olympiad: the IJSO flag was symbolically handed over to Uzbekistan.</p>
            <p><b>This means that Uzbekistan will host the 24th International Junior Science Olympiad in 2027!</b></p>
            <p>This will provide an important opportunity to further expand the participation of young people from Uzbekistan in the international scientific arena, support talented students, and promote greater interest in natural sciences.</p>
            <p>We sincerely congratulate the medalists, their teachers and parents on this achievement and wish them continued success in future international science olympiads!</p>
        `
    },
    {
        id: 35,
        title: "Respublikamizdagi barça Prezident maktablarida I semestr yakuni munosabati bilan imtihon jarayonlariga start berildi.",
        date: "9 Dekabr, 2026",
        category: "Ilm-fan",
        image: "/images/imtihonlar2.jpg",
        images: ["/images/imtihonlar2.jpg"],
        video: "/images/imtihonlar.mp4",
        desc: "Respublikamizdagi barça Prezident maktablarida I semestr yakuni munosabati bilan imtihon jarayonlariga start berildi. Termiz şahridagi Prezident maktabida ham imtihonlar qizğin ötkazilmoqda.",
        content: `
            <p>Respublikamizdagi barça Prezident maktablarida I semestr yakuni munosabati bilan imtihon jarayonlariga start berildi.</p>
            <p>Jumladan, Termiz şahridagi Prezident maktabida ham imtihonlar belgilangan tartib asosida, qizğin ötkazilmoqda.</p>
        `
    },
    {
        id: 36,
        title: "ÇEF TALENT — loyihamizning navbatdagi soni!",
        date: "9 Dekabr, 2026",
        category: "Ma'naviyat",
        image: "/images/chef.jpg",
        images: ["/images/chef.jpg"],
        video: "/images/chef.mp4",
        desc: "Loyihamizning bu galgi mehmoni — 11-sinf öquvçisi Uralova Jasmina! Uşbu sonimizda Jasmina özining pazandalik mahoratini namoyiş etib, bayramona şirinliklar tayyorladi.",
        content: `
            <p>Loyihamizning bu galgi mehmoni — 11-sinf öquvçisi Uralova Jasmina!</p>
            <p>Uşbu sonimizda Jasmina özining pazandalik mahoratini namoyiş etib, Yangi yil dasturxoniga özgaça fayz bağişlaydigan bayramona şirinliklar tayyorladi.</p>
            <p>Şuningdek, suhbat davomida uning erişgan yutuqlari, bilim va salohiyati, kelajakdagi maqsadlari hamda yoşlar uçun yaratilgan imkoniyatlar haqida söz yuritdik.</p>
            <p>Zero, har bir yoşning öziga xos iqtidori bor. Muhimi, uni kaşf etiş va namoyon qiliş uçun imkoniyat yaratişdir!</p>
            <p><b>ÇEF TALENT — Iqtidorni kaşf etamiz, mahoratni namoyon qilamiz!</b></p>
            <p>Yangi sonimizni tomoşa qiling va Jasminaning ijodiy mahoratidan bahramand böling!</p>
        `
    }
];

export const newsData = [...rawNewsData].reverse();
