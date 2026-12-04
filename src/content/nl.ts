import type { Dictionary, LegalSection } from "./en";

const nl: Dictionary = {
  meta: {
    localeName: "Nederlands",
    htmlLang: "nl",
    ogLocale: "nl_NL",
    title: "uFlow — Alles rond eten. Eindelijk verbonden.",
    description:
      "uFlow verbindt recepten, maaltijdplanning, boodschappen, voorraad, voeding en eetbudget in één iPhone-app. We zoeken nu founding betatesters.",
    pages: {
      features: { title: "Functies", description: "Vandaag, Recepten, Slimme voorraad, Boodschappen, Voeding, Budget en Maaltijdplanning — en hoe ze samenwerken." },
      beta: { title: "Doe mee met de founding beta", description: "Help uFlow vormgeven. Gratis TestFlight-toegang voor een kleine groep founding testers op iPhone." },
      about: { title: "Over uFlow", description: "Waarom uFlow bestaat, en wie het bouwt." },
      privacy: { title: "Privacybeleid", description: "Hoe uFlow en deze website met je gegevens omgaan." },
      terms: { title: "Gebruiksvoorwaarden", description: "Voorwaarden voor de uFlow-beta en deze website." },
      support: { title: "Support", description: "Hulp bij uFlow, TestFlight en het geven van feedback." },
    },
  },

  common: {
    skip: "Naar de inhoud",
    joinBeta: "Doe mee met de beta",
    explore: "Ontdek uFlow",
    learnMore: "Meer weten",
    allFeatures: "Alle functies",
    menu: "Menu",
    close: "Sluiten",
    language: "Taal",
    status: { beta: "In beta", development: "In ontwikkeling", planned: "Gepland" },
    concept: "Conceptweergave",
    conceptNote: "Illustratief ontwerp. Definitieve schermen kunnen afwijken.",
    iphoneFirst: "Eerst iPhone · TestFlight",
    draft: "Concept",
  },

  nav: {
    features: "Functies",
    how: "Hoe het werkt",
    about: "Over",
    faq: "FAQ",
  },

  hero: {
    eyebrow: "Founding beta · iPhone",
    titleA: "Alles rond eten.",
    titleB: "Eindelijk verbonden.",
    body: "Je recepten, boodschappen, keuken, voeding en budget. Eén systeem, gebouwd rond hoe je echt eet.",
    meta: ["Gratis tijdens de beta", "Geen account nodig om rond te kijken", "Gemaakt in Nederland"],
  },

  problem: {
    eyebrow: "Het probleem",
    title: "Eten zit verspreid over vijf apps die elkaar niet kennen.",
    body: "Recepten op de ene plek. Een boodschappenlijst op een andere. Voeding in een derde app, uitgaven in een spreadsheet, en wat er in de koelkast ligt alleen in je hoofd. Je typt dezelfde informatie steeds opnieuw over, en koopt nog steeds dingen die je al had.",
    apps: [
      { name: "Recepten-app", note: "weet niet wat je hebt" },
      { name: "Notitielijst", note: "weet niet wat je kookt" },
      { name: "Calorieteller", note: "elke maaltijd opnieuw typen" },
      { name: "Spreadsheet", note: "bonnetjes met de hand" },
      { name: "Je geheugen", note: "“hebben we nog rijst?”" },
    ],
    stat: "Hetzelfde ingrediënt. Vijf keer getypt.",
  },

  solution: {
    eyebrow: "Het idee",
    title: "Eén eetsysteem in plaats van vijf apps.",
    body: "In uFlow voer je een product één keer in. Het wordt voorraad als je het koopt, een ingrediënt als een recept het nodig heeft, een kostenpost als je een maaltijd plant, en voeding als je het eet. Elk onderdeel werkt met dezelfde gegevens.",
    points: [
      { title: "Eén keer invoeren", body: "Een product neemt prijs, verpakkingsgrootte en voedingswaarde overal mee naartoe." },
      { title: "Zie wat je hebt", body: "Recepten laten zien welke ingrediënten op voorraad zijn en wat je nog nodig hebt." },
      { title: "Weet wat eten kost", body: "Maaltijden krijgen een geschatte prijs per portie, op basis van wat jij echt betaalde." },
    ],
  },

  flow: {
    eyebrow: "Hoe het werkt",
    title: "Van winkel tot bord, één verbonden kringloop.",
    body: "Een maaltijd plannen en hem eten zijn twee aparte stappen. Een planning verandert nooit je voorraad of je cijfers — alleen een bevestigde maaltijd doet dat. Zo laat je keuken altijd de werkelijkheid zien, niet je voornemens.",
    steps: [
      { k: "Boodschappen", d: "Maak een lijst op basis van je planning en wat bijna op is." },
      { k: "Aankopen", d: "Vink af wat je kocht, tegen de prijs die je betaalde." },
      { k: "Voorraad", d: "Aankopen komen in je keukenvoorraad terecht." },
      { k: "Recepten", d: "Recepten checken je voorraad op wat beschikbaar is." },
      { k: "Planning", d: "Plan maaltijden voor de week. Er wordt nog niets gebruikt." },
      { k: "Bevestigd", d: "Bevestig wat je at. Voorraad, kosten en voeding worden bijgewerkt." },
    ],
    planned: "Gepland",
    confirmed: "Bevestigd",
    plannedNote: "Voornemen. Verandert niets.",
    confirmedNote: "Werkelijkheid. Werkt voorraad, kosten en voeding bij.",
  },

  features: {
    eyebrow: "Functies",
    title: "Acht onderdelen. Eén systeem.",
    body: "Elk onderdeel is los al handig. Samen halen ze het handwerk ertussen weg.",
    items: {
      today: {
        name: "Vandaag",
        tagline: "Je eetdag in één oogopslag.",
        body: "Wat er gepland is, wat bijna op is, en wat vandaag kost — op één scherm.",
        uses: ["Open de app om 17:30 en zie dat het avondeten klaar is om te koken.", "Zie dat de melk morgen op is, voordat het zover is."],
      },
      recipes: {
        name: "Receptengalerij",
        tagline: "Je recepten, mooi bewaard.",
        body: "Een persoonlijke collectie met foto's, ingrediënten en stappen, gekoppeld aan wat er in je keuken ligt.",
        uses: ["Zie direct welke recepten je nu kunt maken.", "Bewaar de familiepasta met foto, stappen en porties."],
      },
      stock: {
        name: "Slimme voorraad",
        tagline: "Weet wat er in je keuken ligt.",
        body: "Een voorraad die bijgewerkt wordt door aankopen en bevestigde maaltijden, niet door gokwerk.",
        uses: ["Check of er nog rijst is voordat je de winkel uitloopt.", "Zie wat deze week op moet."],
      },
      groceries: {
        name: "Boodschappenlijsten",
        tagline: "Lijsten die zichzelf schrijven.",
        body: "Bouw je lijst op uit geplande maaltijden en lage voorraad. Vink af en noteer wat je betaalde.",
        uses: ["Plan drie avondmaaltijden en krijg precies wat je extra nodig hebt.", "Noteer prijzen tijdens het boodschappen doen, niet achteraf."],
      },
      nutrition: {
        name: "Voedingsmodus",
        tagline: "Optioneel. Transparant. Zelf aan te passen.",
        body: "Voeding per dag en per maaltijd als je dat wilt, uitgeschakeld als je dat niet wilt.",
        uses: ["Zie wat een portie bevat voordat je gaat koken.", "Pas een waarde aan als het etiket afwijkt."],
      },
      budget: {
        name: "Budgetmodus",
        tagline: "Wat eten echt kost.",
        body: "Werkelijke uitgaven en geschatte maaltijdkosten, duidelijk gescheiden.",
        uses: ["Zie wat de boodschappen van deze week echt kostten.", "Weet de ingrediëntkosten per portie van een zelfgemaakte maaltijd."],
      },
      planning: {
        name: "Maaltijdplanning",
        tagline: "Plannen zonder verplichtingen.",
        body: "Zet je week klaar. Plannen vullen je boodschappenlijst, maar raken je voorraad pas als je ze bevestigt.",
        uses: ["Plan maandag tot vrijdag in een paar minuten.", "Schuif woensdag naar donderdag zonder dat er iets breekt."],
      },
      demo: {
        name: "Demomodus",
        tagline: "Kijk rond voordat je begint.",
        body: "Verken uFlow met voorbeeldgegevens, zodat je ziet hoe alles samenhangt voordat je je eigen gegevens invoert.",
        uses: ["Probeer de hele flow in twee minuten.", "Laat een vriend zien hoe het werkt zonder je eigen gegevens te delen."],
      },
    },
  },

  budget: {
    eyebrow: "Budgetmodus",
    title: "Uitgaven en kosten zijn niet hetzelfde getal.",
    body: "De meeste apps gooien ze op één hoop. uFlow houdt vier bedragen uit elkaar, zodat je altijd weet waar je naar kijkt.",
    kinds: [
      { k: "Werkelijke uitgaven", d: "Wat je aan de kassa betaalde. Echt geld, uit je aankopen." },
      { k: "Geschatte maaltijdkosten", d: "Wat een maaltijd kost, op basis van de ingrediënten die hij gebruikt." },
      { k: "Ingrediëntkosten", d: "Het deel van een verpakking dat een recept gebruikt, geprijsd vanuit je aankoop." },
      { k: "Extra boodschappen", d: "Wat je nog moet kopen om te koken wat je gepland hebt." },
    ],
    example: {
      label: "Voorbeeld",
      product: "Granola, 500 g",
      paid: "Betaald",
      price: "€ 3,00",
      portions: "Porties in recept",
      portionsValue: "2",
      perPortion: "Ingrediëntkosten per portie",
      perPortionValue: "€ 1,50",
      note: "Illustratief voorbeeld. Schattingen hangen af van de prijzen en porties die je invoert.",
    },
    honest: "uFlow laat je de cijfers zien. Het belooft niet dat je geld bespaart.",
  },

  nutrition: {
    eyebrow: "Voedingsmodus",
    title: "Informatie, geen instructies.",
    body: "Voeding in uFlow is optioneel en transparant. Je ziet waar elk getal vandaan komt, en je kunt het aanpassen.",
    points: [
      { k: "Optioneel", d: "Liever geen getallen zien? Zet de voedingsmodus helemaal uit." },
      { k: "Per maaltijd en per dag", d: "Bekijk één portie of de hele dag, meer niet." },
      { k: "Herleidbaar", d: "Elke waarde toont de bron: een etiket, jouw invoer of een schatting." },
      { k: "Aanpasbaar", d: "Etiketten verschillen. Pas een waarde aan en uFlow gebruikt die van jou." },
    ],
    meal: "Overnight oats",
    portion: "1 portie",
    rows: [
      { k: "Energie", v: "412 kcal" },
      { k: "Eiwit", v: "16 g" },
      { k: "Koolhydraten", v: "58 g" },
      { k: "Vet", v: "12 g" },
    ],
    source: "Bron: productetiketten · 1 waarde door jou aangepast",
    disclaimer: "Schattingen, alleen ter informatie. uFlow is geen medische app en geeft geen medisch of dieetadvies.",
  },

  recipes: {
    eyebrow: "Receptengalerij",
    title: "Een kookboek dat je keuken kent.",
    body: "Foto's, ingrediënten en stappen in een collectie die als de jouwe voelt — en die je vertelt wat je vanavond kunt maken.",
    points: ["Fotografie voorop", "Ingrediënten gekoppeld aan voorraad", "Bereiding stap voor stap", "Optioneel voeding en kosten"],
    card: { title: "Pasta met tomaat & basilicum", time: "25 min", serves: "2 porties", inStock: "5 van 6 op voorraad", missing: "Ontbreekt: basilicum" },
  },

  beta: {
    eyebrow: "Founding beta",
    title: "Bouw mee aan uFlow.",
    body: "We nodigen een kleine groep founding testers uit om uFlow op iPhone te gebruiken via Apple TestFlight. Jij krijgt vroege toegang. Wij krijgen eerlijke feedback.",
    points: [
      { k: "Gratis tijdens de beta", d: "Geen betaling, geen kaartgegevens." },
      { k: "Vroege toegang", d: "Gebruik uFlow voordat het openbaar is." },
      { k: "Echte invloed", d: "Jouw feedback bepaalt wat er gebouwd en gerepareerd wordt." },
      { k: "Eerlijkheid gewenst", d: "Vertel ons wat onduidelijk of kapot is. Daar gaat het om." },
      { k: "Dingen veranderen", d: "Functies kunnen tijdens de beta verschuiven, veranderen of verdwijnen." },
      { k: "Eerst iPhone", d: "De beta draait op iPhone via TestFlight." },
    ],
    fine: "Betatoegang is gratis zolang de beta loopt. Het geeft geen gratis toegang na de publieke lancering.",
    cta: "Aanmelden als founding tester",
  },

  roadmap: {
    eyebrow: "Roadmap",
    title: "Wat hierna komt.",
    body: "Geen van deze functies zit al in de beta. We laten ze zien zodat je de richting kent — niet als beloftes met data.",
    items: {
      barcode: { k: "Barcode scannen", d: "Voeg producten toe door te scannen, met gegevens uit een productdatabase." },
      cloud: { k: "Accounts & synchronisatie", d: "Optioneel cloudaccount om uFlow op meerdere apparaten te gebruiken." },
      photo: { k: "Foto-herkenning", d: "Herken producten vanaf een foto om sneller in te voeren." },
      receipts: { k: "Bonnetjes scannen", d: "Zet een kassabon om in geregistreerde aankopen." },
      organisation: { k: "Slimmer organiseren", d: "Automatisch groeperen en suggesties voor je keuken." },
      assistant: { k: "Optionele assistent", d: "Stel vragen over je eetgegevens, alleen als je dat wilt." },
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "Vragen, beantwoord.",
    items: [
      { q: "Wat is uFlow?", a: "uFlow is een iPhone-app die recepten, maaltijdplanning, boodschappenlijsten, keukenvoorraad, voeding en eetbudget met elkaar verbindt. In plaats van die informatie in losse apps bij te houden, werkt alles met dezelfde gegevens." },
      { q: "Voor wie is uFlow bedoeld?", a: "Voor mensen die thuis koken en minder gedoe eromheen willen — studenten, stellen, gezinnen, iedereen die het zat is om dingen te kopen die er al zijn of zich af te vragen wat er gegeten wordt." },
      { q: "Hoe werkt TestFlight?", a: "TestFlight is de officiële app van Apple om apps te testen vóór de release. Als je wordt toegelaten, krijg je een uitnodigingslink. Installeer TestFlight uit de App Store, open de link en installeer uFlow. Betaversies verlopen na 90 dagen en worden vervangen door nieuwere versies." },
      { q: "Is de beta gratis?", a: "Ja. De beta is gratis zolang hij loopt. De prijs na de publieke lancering is nog niet bepaald, en betatoegang geeft geen gratis toegang daarna." },
      { q: "Is voeding bijhouden optioneel?", a: "Ja. De voedingsmodus kan helemaal uit. uFlow werkt volledig zonder." },
      { q: "Kan ik mijn boodschappenbudget beheren?", a: "Ja. De budgetmodus toont wat je echt hebt uitgegeven en, apart daarvan, geschatte kosten voor maaltijden en ingrediënten op basis van je aankopen." },
      { q: "Kan ik uFlow offline gebruiken?", a: "In de huidige beta slaat uFlow je gegevens op je iPhone op, dus de kernfuncties werken zonder internet. Functies die online productinformatie opzoeken hebben wel verbinding nodig." },
      { q: "Wat gebeurt er met mijn gegevens?", a: "In de huidige beta worden je eetgegevens op je apparaat opgeslagen. Er is nog geen uFlow-account. Lees het privacybeleid voor alle details, ook over wat deze website verzamelt als je je aanmeldt." },
      { q: "Wanneer komt uFlow publiek uit?", a: "Er is nog geen publieke datum. We lanceren liever als het goed is dan op een deadline. Founding testers horen het als eerste." },
      { q: "Komt er een Android-versie?", a: "uFlow begint op iPhone. Android staat niet gepland voor de beta, en we hebben er nog geen datum voor." },
    ],
  },

  finalCta: {
    title: "Doe mee aan de toekomst van eten organiseren.",
    body: "Een kleine groep founding testers. Gratis tijdens de beta. Jouw feedback bepaalt wat uFlow wordt.",
  },

  footer: {
    tagline: "Eén app. Alles rond eten.",
    product: "Product",
    company: "Over",
    legal: "Juridisch",
    betaInfo: "Beta-informatie",
    contact: "Contact",
    rights: "Alle rechten voorbehouden.",
    disclaimer: "uFlow is in beta. Voedings- en kostencijfers zijn schattingen, alleen ter informatie, en geen medisch of financieel advies.",
    apple: "iPhone en TestFlight zijn handelsmerken van Apple Inc.",
  },

  featuresPage: {
    eyebrow: "Functies",
    title: "Alles rond eten, in detail.",
    body: "Elke functie hieronder zit in de huidige TestFlight-beta, tenzij anders aangegeven. Functies kunnen nog veranderen.",
    useCases: "In het dagelijks gebruik",
    connects: "Verbonden met",
    links: {
      today: ["planning", "stock", "budget"],
      recipes: ["stock", "nutrition", "budget"],
      stock: ["groceries", "recipes", "planning"],
      groceries: ["planning", "stock", "budget"],
      nutrition: ["recipes", "planning"],
      budget: ["groceries", "recipes"],
      planning: ["recipes", "groceries", "today"],
      demo: ["today", "recipes", "stock"],
    },
  },

  betaPage: {
    eyebrow: "Founding beta",
    title: "Word founding tester.",
    body: "Meld je hieronder aan. We nodigen testers in kleine groepen uit, zodat we elke feedback echt kunnen lezen en beantwoorden.",
    stepsTitle: "Hoe het werkt",
    steps: [
      { k: "Aanmelden", d: "Vul het formulier in. Duurt minder dan een minuut." },
      { k: "Uitnodiging", d: "Als er een plek vrijkomt, mailen we je een TestFlight-link." },
      { k: "Installeren", d: "Installeer Apple's TestFlight-app, daarna uFlow via de link." },
      { k: "Feedback geven", d: "Gebruik uFlow echt. Vertel ons wat werkt en wat niet." },
    ],
    testflightReady: "TestFlight is open",
    testflightReadyBody: "Al toegelaten? Installeer uFlow direct via TestFlight.",
    testflightOpen: "Open TestFlight-uitnodiging",
    focusTitle: "Wat we graag getest zien",
    focus: ["Navigatie — voelt het logisch?", "Opslaan — blijven je gegevens staan?", "Voorraad en recepten — toevoegen, aanpassen, opmaken", "Voeding — kloppen de getallen?", "Kosten — komen schattingen overeen met wat je betaalde?"],
  },

  form: {
    title: "Meld je aan voor de founding beta",
    intro: "Duurt ongeveer een minuut. Velden met * zijn verplicht.",
    required: "verplicht",
    optional: "optioneel",
    firstName: "Voornaam",
    email: "E-mailadres",
    emailHint: "Hier sturen we je TestFlight-uitnodiging naartoe.",
    platform: "Welke telefoon gebruik je?",
    platformOptions: { iphone: "iPhone", android: "Android", other: "Anders" },
    androidNote: "De beta draait voorlopig op iPhone. Meld je toch aan, dan laten we het weten als er een Android-versie komt — toegang is nog niet beloofd.",
    otherNote: "De beta draait voorlopig op iPhone. Meld je aan, dan houden we je op de hoogte.",
    currentApp: "Welke eet- of voedingsapp gebruik je nu?",
    currentAppPlaceholder: "Bijvoorbeeld: Notities, een recepten-app, een calorieteller, niets",
    features: "Welke uFlow-functies interesseren je het meest?",
    featureOptions: {
      planning: "Maaltijdplanning",
      nutrition: "Voeding bijhouden",
      recipes: "Recepten",
      stock: "Slimme voorraad & houdbaarheid",
      groceries: "Boodschappen doen",
      budget: "Budgetbeheer",
      health: "Apple Gezondheid",
      ai: "AI-hulp",
      other: "Anders",
    },
    goal: "Waarmee wil je dat uFlow je helpt?",
    goalPlaceholder: "Bijvoorbeeld: geen dingen meer kopen die ik al heb",
    privacyNote: "Deel hier geen medische gegevens, diagnoses of gewicht.",
    consentA: "Ik heb het",
    consentLink: "privacybeleid",
    consentB: "gelezen en ga akkoord met e-mails over de uFlow-bèta. Alleen beta-updates — geen marketing. Ik kan me altijd afmelden.",
    submit: "Meld je aan voor de bèta",
    submitting: "Versturen…",
    successTitle: "Je staat op de lijst!",
    successBody: "Bedankt voor je aanmelding voor de uFlow-bèta. Je ontvangt bericht zodra jouw testuitnodiging klaarstaat.",
    successNote: "Je aanmelding geeft nog geen directe toegang tot TestFlight. We nodigen testers in kleine groepen uit, dus het kan even duren voordat je van ons hoort.",
    successAndroid: "Je hebt je aangemeld met Android. De beta is voorlopig alleen voor iPhone, dus we hebben je interesse genoteerd voor een mogelijke Android-versie later.",
    duplicateTitle: "Je staat al op de lijst.",
    duplicateBody: "Dit e-mailadres is al aangemeld voor de beta. Je hoeft niets te doen — we nemen contact op zodra je uitnodiging klaarstaat.",
    errors: {
      firstName: "Vul je voornaam in.",
      email: "Vul een geldig e-mailadres in, zoals naam@voorbeeld.nl.",
      platform: "Kies welke telefoon je gebruikt.",
      consent: "Bevestig dat je het privacybeleid hebt gelezen en akkoord gaat met beta-e-mails.",
      generic: "Er ging iets mis en je aanmelding is niet opgeslagen. Probeer het zo opnieuw.",
      rate: "Te veel pogingen. Wacht een paar minuten en probeer het opnieuw.",
      offline: "Je lijkt offline te zijn. Je aanmelding is niet verstuurd.",
    },
    closedTitle: "Online aanmelden kan binnenkort.",
    closedBody: "We zijn de aanmelding aan het inrichten. Op deze pagina wordt nog niets verzameld.",
    closedEmail: "Meld je aan per e-mail",
    closedNoEmail: "Kom snel terug — aanmelden opent binnenkort.",
  },

  about: {
    eyebrow: "Over",
    title: "Gebouwd omdat eten organiseren geen tweede baan zou moeten zijn.",
    paragraphs: [
      "uFlow begon met een simpele frustratie: de informatie die je nodig hebt om goed te eten en verstandig uit te geven bestaat al — ze zit alleen verspreid over apps, notities en je geheugen.",
      "Recepten weten niet wat er in je keuken ligt. Boodschappenlijsten weten niet wat je kookt. Voedingsapps laten je elke maaltijd opnieuw typen. Niets is verbonden, dus jij doet het verbinden met de hand.",
      "uFlow behandelt eten als één systeem. Voer iets één keer in, en elk onderdeel van de app kan het gebruiken.",
    ],
    founderTitle: "Wie het bouwt",
    founder: "uFlow wordt ontworpen en gebouwd door Mike Ramirez, een onafhankelijke designer en developer uit Groningen.",
    principlesTitle: "Hoe we bouwen",
    principles: [
      { k: "Standaard eerlijk", d: "Duidelijke labels voor wat af is, wat in beta is en wat gepland staat." },
      { k: "Jouw gegevens, jouw apparaat", d: "Lokaal eerst. Alles wat je telefoon verlaat, leggen we uit voordat het gebeurt." },
      { k: "Geen dieetcultuur", d: "Voeding is informatie die je kunt uitzetten — nooit een doel of een oordeel." },
      { k: "Klein en zorgvuldig", d: "Een kleine beta, goed gelezen, snel verbeterd." },
    ],
  },

  support: {
    eyebrow: "Support",
    title: "Waarmee kunnen we helpen?",
    body: "uFlow is in beta, dus er kan iets misgaan. Als dat gebeurt, willen we het weten.",
    contactTitle: "Contact",
    contactBody: "Mail ons voor hulp, bugmeldingen of vragen over je gegevens. We proberen binnen een paar werkdagen te reageren.",
    contactMissing: "Een support-e-mailadres wordt hier vóór de release gepubliceerd.",
    testflightTitle: "De beta installeren",
    testflight: [
      "Installeer TestFlight uit de App Store op je iPhone.",
      "Open de uitnodigingslink die we je stuurden, op dezelfde iPhone.",
      "Tik op Accepteer en daarna op Installeer. uFlow verschijnt op je beginscherm.",
      "Updates komen via TestFlight. Zet daar automatische updates aan.",
    ],
    feedbackTitle: "Bruikbare feedback geven",
    feedbackBody: "De snelste manier: maak een screenshot in uFlow. TestFlight biedt aan om die als feedback te sturen, met je apparaatgegevens erbij.",
    feedback: [
      "Wat je probeerde te doen",
      "Wat je verwachtte",
      "Wat er in plaats daarvan gebeurde",
      "Of het elke keer gebeurt",
    ],
    dataTitle: "Je gegevens",
    dataBody: "Vragen over je gegevens, of wil je je aanmelding van de betalijst laten verwijderen? Mail ons en we regelen het. Zie het privacybeleid voor details.",
  },

  legal: {
    draftBanner: "Gemarkeerde punten moeten nog bevestigd worden voordat deze pagina wordt gepubliceerd.",
    reviewLabel: "Te bevestigen",
    updated: "Laatst bijgewerkt",
    contents: "Inhoud",
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacybeleid",
    intro: "Dit beleid legt uit welke persoonsgegevens de uFlow iPhone-app en deze website verwerken, waarom, en welke rechten je hebt. We hebben het leesbaar geschreven. Waar de app en de website verschillen, zeggen we dat.",
    sections: [
      {
        id: "who",
        title: "Wie is verantwoordelijk",
        body: ["De verwerkingsverantwoordelijke voor de persoonsgegevens in dit beleid is de exploitant van uFlow. Contactgegevens staan aan het einde van dit beleid."],
        review: "Bevestig de naam van de rechtspersoon, het KvK-nummer (indien van toepassing) en het adres van de verwerkingsverantwoordelijke.",
      },
      {
        id: "app-storage",
        title: "De app: gegevens op je apparaat",
        body: [
          "In de huidige beta wordt de informatie die je in uFlow invoert — producten, recepten, foto's die je toevoegt, keukenvoorraad, boodschappenlijsten, aankopen en prijzen, maaltijdplanningen, bevestigde maaltijden en voedingswaarden — lokaal op je iPhone opgeslagen.",
          "Er is geen uFlow-account in de beta. Wij ontvangen deze gegevens niet, tenzij je ze zelf naar ons stuurt, bijvoorbeeld in een support-e-mail of TestFlight-feedback.",
          "Als je de app verwijdert, worden deze lokale gegevens ook verwijderd, tenzij ze zijn opgenomen in een iCloud- of apparaatback-up die je via Apple beheert.",
        ],
        review: "Controleer in de app-code dat alle eet-, aankoop- en voedingsgegevens alleen lokaal worden opgeslagen (bijv. AsyncStorage/SQLite/MMKV) en dat er niets naar een server wordt gesynchroniseerd.",
      },
      {
        id: "app-photos",
        title: "De app: camera en foto's",
        body: [
          "uFlow kan toegang vragen tot je camera of fotobibliotheek, zodat je foto's aan recepten of producten kunt toevoegen. Toegang wordt alleen gevraagd als je die functie gebruikt, en je kunt hem altijd intrekken in de iOS-instellingen.",
          "Foto's die je toevoegt, worden op je apparaat opgeslagen als onderdeel van je uFlow-gegevens.",
        ],
        review: "Bevestig welke toestemmingen de app vraagt (NSCameraUsageDescription, NSPhotoLibraryUsageDescription) en dat foto's nergens worden geüpload.",
      },
      {
        id: "app-external",
        title: "De app: externe diensten",
        body: [
          "Sommige functies kunnen productinformatie opzoeken in een externe productdatabase. Als dat gebeurt, wordt de zoekterm of barcode naar die dienst gestuurd. Je persoonlijke eetgegevens niet.",
        ],
        list: ["Productdatabase: [naam van dienst, indien gebruikt]", "AI-diensten: geen in de huidige beta", "Analytics: geen in de huidige beta", "Crashrapportage: alleen Apple TestFlight-crashrapporten"],
        review: "Bevestig welke externe API's de beta aanroept (bijv. Open Food Facts), of er AI-, analytics- of crash-SDK's in zitten (Sentry, Firebase, Expo Insights), en werk deze lijst bij.",
      },
      {
        id: "testflight",
        title: "TestFlight en Apple",
        body: [
          "De beta wordt verspreid via Apple TestFlight. Om je uit te nodigen, delen we je e-mailadres met Apple. Apple geeft ons daarna beperkte informatie, zoals je naam, de geïnstalleerde versie, apparaatmodel, iOS-versie, crashrapporten en feedback of screenshots die je zelf instuurt.",
          "Apple verwerkt deze gegevens onder zijn eigen privacybeleid.",
        ],
      },
      {
        id: "website",
        title: "Aanmelden voor de beta via deze website",
        body: [
          "Je kunt je aanmelden voor de beta op deze website, of via de link in de uFlow-app, die hetzelfde formulier opent. Aanmelden maakt geen uFlow-account aan. Je komt alleen op de lijst van mensen die willen testen.",
          "Wat we verzamelen: je voornaam, e-mailadres en welke telefoon je gebruikt. Alleen als je ze invult: welke uFlow-functies je interesseren, welke eet-app je nu gebruikt, en waarmee je wilt dat uFlow je helpt. We slaan ook de taal van de pagina op, of je via de website of de app kwam, de datum van aanmelding, het moment waarop je toestemming gaf, en je teststatus (aangemeld, uitgenodigd, aan het testen, feedback ontvangen).",
          "We vragen niet naar gezondheidsgegevens, diagnoses of gewicht. Zet die alsjeblieft ook niet in de vrije tekstvelden.",
          "Waarom: om testers te kiezen en uit te nodigen via Apple TestFlight, om je e-mails over de beta te sturen, en om te begrijpen wat testers van uFlow willen. We gebruiken het niet voor marketing, we verkopen het niet en we delen het niet met AI-aanbieders.",
          "Waar het staat: in Netlify Blobs, de opslagdienst van Netlify, dat ook deze website host. Elke aanmelding wordt opgeslagen onder een versleutelde (gehashte) versie van je e-mailadres, zodat hetzelfde adres niet twee keer kan worden aangemeld.",
          "Wie het kan zien: alleen de oprichter van uFlow, via het Netlify-account en een met wachtwoord beveiligde beheerpagina. Het wordt nooit op een openbare pagina getoond.",
          "Deze website gebruikt geen advertentiepixels, trackingcookies of analytics.",
        ],
        review: "Bevestig de opslagregio van Netlify Blobs (EU of VS), teken de verwerkersovereenkomst van Netlify, en vermeld de waarborg voor doorgifte buiten de EU (bijv. EU-VS Data Privacy Framework of modelcontractbepalingen).",
      },
      {
        id: "legal-basis",
        title: "Grondslag (AVG)",
        body: ["Voor Europese gebruikers verwerken we aanmeldingen via de website op basis van je toestemming (art. 6 lid 1 sub a AVG). Je kunt je toestemming altijd intrekken. Verspreiding via TestFlight is nodig om de beta te leveren waar je om vroeg (art. 6 lid 1 sub b)."],
        review: "Laat de grondslagen controleren. Claim geen AVG-naleving totdat dit is geverifieerd.",
      },
      {
        id: "processors",
        title: "Externe verwerkers",
        body: ["We gebruiken een klein aantal dienstverleners om de beta te draaien:"],
        list: [
          "Netlify, Inc. — hosting van de website en opslag van beta-aanmeldingen",
          "Apple — TestFlight-distributie, crashrapporten en feedback",
          "[E-maildienst waarmee we beta-e-mails versturen]",
        ],
        review: "Voeg de e-maildienst toe waarmee je testers mailt (bijv. Gmail/Google Workspace) en controleer per dienst de verwerkersvoorwaarden en opslaglocatie.",
      },
      {
        id: "retention",
        title: "Hoe lang we gegevens bewaren",
        body: [
          "Beta-aanmeldingen bewaren we zolang de beta loopt, zodat we mensen in groepen kunnen uitnodigen. Binnen 3 maanden na het einde van de beta verwijderen we alle aanmeldingen. Vraag je ons om de jouwe eerder te verwijderen, dan doen we dat binnen 30 dagen.",
          "Gegevens in de app blijven op je apparaat totdat je ze verwijdert of de app verwijdert.",
        ],
        review: "Bevestig de termijnen van 3 maanden en 30 dagen.",
      },
      {
        id: "rights",
        title: "Je rechten",
        body: [
          "Je kunt ons vragen welke aanmeldgegevens we van je hebben, ze laten corrigeren of exporteren, of ze laten verwijderen. Je kunt je toestemming voor beta-e-mails ook altijd intrekken, door op een beta-e-mail te antwoorden of contact op te nemen via de gegevens hieronder. Intrekken stopt de e-mails; het verandert niets aan wat daarvoor is gebeurd.",
          "Omdat app-gegevens op je apparaat staan, kun je ze direct in de app bekijken, aanpassen en verwijderen.",
          "Je hebt ook het recht een klacht in te dienen bij de Autoriteit Persoonsgegevens.",
        ],
        review: "Bevestig of gegevensexport in de beta bestaat. Zo niet, beschrijf dat het gepland is of haal de claim weg.",
      },
      {
        id: "children",
        title: "Kinderen",
        body: ["De beta is niet bedoeld voor kinderen onder de 16. We accepteren niet bewust aanmeldingen van kinderen onder de 16."],
        review: "Bevestig de minimumleeftijd.",
      },
      {
        id: "changes",
        title: "Wijzigingen",
        body: ["Naarmate uFlow zich ontwikkelt, verandert dit beleid — bijvoorbeeld wanneer er cloudaccounts komen. We werken de datum hierboven bij en informeren betatesters per e-mail bij belangrijke wijzigingen."],
      },
      {
        id: "contact",
        title: "Contact",
        body: ["Voor vragen over privacy of om je rechten uit te oefenen, neem contact op via de gegevens hieronder."],
      },
    ] as LegalSection[],
  },

  terms: {
    eyebrow: "Voorwaarden",
    title: "Gebruiksvoorwaarden",
    intro: "Deze voorwaarden gelden voor de uFlow-beta-app en deze website. Door ze te gebruiken, ga je ermee akkoord. Ze zijn bewust kort.",
    sections: [
      {
        id: "beta",
        title: "Beschikbaarheid van de beta",
        body: [
          "uFlow is in beta. Toegang gaat op uitnodiging, is gratis zolang de beta loopt, en kan op elk moment worden gepauzeerd of beëindigd.",
          "Betatoegang geeft geen gratis toegang na de publieke lancering. Eventuele toekomstige prijzen worden aangekondigd voordat ze voor jou gelden.",
        ],
      },
      {
        id: "changes",
        title: "Bugs en wijzigingen",
        body: [
          "Betasoftware kan bugs bevatten, gegevens kwijtraken of zich onverwacht gedragen. Functies kunnen veranderen of verdwijnen. Gebruik uFlow niet als je enige bron voor iets belangrijks.",
        ],
      },
      {
        id: "estimates",
        title: "Voedings- en kostenschattingen",
        body: [
          "Voedingswaarden en kostenschattingen in uFlow zijn alleen ter informatie. Ze hangen af van gegevens die jij of derden aanleveren en kunnen onjuist zijn.",
          "uFlow is geen medisch hulpmiddel en geeft geen medisch, dieet- of financieel advies. Heb je allergieën, een medische aandoening of specifieke voedingsbehoeften, controleer dan altijd de etiketten en raadpleeg een professional.",
        ],
      },
      {
        id: "responsibilities",
        title: "Jouw verantwoordelijkheden",
        body: ["Gebruik uFlow binnen de wet. Probeer de app of deze website niet te reverse-engineeren, te verstoren of te misbruiken. Houd je TestFlight-uitnodiging voor jezelf — die is persoonlijk."],
      },
      {
        id: "ip",
        title: "Intellectueel eigendom",
        body: [
          "uFlow, het ontwerp, de code en het merk zijn van de exploitant. Content die jij toevoegt — je recepten, foto's en notities — blijft van jou.",
          "Betaversies en niet-uitgebrachte functies zijn vertrouwelijk. Publiceer geen screenshots of opnames zonder het eerst te vragen.",
        ],
        review: "Beslis of betatesters screenshots openbaar mogen delen. Haal de vertrouwelijkheidsregel weg als delen welkom is.",
      },
      {
        id: "feedback",
        title: "Feedback",
        body: ["Als je feedback of ideeën stuurt, mogen we die gebruiken om uFlow te verbeteren zonder je daar iets voor verschuldigd te zijn. We zijn je er wel dankbaar voor."],
      },
      {
        id: "liability",
        title: "Aansprakelijkheid",
        body: ["uFlow wordt tijdens de beta geleverd “zoals het is”. Voor zover de wet het toestaat, zijn we niet aansprakelijk voor indirecte schade of gegevensverlies door gebruik van de beta. Niets in deze voorwaarden beperkt rechten die je hebt onder dwingend consumentenrecht."],
        review: "Laat de aansprakelijkheidstekst toetsen aan Nederlands recht.",
      },
      {
        id: "law",
        title: "Toepasselijk recht",
        body: ["Op deze voorwaarden is Nederlands recht van toepassing."],
        review: "Bevestig het toepasselijk recht en de bevoegde rechter.",
      },
      {
        id: "contact",
        title: "Contact en support",
        body: ["Vragen over deze voorwaarden? Neem contact op via de supportpagina."],
      },
    ] as LegalSection[],
  },

  notFound: {
    title: "Pagina niet gevonden.",
    body: "Deze pagina bestaat niet, of is verplaatst.",
    home: "Terug naar home",
  },

  pricing: {
    eyebrow: "Prijzen",
    title: "Eenvoudige prijzen. Later.",
    body: "De prijs wordt nog bepaald. Founding testers horen het als eerste.",
  },
};

export default nl;
