"use strict";
// Filmlar. Replika: [kim, inglizcha (*yulduzcha* ichidagi so'z "bo'sh so'zlar" rejimida yashiriladi), o'zbekcha, kamera [x, y, kattalik], sahna hodisasi]
const actor = (id, x, y, o) => {
  const hair = {
    long: `<path d="M-19-66c0-14 8-21 19-21s19 7 19 21v24h-9v-22h-20v22h-9z" fill="${o.hair}"/>`,
    short: `<path d="M-17-66c-2-14 6-20 17-20s19 6 17 20l-5-8c-8 2-17 1-22-2z" fill="${o.hair}"/>`,
    bun: `<circle cx="0" cy="-88" r="7" fill="${o.hair}"/><path d="M-17-65c-1-13 6-19 17-19s18 6 17 19c-6-4-10-8-12-11-5 5-13 9-22 11z" fill="${o.hair}"/>`,
    hat: `<path d="M-18-72c0-10 7-15 18-15s18 5 18 15z" fill="${o.hair}"/><path d="M-20-73h42v5h-42z" fill="#1E1B55"/><circle cx="0" cy="-79" r="3" fill="#FFD23F"/>`
  }[o.style];
  const back = o.style === "long" ? hair : "", front = o.style === "long" ? `<path d="M-16-68c1-11 7-16 16-16s15 5 16 16c-8-1-13-5-16-9-4 5-9 8-16 9z" fill="${o.hair}"/>` : hair;
  return `<g transform="translate(${x} ${y})"><g class="actor" data-a="${id}">${back}<path d="M-22 0c0-34 8-47 22-47s22 13 22 47z" fill="${o.shirt}"/><path d="M-5-54h10v10l-5 5-5-5z" fill="${o.skin}"/><circle cy="-67" r="16" fill="${o.skin}"/>${front}<g class="lids"><circle cx="-6" cy="-66" r="2" fill="#1E1B55"/><circle cx="6" cy="-66" r="2" fill="#1E1B55"/></g><ellipse class="mouth" cx="0" cy="-58" rx="3.6" ry="1.1" fill="#7A1F3D"/>${o.extra || ""}</g></g>`;
};
const stars = (n, h) => Array.from({ length: n }, (_, i) => `<circle cx="${(i * 73 + 11) % 320}" cy="${(i * 47 + 7) % h}" r="${i % 3 ? .7 : 1.2}" fill="#fff" opacity="${.45 + i % 4 * .15}"/>`).join("");

