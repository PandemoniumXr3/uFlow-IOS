/**
 * English copy. Dutch (nl.ts) must match this shape exactly — TypeScript enforces it.
 * Legal sections carry optional `review` notes: shown highlighted while
 * NEXT_PUBLIC_LEGAL_DRAFT is not "false", hidden afterwards.
 */

export type LegalSection = {
  id: string;
  title: string;
  body: string[];
  list?: string[];
  review?: string;
};

const en = {
  meta: {
    localeName: "English",
    htmlLang: "en",
    ogLocale: "en_GB",
    title: "uFlow — Everything food. Finally connected.",
    description:
      "uFlow connects recipes, meal planning, groceries, kitchen stock, nutrition and food budget in one iPhone app. Now inviting founding beta testers.",
    pages: {
      features: { title: "Features", description: "Today, Recipes, Smart Stock, Groceries, Nutrition, Budget and Meal Planning — and how they work together." },
      beta: { title: "Join the founding beta", description: "Help shape uFlow. Free TestFlight access for a small group of founding testers on iPhone." },
      about: { title: "About", description: "Why uFlow exists, and who is building it." },
      privacy: { title: "Privacy Policy", description: "How uFlow and this website handle your data." },
      terms: { title: "Terms of Use", description: "Terms for using the uFlow beta and this website." },
      support: { title: "Support", description: "Get help with uFlow, TestFlight and beta feedback." },
    },
  },

  common: {
    skip: "Skip to content",
    joinBeta: "Join the Beta",
    explore: "Explore uFlow",
    learnMore: "Learn more",
    allFeatures: "See all features",
    menu: "Menu",
    close: "Close",
    language: "Language",
    status: { beta: "In beta", development: "In development", planned: "Planned" },
    concept: "Concept preview",
    conceptNote: "Illustrative design. Final screens may differ.",
    iphoneFirst: "iPhone first · TestFlight",
    draft: "Draft",
  },

  nav: {
    features: "Features",
    how: "How it works",
    about: "About",
    faq: "FAQ",
  },

  hero: {
    eyebrow: "Founding beta · iPhone",
    titleA: "Everything food.",
    titleB: "Finally connected.",
    body: "Your recipes, groceries, kitchen, nutrition and budget. One system, built around how you actually eat.",
    meta: ["Free during beta", "No account needed to look around", "Made in the Netherlands"],
  },

  problem: {
    eyebrow: "The problem",
    title: "Food lives in five apps that never talk to each other.",
    body: "Recipes in one place. A shopping list in another. Nutrition in a third, spending in a spreadsheet, and what's in the fridge only in your head. You end up copying the same information by hand, and still buy things you already had.",
    apps: [
      { name: "Recipe app", note: "doesn't know what you have" },
      { name: "Notes list", note: "doesn't know what you cook" },
      { name: "Calorie tracker", note: "re-type every meal" },
      { name: "Spreadsheet", note: "receipts by hand" },
      { name: "Your memory", note: "“do we still have rice?”" },
    ],
    stat: "Same ingredient. Typed five times.",
  },

  solution: {
    eyebrow: "The idea",
    title: "One food system instead of five apps.",
    body: "In uFlow, a product is entered once. It becomes stock when you buy it, an ingredient when a recipe needs it, a cost when you plan a meal, and nutrition when you eat it. Every part reads from the same data.",
    points: [
      { title: "Enter once", body: "A product carries its price, package size and nutrition everywhere it appears." },
      { title: "See what you have", body: "Recipes show which ingredients are in stock and what you still need." },
      { title: "Know what food costs", body: "Meals get an estimated cost per portion from what you actually paid." },
    ],
  },

  flow: {
    eyebrow: "How it works",
    title: "From shop to plate, one connected loop.",
    body: "Planning a meal and eating it are separate steps. A plan never changes your stock or your numbers — only a confirmed meal does. So your kitchen always reflects reality, not intentions.",
    steps: [
      { k: "Groceries", d: "Make a list from your plans and what's running low." },
      { k: "Purchases", d: "Tick off what you bought, at the price you paid." },
      { k: "Stock", d: "Purchases land in your kitchen inventory." },
      { k: "Recipes", d: "Recipes check your stock for what's available." },
      { k: "Meal planning", d: "Plan meals for the week. Nothing is used yet." },
      { k: "Confirmed", d: "Confirm what you ate. Stock, cost and nutrition update." },
    ],
    planned: "Planned",
    confirmed: "Confirmed",
    plannedNote: "Intention. Changes nothing.",
    confirmedNote: "Reality. Updates stock, cost and nutrition.",
  },

  features: {
    eyebrow: "Features",
    title: "Eight parts. One system.",
    body: "Each part is useful on its own. Together, they remove the manual work between them.",
    items: {
      today: {
        name: "Today",
        tagline: "Your food day at a glance.",
        body: "What's planned, what's running low, and what today costs — on one screen.",
        uses: ["Open the app at 17:30 and see tonight's dinner is ready to cook.", "Notice the milk runs out tomorrow before it does."],
      },
      recipes: {
        name: "Recipe Gallery",
        tagline: "Your recipes, beautifully kept.",
        body: "A personal collection with photos, ingredients and steps, linked to what's in your kitchen.",
        uses: ["See at a glance which recipes you can cook right now.", "Save the family pasta with photo, steps and portions."],
      },
      stock: {
        name: "Smart Stock",
        tagline: "Know what's in your kitchen.",
        body: "An inventory that updates from purchases and confirmed meals, not from guesswork.",
        uses: ["Check if there's rice before you leave the shop.", "Spot what needs to be used up this week."],
      },
      groceries: {
        name: "Grocery Lists",
        tagline: "Lists that write themselves.",
        body: "Build your list from planned meals and low stock. Tick items off and log what you paid.",
        uses: ["Plan three dinners and get exactly the extras you need.", "Record prices while shopping, not afterwards."],
      },
      nutrition: {
        name: "Nutrition Mode",
        tagline: "Optional. Transparent. Yours to correct.",
        body: "Daily and per-meal nutrition when you want it, switched off when you don't.",
        uses: ["See what a recipe portion contains before you cook it.", "Fix a value when a product label differs."],
      },
      budget: {
        name: "Budget Mode",
        tagline: "What food really costs.",
        body: "Actual spending and estimated meal costs, kept clearly apart.",
        uses: ["See what this week's groceries actually cost.", "Know a homemade meal's ingredient cost per portion."],
      },
      planning: {
        name: "Meal Planning",
        tagline: "Plan without commitment.",
        body: "Lay out the week. Plans feed your grocery list but never touch your stock until confirmed.",
        uses: ["Plan Monday to Friday in a few minutes.", "Move Wednesday's meal to Thursday without breaking anything."],
      },
      demo: {
        name: "Demo Mode",
        tagline: "Look around before you commit.",
        body: "Explore uFlow with sample data, so you can see how everything connects before entering your own.",
        uses: ["Try the full flow in two minutes.", "Show a friend how it works without sharing your data."],
      },
    },
  },

  budget: {
    eyebrow: "Budget Mode",
    title: "Spending and cost are not the same number.",
    body: "Most apps blur them together. uFlow keeps four figures apart, so you always know what you're looking at.",
    kinds: [
      { k: "Actual spending", d: "What you paid at the till. Real money, from your purchases." },
      { k: "Estimated meal cost", d: "What a meal costs, based on the ingredients it uses." },
      { k: "Ingredient cost", d: "The share of a package a recipe uses, priced from your purchase." },
      { k: "Extra shopping", d: "What you still need to buy to cook what you planned." },
    ],
    example: {
      label: "Example",
      product: "Granola, 500 g",
      paid: "Paid",
      price: "€3.00",
      portions: "Portions in recipe",
      portionsValue: "2",
      perPortion: "Ingredient cost per portion",
      perPortionValue: "€1.50",
      note: "Illustrative example. Estimates depend on the prices and portions you enter.",
    },
    honest: "uFlow shows you the numbers. It doesn't promise you'll save money.",
  },

  nutrition: {
    eyebrow: "Nutrition Mode",
    title: "Information, not instructions.",
    body: "Nutrition in uFlow is optional and transparent. You see where every number comes from, and you can correct it.",
    points: [
      { k: "Optional", d: "Rather not see numbers? Switch Nutrition Mode off completely." },
      { k: "Per meal and per day", d: "See a single portion or the whole day, nothing more." },
      { k: "Traceable", d: "Each value shows its source: a product label, your entry, or an estimate." },
      { k: "Correctable", d: "Labels differ. Edit any value and uFlow uses yours." },
    ],
    meal: "Overnight oats",
    portion: "1 portion",
    rows: [
      { k: "Energy", v: "412 kcal" },
      { k: "Protein", v: "16 g" },
      { k: "Carbohydrates", v: "58 g" },
      { k: "Fat", v: "12 g" },
    ],
    source: "Source: product labels · 1 value edited by you",
    disclaimer: "Estimates for information only. uFlow is not a medical app and doesn't give medical or dietary advice.",
  },

  recipes: {
    eyebrow: "Recipe Gallery",
    title: "A cookbook that knows your kitchen.",
    body: "Photos, ingredients and steps in a collection that feels like yours — and that can tell you what you're able to cook tonight.",
    points: ["Photography first", "Ingredients linked to stock", "Step-by-step preparation", "Optional nutrition and cost"],
    card: { title: "Tomato & basil pasta", time: "25 min", serves: "2 servings", inStock: "5 of 6 in stock", missing: "Missing: basil" },
  },

  beta: {
    eyebrow: "Founding beta",
    title: "Help build uFlow.",
    body: "We're inviting a small group of founding testers to use uFlow on iPhone through Apple TestFlight. You get early access. We get honest feedback.",
    points: [
      { k: "Free during the beta", d: "No payment, no card details." },
      { k: "Early access", d: "Use uFlow before it's public." },
      { k: "Real influence", d: "Your feedback decides what gets built and fixed." },
      { k: "Honesty welcome", d: "Tell us what's confusing or broken. That's the point." },
      { k: "Things will change", d: "Features may move, change or disappear during the beta." },
      { k: "iPhone first", d: "The beta runs on iPhone through TestFlight." },
    ],
    fine: "Beta access is free for the duration of the beta. It does not include free access after public launch.",
    cta: "Apply as founding tester",
  },

  roadmap: {
    eyebrow: "Roadmap",
    title: "What's coming next.",
    body: "None of these are in the beta yet. We show them so you know the direction — not as promises with dates.",
    items: {
      barcode: { k: "Barcode scanning", d: "Add products by scanning, with details from a product database." },
      cloud: { k: "Accounts & sync", d: "Optional cloud account to use uFlow across devices." },
      photo: { k: "Food photo recognition", d: "Recognise products from a photo to speed up entry." },
      receipts: { k: "Receipt scanning", d: "Turn a receipt into logged purchases." },
      organisation: { k: "Smarter organisation", d: "Automatic grouping and suggestions for your kitchen." },
      assistant: { k: "Optional assistant", d: "Ask questions about your food data, only if you want it." },
    },
  },

  faq: {
    eyebrow: "FAQ",
    title: "Questions, answered.",
    items: [
      { q: "What is uFlow?", a: "uFlow is an iPhone app that connects recipes, meal planning, grocery lists, kitchen stock, nutrition and food budget. Instead of keeping that information in separate apps, everything works from the same data." },
      { q: "Who is uFlow designed for?", a: "People who cook at home and want less admin around it — students, couples, families, anyone who's tired of buying things they already have or wondering what's for dinner." },
      { q: "How does TestFlight work?", a: "TestFlight is Apple's official app for testing apps before release. Once you're accepted, you receive an invite link. Install TestFlight from the App Store, open the link, and install uFlow. Beta builds expire after 90 days and are replaced by newer versions." },
      { q: "Is the beta free?", a: "Yes. The beta is free for as long as it runs. Pricing after public launch hasn't been decided, and beta access doesn't include free access later." },
      { q: "Is nutrition tracking optional?", a: "Yes. Nutrition Mode can be switched off completely. uFlow works fully without it." },
      { q: "Can I manage my grocery budget?", a: "Yes. Budget Mode shows what you actually spent and, separately, estimated costs for meals and ingredients based on your purchases." },
      { q: "Can I use uFlow offline?", a: "In the current beta, uFlow stores your data on your iPhone, so the core features work without an internet connection. Features that look up product information online need a connection." },
      { q: "What happens to my data?", a: "In the current beta your food data is stored on your device. There is no uFlow account yet. Read the Privacy Policy for the full details, including what this website collects when you apply." },
      { q: "When will uFlow launch publicly?", a: "There's no public date yet. We'd rather launch when it's right than on a deadline. Founding testers hear first." },
      { q: "Will Android be supported?", a: "uFlow starts on iPhone. Android isn't planned for the beta, and we don't have a date for it." },
    ],
  },

  finalCta: {
    title: "Join the future of food management.",
    body: "A small group of founding testers. Free during the beta. Your feedback shapes what uFlow becomes.",
  },

  footer: {
    tagline: "One app. Everything food.",
    product: "Product",
    company: "Company",
    legal: "Legal",
    betaInfo: "Beta information",
    contact: "Contact",
    rights: "All rights reserved.",
    disclaimer: "uFlow is in beta. Nutrition and cost figures are estimates for information only and are not medical or financial advice.",
    apple: "iPhone and TestFlight are trademarks of Apple Inc.",
  },

  featuresPage: {
    eyebrow: "Features",
    title: "Everything food, in detail.",
    body: "Every feature below is part of the current TestFlight beta unless marked otherwise. Features may still change.",
    useCases: "In everyday use",
    connects: "Connects to",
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
    title: "Become a founding tester.",
    body: "Apply below. We invite testers in small groups so we can actually read and respond to every piece of feedback.",
    stepsTitle: "How it works",
    steps: [
      { k: "Apply", d: "Fill in the form. It takes under a minute." },
      { k: "Get invited", d: "When a spot opens, we email you a TestFlight link." },
      { k: "Install", d: "Install Apple's TestFlight app, then uFlow from the link." },
      { k: "Give feedback", d: "Use uFlow for real. Tell us what works and what doesn't." },
    ],
    testflightReady: "TestFlight is open",
    testflightReadyBody: "Already accepted? Install uFlow directly through TestFlight.",
    testflightOpen: "Open TestFlight invite",
    focusTitle: "What we'd like you to test",
    focus: ["Navigation — does it feel obvious?", "Saving — does your data stay where you left it?", "Stock and recipes — adding, editing, using up", "Nutrition — do the numbers look right?", "Cost — do estimates match what you paid?"],
  },

  form: {
    title: "Join the founding beta",
    intro: "Takes about a minute. Fields marked * are required.",
    required: "required",
    optional: "optional",
    firstName: "First name",
    email: "Email address",
    emailHint: "We'll send your TestFlight invitation here.",
    platform: "Which phone do you use?",
    platformOptions: { iphone: "iPhone", android: "Android", other: "Other" },
    androidNote: "The beta runs on iPhone for now. Register anyway and we'll let you know if an Android version comes — no access is promised yet.",
    otherNote: "The beta runs on iPhone for now. Register and we'll keep you posted.",
    currentApp: "Which food or nutrition app do you use now?",
    currentAppPlaceholder: "For example: Notes, a recipe app, a calorie tracker, nothing",
    features: "Which uFlow features interest you most?",
    featureOptions: {
      planning: "Meal planning",
      nutrition: "Nutrition tracking",
      recipes: "Recipes",
      stock: "Smart Stock & expiry dates",
      groceries: "Grocery shopping",
      budget: "Budget management",
      health: "Apple Health",
      ai: "AI assistance",
      other: "Other",
    },
    goal: "What would you like uFlow to help you with?",
    goalPlaceholder: "For example: stop buying things I already have",
    privacyNote: "Please don't share medical details, diagnoses or weight here.",
    consentA: "I've read the",
    consentLink: "Privacy Policy",
    consentB: "and agree to receive emails about the uFlow beta. Only beta updates — no marketing. I can unsubscribe at any time.",
    submit: "Join the beta",
    submitting: "Sending…",
    successTitle: "You're on the list!",
    successBody: "Thank you for joining the uFlow beta. We'll contact you when your testing invitation is ready.",
    successNote: "Registering doesn't give instant TestFlight access. We invite testers in small groups, so it may take a while before you hear from us.",
    successAndroid: "You registered with Android. The beta is iPhone-only for now, so we've noted your interest for a possible future Android version.",
    duplicateTitle: "You're already on the list.",
    duplicateBody: "This email address is already registered for the beta. You don't need to do anything — we'll be in touch when your invitation is ready.",
    errors: {
      firstName: "Please enter your first name.",
      email: "Please enter a valid email address, like name@example.com.",
      platform: "Please choose which phone you use.",
      consent: "Please confirm you've read the Privacy Policy and agree to beta emails.",
      generic: "Something went wrong and your registration was not saved. Please try again in a moment.",
      rate: "Too many attempts. Please wait a few minutes and try again.",
      offline: "You seem to be offline. Your registration was not sent.",
    },
    closedTitle: "Online applications open soon.",
    closedBody: "We're setting up registration. Nothing is collected on this page yet.",
    closedEmail: "Email us to apply",
    closedNoEmail: "Check back shortly — applications open soon.",
  },

  about: {
    eyebrow: "About",
    title: "Built because food admin shouldn't be a second job.",
    paragraphs: [
      "uFlow started with a simple frustration: the information you need to eat well and spend sensibly already exists — it's just scattered across apps, notes and memory.",
      "Recipes don't know what's in your kitchen. Shopping lists don't know what you're cooking. Nutrition trackers make you type every meal again. Nothing connects, so you do the connecting by hand.",
      "uFlow treats food as one system. Enter something once, and every part of the app can use it.",
    ],
    founderTitle: "Who's building it",
    founder: "uFlow is designed and built by Mike Ramirez, an independent designer and developer based in Groningen, the Netherlands.",
    principlesTitle: "How we build",
    principles: [
      { k: "Honest by default", d: "Clear labels for what's finished, what's in beta and what's planned." },
      { k: "Your data, your device", d: "Local first. Anything that leaves your phone will be explained before it does." },
      { k: "No diet culture", d: "Nutrition is information you can switch off — never a target or a judgement." },
      { k: "Small and careful", d: "A small beta, read closely, improved quickly." },
    ],
  },

  support: {
    eyebrow: "Support",
    title: "How can we help?",
    body: "uFlow is in beta, so things may break. When they do, we want to know.",
    contactTitle: "Contact",
    contactBody: "Email us for help, bug reports or questions about your data. We aim to reply within a few working days.",
    contactMissing: "A support email address will be published here before release.",
    testflightTitle: "Installing the beta",
    testflight: [
      "Install TestFlight from the App Store on your iPhone.",
      "Open the invite link we sent you, on the same iPhone.",
      "Tap Accept, then Install. uFlow appears on your home screen.",
      "Updates arrive through TestFlight. Turn on automatic updates there.",
    ],
    feedbackTitle: "Giving useful feedback",
    feedbackBody: "The fastest way: take a screenshot in uFlow. TestFlight offers to send it as feedback, with your device details attached.",
    feedback: [
      "What you were trying to do",
      "What you expected",
      "What happened instead",
      "Whether it happens every time",
    ],
    dataTitle: "Your data",
    dataBody: "Questions about your data, or want an application removed from our beta list? Email us and we'll handle it. See the Privacy Policy for details.",
  },

  legal: {
    draftBanner: "Highlighted points still need confirmation before this page is published.",
    reviewLabel: "To confirm",
    updated: "Last updated",
    contents: "Contents",
  },

  privacy: {
    eyebrow: "Privacy",
    title: "Privacy Policy",
    intro: "This policy explains what personal data is processed by the uFlow iPhone app and by this website, why, and what rights you have. We've written it to be readable. Where the app and the website differ, we say so.",
    sections: [
      {
        id: "who",
        title: "Who is responsible",
        body: ["The controller for personal data described in this policy is the operator of uFlow. Contact details are listed at the end of this policy."],
        review: "Confirm the legal entity name, KvK number (if any) and address to be listed as data controller.",
      },
      {
        id: "app-storage",
        title: "The app: data stored on your device",
        body: [
          "In the current beta, the information you enter into uFlow — products, recipes, photos you add, kitchen stock, grocery lists, purchases and prices, meal plans, confirmed meals and nutrition values — is stored locally on your iPhone.",
          "There is no uFlow account in the beta. We do not receive this data unless you send it to us yourself, for example in a support email or TestFlight feedback.",
          "If you delete the app, this local data is deleted with it, unless it is included in an iCloud or device backup that you manage through Apple.",
        ],
        review: "Verify in the app code that all food, purchase and nutrition data is stored only locally (e.g. AsyncStorage/SQLite/MMKV) and that no data is synced to a server.",
      },
      {
        id: "app-photos",
        title: "The app: camera and photos",
        body: [
          "uFlow may ask for access to your camera or photo library so you can add photos to recipes or products. Access is only requested when you use that feature, and you can revoke it in iOS Settings at any time.",
          "Photos you add are stored on your device as part of your uFlow data.",
        ],
        review: "Confirm which permissions the app requests (NSCameraUsageDescription, NSPhotoLibraryUsageDescription) and that photos are not uploaded anywhere.",
      },
      {
        id: "app-external",
        title: "The app: external services",
        body: [
          "Some features may look up product information from an external product database. When that happens, the search term or barcode is sent to that service. Your personal food data is not.",
        ],
        list: ["Product database: [name of service, if used]", "AI services: none in the current beta", "Analytics: none in the current beta", "Crash reporting: Apple TestFlight crash reports only"],
        review: "Confirm which external APIs the beta calls (e.g. Open Food Facts), whether any AI, analytics or crash SDKs (Sentry, Firebase, Expo Insights) are included, and update this list.",
      },
      {
        id: "testflight",
        title: "TestFlight and Apple",
        body: [
          "The beta is distributed through Apple TestFlight. To invite you, we share your email address with Apple. Apple then provides us with limited information such as your name, the build you installed, device model, iOS version, crash reports and any feedback or screenshots you choose to send.",
          "Apple processes this data under its own privacy policy.",
        ],
      },
      {
        id: "website",
        title: "Beta registration on this website",
        body: [
          "You can register for the beta on this website, or through the link in the uFlow app, which opens the same form. Registering does not create a uFlow account. It only puts you on the list of people who want to test.",
          "What we collect: your first name, email address and which phone you use. Only if you fill them in: which uFlow features interest you, which food app you use now, and what you'd like uFlow to help with. We also store the page language, whether you came from the website or the app, the date you registered, the moment you gave consent, and your tester status (registered, invited, testing, feedback received).",
          "We don't ask for health information, diagnoses or weight. Please don't include them in the free-text fields.",
          "Why: to choose and invite testers through Apple TestFlight, to send you emails about the beta, and to understand what testers want from uFlow. We don't use it for marketing, we don't sell it, and we don't share it with AI providers.",
          "Where it's stored: in Netlify Blobs, the storage service of Netlify, which also hosts this website. Each registration is stored under a scrambled (hashed) version of your email address, so the same address can't be registered twice.",
          "Who can see it: only the founder of uFlow, through the Netlify account and a password-protected management page. It is never shown on a public page.",
          "This website does not use advertising pixels, tracking cookies or analytics.",
        ],
        review: "Confirm the Netlify Blobs storage region (EU or US), sign Netlify's Data Processing Agreement, and state the safeguard for any transfer outside the EU (e.g. EU–US Data Privacy Framework or Standard Contractual Clauses).",
      },
      {
        id: "legal-basis",
        title: "Legal basis (GDPR)",
        body: ["For European users, we process website applications based on your consent (Art. 6(1)(a) GDPR). You can withdraw consent at any time. TestFlight distribution is necessary to provide the beta you asked for (Art. 6(1)(b))."],
        review: "Have the legal bases reviewed. Do not state GDPR compliance until verified.",
      },
      {
        id: "processors",
        title: "Third-party processors",
        body: ["We use a small number of service providers to run the beta:"],
        list: [
          "Netlify, Inc. — website hosting and storage of beta registrations",
          "Apple — TestFlight distribution, crash reports and feedback",
          "[Email provider used to send beta emails]",
        ],
        review: "Add the email service you use to contact testers (e.g. Gmail/Google Workspace) and check each provider's data processing terms and data location.",
      },
      {
        id: "retention",
        title: "How long we keep data",
        body: [
          "Beta registrations are kept while the beta runs, so we can invite people in groups. Within 3 months after the beta ends, we delete all registrations. If you ask us to delete yours earlier, we do that within 30 days.",
          "Data stored in the app stays on your device until you delete it or remove the app.",
        ],
        review: "Confirm the 3-month and 30-day periods.",
      },
      {
        id: "rights",
        title: "Your rights",
        body: [
          "You can ask us which registration details we hold about you, ask us to correct or export them, or ask us to delete them. You can also withdraw your consent to beta emails at any time, by replying to any beta email or contacting us using the details below. Withdrawing consent ends the emails; it doesn't affect anything that happened before.",
          "Because in-app data is stored on your device, you can view, edit and delete it directly in the app.",
          "If you're in the EU, you also have the right to lodge a complaint with your data protection authority. In the Netherlands, that is the Autoriteit Persoonsgegevens.",
        ],
        review: "Confirm whether in-app data export exists in the beta. If not, describe that it is planned or remove the claim.",
      },
      {
        id: "children",
        title: "Children",
        body: ["The beta is not intended for children under 16. We do not knowingly accept beta applications from children under 16."],
        review: "Confirm minimum age.",
      },
      {
        id: "changes",
        title: "Changes",
        body: ["As uFlow develops, this policy will change — for example when cloud accounts are introduced. We'll update the date above and, for significant changes, tell beta testers by email."],
      },
      {
        id: "contact",
        title: "Contact",
        body: ["For questions about privacy or to exercise your rights, contact us using the details below."],
      },
    ] as LegalSection[],
  },

  terms: {
    eyebrow: "Terms",
    title: "Terms of Use",
    intro: "These terms apply to the uFlow beta app and this website. By using either, you agree to them. They're short on purpose.",
    sections: [
      {
        id: "beta",
        title: "Beta availability",
        body: [
          "uFlow is in beta. Access is by invitation, free for the duration of the beta, and may be paused or ended at any time.",
          "Beta access does not include free access after public launch. Any future pricing will be announced before it applies to you.",
        ],
      },
      {
        id: "changes",
        title: "Bugs and changes",
        body: [
          "Beta software can contain bugs, lose data or behave unexpectedly. Features may change or be removed. Please don't rely on uFlow as your only record of anything important.",
        ],
      },
      {
        id: "estimates",
        title: "Nutrition and cost estimates",
        body: [
          "Nutrition values and cost estimates in uFlow are for information only. They depend on the data you or third parties provide and may be inaccurate.",
          "uFlow is not a medical device and does not provide medical, dietary or financial advice. If you have allergies, a medical condition or specific dietary needs, always check product labels and consult a professional.",
        ],
      },
      {
        id: "responsibilities",
        title: "Your responsibilities",
        body: ["Use uFlow lawfully. Don't try to reverse engineer, disrupt or misuse the app or this website. Keep your TestFlight invite to yourself — it's personal."],
      },
      {
        id: "ip",
        title: "Intellectual property",
        body: [
          "uFlow, its design, code and brand belong to its operator. Content you add — your recipes, photos and notes — stays yours.",
          "Beta builds and unreleased features are confidential. Please don't publish screenshots or recordings without asking first.",
        ],
        review: "Decide whether beta testers may share screenshots publicly. Remove the confidentiality line if sharing is welcome.",
      },
      {
        id: "feedback",
        title: "Feedback",
        body: ["If you send feedback or ideas, we may use them to improve uFlow without owing you anything for it. We're grateful anyway."],
      },
      {
        id: "liability",
        title: "Liability",
        body: ["uFlow is provided “as is” during the beta. To the extent permitted by law, we are not liable for indirect damage or data loss resulting from use of the beta. Nothing in these terms limits rights you have under mandatory consumer law."],
        review: "Have liability wording reviewed under Dutch law.",
      },
      {
        id: "law",
        title: "Applicable law",
        body: ["These terms are governed by Dutch law."],
        review: "Confirm governing law and competent court.",
      },
      {
        id: "contact",
        title: "Contact and support",
        body: ["Questions about these terms? Contact us via the support page."],
      },
    ] as LegalSection[],
  },

  notFound: {
    title: "Page not found.",
    body: "This page doesn't exist, or it moved.",
    home: "Back to home",
  },

  pricing: {
    eyebrow: "Pricing",
    title: "Simple pricing. Coming later.",
    body: "Pricing is still being decided. Founding testers will hear first.",
  },
};

export default en;
export type Dictionary = typeof en;