const FILMS = [
{ id: "key", level: "A1", title: "The Lost Key", uz: "Yo'qolgan kalit",
  cast: { mia: { pitch: 1.25, v: 0 }, cat: { pitch: .65, v: 1 } },
  scene: `<rect width="320" height="180" fill="#2D2A7A"/>${stars(26, 90)}<circle cx="52" cy="36" r="17" fill="#FFE9A0"/>
    <path d="M0 160V86h34V66h30v28h26v66z" fill="#201D5E"/><path d="M44 78h7v8h-7zM14 98h7v8h-7zM70 104h7v8h-7z" fill="#FFD23F"/>
    <rect x="190" y="18" width="130" height="142" fill="#C9506E"/><rect x="204" y="34" width="28" height="32" fill="#FFD23F"/><path d="M218 34v32M204 50h28" stroke="#8E2F4B" stroke-width="2"/>
    <rect x="246" y="78" width="44" height="82" fill="#6B2140"/><g class="door"><rect x="250" y="82" width="36" height="78" fill="#1C7C50"/><circle cx="256" cy="122" r="2.500" fill="#FFD23F"/></g>
    <rect x="236" y="152" width="64" height="8" fill="#8E2F4B"/><rect y="160" width="320" height="20" fill="#151342"/>
    <g class="lampost"><path d="M112 160V58h16" fill="none" stroke="#151342" stroke-width="4"/><path d="M122 58h14l-3 8h-8z" fill="#151342"/><path class="beam" d="M125 66h8l34 94H92z" fill="#FFD23F" opacity=".22"/></g>
    <g class="keyitem"><circle cx="214" cy="146" r="4" fill="none" stroke="#FFD23F" stroke-width="2.500"/><path d="M218 146h13v4M226 146v3" stroke="#FFD23F" stroke-width="2.500" fill="none"/></g>
    <g class="pot"><path d="M203 146h24l-4 14h-16z" fill="#E58B4A"/><path d="M215 146v-14M210 146l-5-10M220 146l6-10" stroke="#1C7C50" stroke-width="2"/><circle cx="215" cy="130" r="5" fill="#F9B9CC"/><circle cx="204" cy="135" r="4" fill="#fff"/><circle cx="227" cy="135" r="4" fill="#fff"/></g>
    ${actor("mia", 150, 162, { skin: "#F2C19B", hair: "#8A3B1F", style: "long", shirt: "#FFD23F" })}
    <g class="actor" data-a="cat"><svg x="246" y="116" width="36" height="37" viewBox="0 0 100 104"><path class="tail" d="M76 94c16 0 18-14 12-24" fill="none" stroke="#100E38" stroke-width="8" stroke-linecap="round"/><path d="M22 104c0-26 10-38 28-38s28 12 28 38z" fill="#100E38"/><path d="M18 14l18 12h28l18-12v34c0 17-13 28-32 28S18 65 18 48z" fill="#100E38"/><g class="lids"><circle cx="37" cy="46" r="9" fill="#FFD23F"/><circle cx="63" cy="46" r="9" fill="#FFD23F"/><circle cx="36" cy="46" r="4" fill="#100E38"/><circle cx="62" cy="46" r="4" fill="#100E38"/></g><ellipse class="mouth" cx="50" cy="62" rx="6" ry="1.800" fill="#F9B9CC"/></svg></g>`,
  lines: [
    ["mia", "Oh no! Where is my *key*?", "Voy! Kalitim qani?", [150, 105, 1.9]],
    ["cat", "Good *evening*. Are you *lost*?", "Xayrli kech. Adashib qoldingizmi?", [262, 125, 2.2]],
    ["mia", "You are a *cat*! Can you *talk*?", "Sen mushuksan-ku! Gapira olasanmi?", [180, 108, 1.7]],
    ["cat", "Yes, I *can*. Look *under* the flowers.", "Ha, olaman. Gullarning tagiga qara.", [240, 125, 2]],
    ["mia", "It is *here*! *Thank* you, little cat.", "U shu yerda ekan! Rahmat, kichkina mushuk.", [190, 118, 1.9], "found"],
    ["cat", "You are *welcome*. I like *fish*.", "Arzimaydi. Men baliqni yaxshi ko'raman.", [252, 118, 1.8], "open"]] },

{ id: "train", level: "A2", title: "The Last Train", uz: "So'nggi poyezd",
  cast: { sam: { pitch: .8, v: 1 }, lena: { pitch: 1.15, v: 0 } },
  scene: `<rect width="320" height="180" fill="#3B7C8C"/><path d="M0 60L50 24l46 34 50-40 62 44 44-28 68 34v60H0z" fill="#2B6272"/><rect y="98" width="320" height="34" fill="#1F4652"/>
    <path d="M0 126h320M0 118h320" stroke="#8FB5BE" stroke-width="2"/>
    <g class="train"><rect x="-330" y="58" width="322" height="66" rx="14" fill="#E0453F"/><path d="M-330 98h322v8h-322z" fill="#fff"/><g fill="#FFE9A0"><rect x="-310" y="68" width="40" height="22" rx="3"/><rect x="-258" y="68" width="40" height="22" rx="3"/><rect x="-206" y="68" width="40" height="22" rx="3"/><rect x="-154" y="68" width="40" height="22" rx="3"/><rect x="-102" y="68" width="40" height="22" rx="3"/><rect x="-46" y="68" width="30" height="22" rx="8"/></g><circle cx="-13" cy="112" r="4" fill="#FFF6D3"/></g>
    <g class="glow"><circle cx="6" cy="106" r="44" fill="#FFF1B0" opacity=".25"/><circle cx="6" cy="106" r="20" fill="#FFF1B0" opacity=".5"/><circle cx="6" cy="106" r="7" fill="#fff"/></g>
    <rect y="132" width="320" height="48" fill="#D9C7B0"/><rect y="132" width="320" height="5" fill="#FFD23F"/>
    <path d="M0 0h320v14H0z" fill="#17343D"/><path d="M40 14v118M280 14v118" stroke="#17343D" stroke-width="6"/>
    <g><path d="M160 14v14" stroke="#17343D" stroke-width="2"/><circle cx="160" cy="40" r="13" fill="#fff" stroke="#17343D" stroke-width="3"/><path d="M160 40v-8" stroke="#17343D" stroke-width="2.500"/><path class="hand" d="M160 40h9" stroke="#C22650" stroke-width="1.500"/></g>
    <path d="M206 146h66v5h-66zM212 151v14M266 151v14" fill="#7B4A2B" stroke="#7B4A2B" stroke-width="4"/>
    ${actor("sam", 112, 172, { skin: "#C98E62", hair: "#2A1B16", style: "short", shirt: "#2D2A7A", extra: '<path d="M18-20h18v18H18z" fill="#7B4A2B"/><path d="M23-20v-4h8v4" fill="none" stroke="#7B4A2B" stroke-width="2"/>' })}
    ${actor("lena", 226, 172, { skin: "#F2C19B", hair: "#1E1B55", style: "bun", shirt: "#F9B9CC" })}`,
  lines: [
    ["sam", "Excuse me, did the last train *leave*?", "Kechirasiz, oxirgi poyezd ketib qoldimi?", [130, 110, 1.7]],
    ["lena", "Yes, it *left* five minutes *ago*.", "Ha, besh daqiqa oldin ketdi.", [222, 112, 1.9]],
    ["sam", "But I have to be *home* *tonight*!", "Lekin men bugun kechqurun uyda bo'lishim shart!", [118, 112, 2.1]],
    ["lena", "Don't *worry*. My brother is *going* to drive here.", "Xavotir olmang. Akam mashinada shu yerga kelmoqchi.", [220, 112, 1.8]],
    ["sam", "Wait! What is that *light*?", "To'xtang! Anavi yorug'lik nima?", [90, 105, 1.6], "light"],
    ["lena", "It's *another* train! You are very *lucky*.", "Bu boshqa poyezd! Omadingiz bor ekan.", [160, 95, 1.1], "arrive"]] },

{ id: "case", level: "B1", title: "The Wrong Suitcase", uz: "Boshqa birovning jomadoni",
  cast: { nora: { pitch: 1.1, v: 0 }, officer: { pitch: .7, v: 1 } },
  scene: `<rect width="320" height="180" fill="#E9B44C"/><path d="M0 0h320v96H0z" fill="#F4D58D"/><g fill="#8CC6D9"><path d="M14 18h64v58H14zM86 18h64v58H86zM158 18h64v58h-64z"/></g>
    <g class="plane"><path d="M20 52l44-5c6 0 10 2 10 4s-4 3-10 3l-16 1-9 10h-5l4-9-12 1-4 4h-4l2-7z" fill="#fff"/></g><path d="M14 47h64M86 47h64M158 47h64M46 18v58M118 18v58M190 18v58" stroke="#F4D58D" stroke-width="2"/>
    <rect x="240" y="22" width="66" height="26" rx="3" fill="#1E1B55"/><text x="273" y="39" fill="#FFD23F" font-size="11" font-weight="700" text-anchor="middle">Lost bags</text>
    <rect y="140" width="320" height="40" fill="#B9772F"/><rect x="104" y="126" width="112" height="42" fill="#5B2E1A"/><rect x="98" y="120" width="124" height="8" fill="#7B4A2B"/>
    ${actor("nora", 72, 172, { skin: "#8D5A3B", hair: "#22130E", style: "long", shirt: "#C22650" })}
    ${actor("officer", 254, 172, { skin: "#F2C19B", hair: "#2D2A7A", style: "hat", shirt: "#2D2A7A" })}
    <g class="shine"><path d="M136 94l-22-50h92l-22 50z" fill="#fff" opacity=".45"/></g>
    <g><g class="lidtop"><rect x="132" y="90" width="56" height="10" rx="3" fill="#0F5B3A"/><path d="M152 90v-5h16v5" fill="none" stroke="#0F5B3A" stroke-width="3"/></g><g class="papers"><path d="M140 100V84l12-3v19zM168 100V80l14 4v16z" fill="#fff"/><path d="M150 100V78h22v22z" fill="#FBE7B2"/><path d="M154 94l5-8 5 4 4-8" stroke="#C22650" stroke-width="1.500" fill="none" stroke-dasharray="2 2"/></g><rect x="132" y="98" width="56" height="22" rx="3" fill="#1C7C50"/><path d="M142 98v22M178 98v22" stroke="#0F5B3A" stroke-width="3"/></g>`,
  lines: [
    ["nora", "I think I have *picked* up the *wrong* suitcase.", "Adashib boshqa jomadonni olib ketibman, shekilli.", [84, 108, 1.8]],
    ["officer", "What did you *find* when you *opened* it?", "Uni ochganingizda nima topdingiz?", [246, 108, 1.9]],
    ["nora", "It was *full* of old letters and a *map*.", "U eski xatlar va bitta xarita bilan to'la edi.", [130, 98, 1.8], "opened"],
    ["officer", "If I *were* you, I would close it *quickly*.", "O'rningizda bo'lsam, uni tezda yopardim.", [240, 106, 2.1]],
    ["nora", "Why? Have you *seen* this case *before*?", "Nega? Bu jomadonni oldin ko'rganmisiz?", [96, 106, 2.1]],
    ["officer", "Yes. I have been *looking* for it for twenty *years*.", "Ha. Men uni yigirma yildan beri qidiraman.", [252, 98, 2.6]]] },

{ id: "frame", level: "B2", title: "The Empty Frame", uz: "Bo'sh rom",
  cast: { ruth: { pitch: .95, v: 0 }, guard: { pitch: .75, v: 1 } },
  scene: `<rect width="320" height="180" fill="#7A1F3D"/><path d="M0 120h320v24H0z" fill="#5E152D"/><rect y="144" width="320" height="36" fill="#C99A5B"/><path d="M0 144h320" stroke="#5E152D" stroke-width="3"/>
    <rect x="22" y="34" width="50" height="62" fill="#FFD23F"/><rect x="27" y="39" width="40" height="52" fill="#8CC6D9"/><path d="M27 91V74l12-12 12 14 8-8 8 8v15z" fill="#1C7C50"/>
    <rect x="248" y="34" width="50" height="62" fill="#FFD23F"/><rect x="253" y="39" width="40" height="52" fill="#F9B9CC"/><circle cx="273" cy="60" r="10" fill="#C22650"/><path d="M258 91c0-16 30-16 30 0z" fill="#2D2A7A"/>
    <path class="spot" d="M150 0h20l50 108H100z" fill="#FFF1B0" opacity=".28"/>
    <g class="frame"><path d="M118 24h84v76h-84z" fill="none" stroke="#FFD23F" stroke-width="8"/><path d="M124 30h70v64h-70z" fill="#43101F"/><path d="M126 92l6-7 5 6 7-9M190 32l-6 7-5-5" stroke="#E9DCC0" stroke-width="2" fill="none"/></g>
    ${actor("ruth", 116, 172, { skin: "#F2C19B", hair: "#D9D6E8", style: "bun", shirt: "#1E1B55", extra: '<circle cx="-6" cy="-66" r="5" fill="none" stroke="#1E1B55"/><circle cx="6" cy="-66" r="5" fill="none" stroke="#1E1B55"/><path d="M-1-66h2" stroke="#1E1B55"/>' })}
    ${actor("guard", 210, 172, { skin: "#8D5A3B", hair: "#1C7C50", style: "hat", shirt: "#1C7C50" })}
    <rect class="dark" width="320" height="180" fill="#0D0B30"/>`,
  lines: [
    ["ruth", "The painting was *stolen* while the guard was *asleep*.", "Qorovul uxlab yotganda rasm o'g'irlangan.", [140, 88, 1.4]],
    ["guard", "I wasn't asleep! The lights *suddenly* went *out*.", "Men uxlamadim! Chiroqlar to'satdan o'chib qoldi.", [206, 108, 2], "blackout"],
    ["ruth", "*Although* the alarm was on, nobody *heard* it.", "Signalizatsiya yoniq bo'lsa ham, uni hech kim eshitmagan.", [122, 106, 2.1]],
    ["guard", "Whoever did it must have *known* the *code*.", "Buni kim qilgan bo'lsa, kodni bilgan bo'lishi kerak.", [206, 104, 2.2]],
    ["ruth", "Only two people *knew* the code: you and *I*.", "Kodni faqat ikki kishi bilardi: siz va men.", [163, 100, 1.7]],
    ["guard", "Then one of us is *lying*, and it isn't *me*.", "Demak, ikkimizdan birimiz yolg'on gapiryapmiz va bu men emasman.", [210, 104, 2.8]]] },

{ id: "signal", level: "C1", title: "The Signal", uz: "Signal",
  cast: { captain: { pitch: 1, v: 0 }, ship: { pitch: .5, v: 1 } },
  scene: `<rect width="320" height="180" fill="#0F1440"/><g class="space">${stars(60, 130)}<circle cx="246" cy="52" r="30" fill="#3D8FD1"/><path d="M226 40c10-8 22-2 20 6s-14 8-12 16-10-2-12-10 0-9 4-12zM256 62c8-4 14 0 12 8l-10 6z" fill="#4DB37E"/></g>
    <path d="M0 0h320v22L284 12H36L0 22zM0 180v-54l40-10h240l40 10v54z" fill="#4A5A8C"/><path d="M36 12L22 118M284 12l14 106M160 12v104" stroke="#4A5A8C" stroke-width="6"/>
    <path d="M40 116h240l12 14H28z" fill="#6E80B8"/><g class="lights"><circle cx="70" cy="123" r="3" fill="#E0453F"/><circle cx="84" cy="123" r="3" fill="#FFD23F"/><circle cx="98" cy="123" r="3" fill="#4DB37E"/><path d="M226 120h30v6h-30z" fill="#FFD23F"/></g>
    <g class="actor" data-a="ship"><rect x="172" y="60" width="66" height="44" rx="5" fill="#0A0D2E" stroke="#8CC6D9" stroke-width="2.500"/><g class="wave" fill="#8CF0D0"><rect x="182" y="78" width="4" height="8"/><rect x="190" y="74" width="4" height="16"/><rect x="198" y="70" width="4" height="24"/><rect x="206" y="72" width="4" height="20"/><rect x="214" y="76" width="4" height="12"/><rect x="222" y="79" width="4" height="6"/></g></g>
    ${actor("captain", 112, 176, { skin: "#C98E62", hair: "#22130E", style: "short", shirt: "#E58B4A", extra: '<path d="M-10-34h20v8h-20z" fill="#fff"/><path d="M-22 0c0-14 1-22 4-29l5 29z" fill="#C96F31"/>' })}
    <rect class="alert" width="320" height="180" fill="#E0453F"/>`,
  lines: [
    ["captain", "Not once in nine years have we *received* a *signal*.", "To'qqiz yil ichida biror marta ham signal olmaganmiz.", [128, 96, 1.5]],
    ["ship", "Captain, the message *appears* to be coming from *Earth*.", "Kapitan, xabar chamasi Yerdan kelyapti.", [210, 78, 2.2]],
    ["captain", "That is *impossible*. Earth has been *silent* for decades.", "Buning iloji yo'q. Yer o'nlab yillardan beri jim.", [116, 108, 2.2]],
    ["ship", "*Nevertheless*, the voice is *unmistakably* yours.", "Shunga qaramay, ovoz shubhasiz sizniki.", [204, 80, 2.6], "alarm"],
    ["captain", "Had I *known*, I would never have *answered* it.", "Bilganimda, unga hech qachon javob bermagan bo'lardim.", [114, 108, 2.7]],
    ["ship", "What it *says*, Captain, is: do not come *home*.", "Unda aytilishicha, kapitan: uyga qaytmang.", [190, 72, 1.2]]] }
];
