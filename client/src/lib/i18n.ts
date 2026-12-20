export const locales = ["al", "en", "it"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "al";

// BCP 47 tags ("al" is our URL segment, the language tag is "sq").
export const localeTags: Record<Locale, string> = {
  al: "sq-AL",
  en: "en-GB",
  it: "it-IT",
};

export const isLocale = (value: string): value is Locale =>
  locales.includes(value as Locale);

export const localizedPath = (locale: Locale, path = "/") => {
  const cleanPath = path === "/" ? "" : path;
  return locale === defaultLocale ? cleanPath || "/" : `/${locale}${cleanPath}`;
};

export const dictionaries = {
  al: {
    nav: {
      home: "Kreu",
      menu: "Menu",
      about: "Rreth Nesh",
      contact: "Kontakt",
      order: "Porosit Tani",
      addressShort: "Rruga Gjallica, Bathore",
      address: "Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania",
      closeMenu: "Mbyll menunë",
      openMenu: "Hap menunë",
    },
    images: {
      pizzaPrep: "Pizza duke u përgatitur në Pizzeria Fejza në Bathore",
      margherita: "Pizza Margarita nga Pizzeria Fejza në Bathore",
      menuHero: "Menuja e picave të Pizzeria Fejza në Bathore, Kamëz",
      sandwich: "Sanduiç me brumë pice nga Pizzeria Fejza në Bathore",
      social: "Pizzeria Fejza në Bathore, Kamëz",
    },
    notFound: {
      title: "Faqja nuk u gjet",
      text: "Kjo faqe nuk ekziston. Kthehuni te Pizzeria Fejza për menu, kontakt dhe udhëzime.",
      back: "Kthehu në fillim",
    },
    hero: {
      spinHint: "Rrotulloje picën",
      since: "Që nga 2011",
      title: "Pizzeria Fejza",
      text: "Pizza të pjekura me kujdes, brumë i freskët dhe shije italiane për porosi të shpejtë në Bathore dhe Kamëz.",
      menu: "Shiko Menu",
      tags: ["Pizza", "Sanduiçe", "Takeaway"],
      imageAlt: "Pizza e freskët në Pizzeria Fejza",
    },
    about: {
      eyebrow: "Rreth Nesh",
      title: "Një pizzeri familjare me eksperiencë italiane.",
      p1: "Pizzeria Fejza u themelua në shtator të vitit 2011. Që prej asaj kohe, kemi qenë një pjesë e rëndësishme e komunitetit, duke ofruar pica autentike italiane me përkushtim dhe kujdes maksimal.",
      p2: "Pronari i Pizzerisë Fejza ka një përvojë të pasur 17-vjeçare të fituar në Itali, ku ka perfeksionuar artin e gatimit të picave. Ky biznes familjar është themeluar me pasion dhe përkushtim nga të gjithë anëtarët e familjes, duke siguruar cilësi të lartë në çdo picë që përgatisim.",
      summary: (years: number) =>
        `Sot, me ${years}+ vite shërbim dhe 17 vite eksperiencë italiane, vazhdojmë të ruajmë të njëjtin standard në çdo porosi.`,
    },
    menu: {
      eyebrow: "Menu",
      previewTitle: "Të preferuarat e shtëpisë",
      fullMenu: "Menu e plotë",
      pizzas: "Pizzat",
      sandwiches: "Sanduiçet",
      threeSizes: "3 madhësi",
      pizzaDough: "Brumë pice",
      small: "E Vogël",
      medium: "E Mesme",
      family: "Familjare",
      search: "Kërko në menu",
      clearSearch: "Pastro kërkimin",
      quickSearches: ["Proshutë", "Kërpudha", "Ullinj", "Ton", "Pikant"],
      results: (count: number) => `${count} rezultate`,
      noResults: "Nuk u gjet asgjë me këtë emër.",
      showAll: "Shfaq të gjithë menunë",
      order: {
        title: "Porosia juaj",
        items: (count: number) =>
          count === 1 ? "1 artikull" : `${count} artikuj`,
        total: "Totali",
        view: "Shiko porosinë",
        close: "Mbyll porosinë",
        add: (item: string) => `Shto: ${item}`,
        remove: (item: string) => `Hiq: ${item}`,
        greeting: "Përshëndetje, dëshiroj të porosis:",
        whatsapp: "Dërgo në WhatsApp",
        call: "Porosit me telefon",
        note: "Porosia hapet në WhatsApp dhe e dërgoni ju vetë.",
      },
      fullTitle: "Menu e Plotë",
      fullText:
        "Zgjidhni picën ose sanduiçin tuaj të preferuar dhe porositni direkt me telefon.",
      orderNow: "Porosit Tani:",
    },
    why: {
      eyebrow: "Pse Fejza",
      title: "E thjeshtë, e freskët, konsistente.",

      experienceTitle: (years: number) => `${years} Vjet Përvojë`,
      experienceDescription: (years: number) =>
        `${years} vjet përkushtim për të sjellë shijen më të mirë të pizzave italiane.`,
      experienceStats: (years: number) => `${years} Vite Shije Konsistente`,
      items: [
        {
          title: "Çmime Të Parezistueshme",
          description: "Cilësi maksimale me çmime që nuk i mposht askush.",
          stats: "Çmime të Pa Konkurrueshme",
        },
        {
          title: "Përbërës Premium",
          description:
            "Produktet më të mira, shumë prej tyre importuar direkt nga Italia.",
          stats: "100% Cilësi Italiane",
        },
      ],
    },
    location: {
      mapTitle: "Harta e Pizzeria Fejza",
      mapLanguage: "sq",
      areaNearby: "zona shumë pranë Bathores",
      eyebrow: "Lokacioni",
      title: "Na gjeni në Bathore, Kamëz",
      directions: "Shiko Drejtimet",
      note: "Kliko butonin për udhëzime drejt Pizzeria Fejza.",
    },
    localSeo: {
      eyebrow: "Zona që shërbejmë",
      title: "Një piceri familjare për Bathoren, pranë Kamzës",
      intro:
        "Pizzeria Fejza ndodhet në Rruga Gjallica Bathore dhe është krijuar për klientët që duan pizza të freskëta, çmime të arsyeshme dhe porosi të thjeshta pa humbur kohë.",
      bathoreTitle: "Afër shtëpisë në Bathore",
      bathoreText:
        "Nëse jetoni në Bathore ose jeni pranë Rrugës Gjallica, mund të porosisni shpejt me telefon ose të kaloni vetë për takeaway.",
      kamezTitle: "Pranë Kamzës, pa premtime të tepërta",
      kamezText:
        "Pizzeria është në Bathore, pranë zonës së Kamzës. Kjo e bën të përshtatshme për klientët afër Bathores, por jo për zona të largëta të Kamzës.",
      deliveryTitle: "Delivery falas afër Bathores",
      deliveryText:
        "Delivery falas ofrohet në Bathore dhe në zona shumë pranë Bathores. Për çdo adresë tjetër, na telefononi përpara porosisë që ta konfirmojmë saktë.",
    },
    faq: {
      eyebrow: "Pyetje të shpeshta",
      title: "Pyetje për Pizzeria Fejza",
      items: [
        {
          question: "Ku ndodhet Pizzeria Fejza?",
          answer:
            "Pizzeria Fejza ndodhet te Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania.",
        },
        {
          question: "A ofron Pizzeria Fejza porosi për pizza?",
          answer:
            "Po, mund të porositni direkt me telefon në numrin +355 68 64 17 599.",
        },
        {
          question: "Cilat janë picat më të kërkuara?",
          answer:
            "Disa nga zgjedhjet kryesore janë Pizza Margarita, Pizza Pikante, Pizza 4 Djathrat, Pizza 4 Stinët dhe Pizza Speciale.",
        },
        {
          question: "A ndodhet Pizzeria Fejza afër Kamzës dhe Bathores?",
          answer:
            "Po, pizzeria ndodhet në Bathore, Kamëz, dhe është e përshtatshme për klientët që kërkojnë pizza në Bathore ose Kamëz.",
        },
        {
          question: "A ka Pizzeria Fejza sanduiçe?",
          answer:
            "Po, menuja përfshin sanduiçe me brumë pice, si normal, pikant, ton, 4 djathrat, vegjetarian dhe special.",
        },
        {
          question: "Cili është orari i Pizzeria Fejza?",
          answer:
            "Pizzeria Fejza është hapur nga e hëna deri të shtunën, 08:00 - 20:00. Të dielave është e mbyllur.",
        },
        {
          question: "A ofron Pizzeria Fejza delivery falas?",
          answer:
            "Po, delivery është falas në Bathore dhe në zona shumë pranë Bathores. Nuk ofrohet si shërbim i përgjithshëm për qendrën e Kamzës, Paskuqanin ose zona të largëta.",
        },
      ],
    },
    contact: {
      eyebrow: "Kontakt",
      title: "Na Kontaktoni",
      text: "Lidhuni me ne për porosi, pyetje ose udhëzime drejt pizzerisë.",
      phone: "Telefoni",
      phoneText: "Na telefononi për porosi ose informacion.",
      callNow: "Telefono Tani",
      whatsappText: "Na shkruani dhe telefononi direkt për porosi ose pyetje.",
      sendMessage: "Dërgo Mesazh",
      instagramText:
        "Shikoni fotot tona të pizave dhe eksperiencat e klientëve.",
      followUs: "Na Ndiq",
      chat: {
        label: "Përgjigje të shpejta",
        greeting: "Përshëndetje! Si mund t'ju ndihmojmë? Zgjidhni një pyetje.",
        orderAnswer:
          "Na telefononi ose na shkruani në WhatsApp dhe na tregoni çfarë dëshironi.",
        restart: "Fillo nga e para",
        questions: {
          order: "Dua të porosis",
          where: "Ku ndodheni?",
          hours: "Kur jeni hapur?",
          delivery: "A bëni dërgesa?",
        },
      },
      tiktokText: "Shikoni videot tona në TikTok.",
      openNow: "Hapur tani",
      closedNow: "Mbyllur tani",
      facebookText: "Na ndiqni për oferta speciale dhe lajme të fundit.",
      visitPage: "Vizito Faqen",
      visitAddress: "Ose vizitoni ne në adresën tonë:",
      hours: "E Hënë - E Shtunë: 08:00 - 20:00. E Diel: mbyllur",
    },
    footer: {
      aboutText:
        "Pizzeria Fejza - Pizza autentike italiane, e bërë me dashuri dhe traditë. Shijoni shijen më të mirë të pizzave!",
      quickLinks: "Lidhje të Shpejta",
      contact: "Kontakti",
      faq: "Pyetje të shpeshta",
      specialties: "Specialitetet Tona",
      specialtyItems: [
        "Pizza Margarita",
        "Pizza Me Proshutë",
        "Pizza Pikante",
        "Pizza Fejza Special",
      ],
      rights: "Të gjitha të drejtat e rezervuara.",
      developed: "Zhvilluar nga EEFinity Tech",
    },
    game: {
      metaTitle: "Loja e Picës | Pizzeria Fejza",
      metaDescription:
        "Luani lojën e Pizzeria Fejza, ruani pikët dhe shikoni renditjen publike.",
      title: "Kap Përbërësit e Picës",
      description:
        "Lëviz kutinë e picës dhe kap përbërësit e freskët. Shmang përbërësit e prishur.",
      score: "Pikë",
      offline: "Loja është aktualisht e mbyllur.",
      mobileOnly: "Kjo lojë mund të luhet vetëm në telefon ose tablet.",
      gameOver: "Loja mbaroi",
      ready: "Gati",
      points: "pikë",
      playAgain: "Luaj përsëri",
      start: "Fillo lojën",
      firstPrize: "Vendi 1",
      secondPrize: "Vendi 2",
      thirdPrize: "Vendi 3",
      prizes: {
        first: "Picë familjare falas",
        second: "Picë e mesme falas",
        third: "Picë e vogël falas",
      },
      pause: "Ndalo lojën",
      paused: "Loja në pauzë",
      resume: "Vazhdo",
      leave: "Dil nga loja",
      soundOn: "Aktivizo zërin",
      soundOff: "Hiq zërin",
      combo: "Seri",
      comboHint: "Kap 5 përbërës radhazi për pikë shtesë. Përbërësit me rreth të artë vlejnë dyfish.",
      catchThese: "Kapi këta",
      avoidThese: "Shmangi këta",
      caught: "Përbërës të kapur",
      bestCombo: "Seria më e gjatë",
      boxAlt: "Kutia e picës",
      items: {
        cheese: "Djathë",
        tomato: "Domate",
        basil: "Borzilok",
        mushroom: "Kërpudhë",
        "bad-tomato": "Domate e prishur",
        "bad-mushroom": "Kërpudhë e prishur",
      },
      saveErrors: {
        offline:
          "Loja është aktualisht e mbyllur.",
        invalidName:
          "Emri duhet të ketë nga 2 deri në 40 karaktere.",
        invalidPhone:
          "Numri i telefonit nuk është i vlefshëm.",
        invalidScore:
          "Pikët nuk janë të vlefshme.",
        invalidDuration:
          "Kohëzgjatja e lojës nuk është e vlefshme.",
        submissionLimit:
          "Ky numër telefoni i ka dërguar të gjitha rezultatet e kësaj jave.",
        saveFailed:
          "Pikët nuk u dërguan ende. Janë ruajtur në këtë pajisje.",
      },
      leaderboard: "Renditja",
      top: "Top 20",
      loadingScores: "Duke ngarkuar pikët...",
      noScores: "Ende nuk ka pikë të ruajtura.",
      playerTitle: "Të dhënat tuaja",
      playerText: "Plotësoni emrin dhe telefonin për të luajtur.",
      submitScore: "Dërgo rezultatin",
      submitsLeft: (left: number, max: number) =>
        `Mund të luani sa të doni, por mund të dërgoni vetëm ${max} rezultate në javë. Ju ${left === 1 ? "ka" : "kanë"} mbetur ${left}.`,
      noSubmitsLeft: (max: number) =>
        `I keni dërguar të ${max} rezultatet e kësaj jave. Mund të luani përsëri dhe të dërgoni rezultate të reja nga e hëna.`,
      privacyText: "Telefoni përdoret vetëm për t'ju kontaktuar nëse fitoni.",
      back: "Kthehu",
      retry: "Provo përsëri",
      weeklyBest: "Rekordi juaj këtë javë",
      name: "Emri",
      phone: "Telefoni",
      saving: "Duke ruajtur...",
      savedTitle: "Pikët u ruajtën",
      atRank: "në vendin",
      reviewTitle: "Si ju duket Pizzeria Fejza?",
      reviewText:
        "Tregojuni të tjerëve mendimin tuaj në Google. Zgjat më pak se një minutë.",
      close: "Mbyll",
      maybeLater: "Ndoshta më vonë",
      leaveReview: "Lini një vlerësim të sinqertë",
    },
    gameBanner: {
      title: "Luaj lojën tonë dhe fito!",
      text: "Kap përbërësit e picës, mblidh pikë dhe fito shpërblime nga Pizzeria Fejza.",
      cta: "Luaj tani",
      badge: "Argëtim për gjithë familjen",
      screenAlt: "Pamje nga loja e picës së Pizzeria Fejza",
    },
    gamePromo: {
      imageAlt: "Loja e picës së Pizzeria Fejza",
      eyebrow: "Loja e Picës",
      title: "Luani dhe fitoni pica falas",
      text: "Kapni përbërësit, shmangni të prishurit dhe ruani pikët në renditjen javore.",
      firstPrize: "Vendi 1: picë familjare falas",
      secondPrize: "Vendi 2: picë e mesme falas",
      thirdPrize: "Vendi 3: picë e vogël falas",
      cta: "Luaj tani",
    },
    meta: {
      homeTitle: "Pizzeria Fejza | Pica Italiane Autentike",
      homeDescription:
        "Piceri në Bathore, Kamëz. Pizzeria Fejza shërben pica italiane, sanduiçe me brumë pice dhe porosi telefonike.",
      menuTitle: "Menu | Pizzeria Fejza",
      menuDescription:
        "Menuja e Pizzeria Fejza në Bathore: pica Margarita, pikante, 4 djathrat, speciale dhe sanduiçe me brumë pice.",
      contactTitle: "Na Kontaktoni | Pizzeria Fejza",
      contactDescription:
        "Kontaktoni Pizzeria Fejza në Rruga Gjallica Bathore, Kamez 1054 për porosi pizza, udhëzime dhe rrjete sociale.",
      faqTitle: "Pyetje të shpeshta | Pizzeria Fejza",
      faqDescription:
        "Pyetje të shpeshta për Pizzeria Fejza: lokacioni në Bathore, porosi, delivery falas pranë Bathores, menu dhe orari.",
    },
  },
  en: {
    nav: {
      home: "Home",
      menu: "Menu",
      about: "About",
      contact: "Contact",
      order: "Order Now",
      addressShort: "Gjallica Road, Bathore",
      address: "Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania",
      closeMenu: "Close menu",
      openMenu: "Open menu",
    },
    images: {
      pizzaPrep: "Pizza being prepared at Pizzeria Fejza in Bathore",
      margherita: "Margherita pizza from Pizzeria Fejza in Bathore",
      menuHero: "Pizza menu at Pizzeria Fejza in Bathore, Kamëz",
      sandwich: "Pizza dough sandwich from Pizzeria Fejza in Bathore",
      social: "Pizzeria Fejza in Bathore, Kamëz",
    },
    notFound: {
      title: "Page not found",
      text: "This page does not exist. Go back to Pizzeria Fejza for the menu, contact details and directions.",
      back: "Back to home",
    },
    hero: {
      spinHint: "Drag to spin",
      since: "Since 2011",
      title: "Pizzeria Fejza",
      text: "Carefully baked pizza, fresh dough, and Italian flavor for quick orders in Bathore and Kamëz.",
      menu: "View Menu",
      tags: ["Pizza", "Sandwiches", "Takeaway"],
      imageAlt: "Fresh pizza at Pizzeria Fejza",
    },
    about: {
      eyebrow: "About Us",
      title: "A family pizzeria with Italian experience.",
      p1: "Pizzeria Fejza was founded in September 2011. Since then, we have been an important part of the community, serving authentic Italian pizza with dedication and care.",
      p2: "The owner brings 17 years of experience from Italy, where he perfected the craft of pizza making. This family business was built with passion and commitment from every family member, keeping quality high in every pizza we prepare.",
      summary: (years: number) =>
        `Today, with ${years}+ years of service and 17 years of Italian experience, we keep the same standard in every order.`,
    },
    menu: {
      eyebrow: "Menu",
      previewTitle: "House favorites",
      fullMenu: "Full menu",
      pizzas: "Pizzas",
      sandwiches: "Sandwiches",
      threeSizes: "3 sizes",
      pizzaDough: "Pizza dough",
      small: "Small",
      medium: "Medium",
      family: "Family",
      search: "Search the menu",
      clearSearch: "Clear search",
      quickSearches: ["Ham", "Mushroom", "Olive", "Tuna", "Spicy"],
      results: (count: number) => `${count} results`,
      noResults: "Nothing on the menu has that name.",
      showAll: "Show the full menu",
      order: {
        title: "Your order",
        items: (count: number) =>
          count === 1 ? "1 item" : `${count} items`,
        total: "Total",
        view: "View order",
        close: "Close order",
        add: (item: string) => `Add: ${item}`,
        remove: (item: string) => `Remove: ${item}`,
        greeting: "Hello, I would like to order:",
        whatsapp: "Send on WhatsApp",
        call: "Order by phone",
        note: "The order opens in WhatsApp, where you send it yourself.",
      },
      fullTitle: "Full Menu",
      fullText:
        "Choose your favorite pizza or sandwich and order directly by phone.",
      orderNow: "Order Now:",
    },
    why: {
      eyebrow: "Why Fejza",
      title: "Simple, fresh, consistent.",
      experienceTitle: (years: number) => `${years} Years of Experience`,
      experienceDescription: (years: number) =>
        `${years} years of dedication to bringing you the best Italian pizza flavor.`,
      experienceStats: (years: number) => `${years} Years of Consistent Taste`,
      items: [
        {
          title: "Irresistible Prices",
          description: "Maximum quality with prices that are hard to beat.",
          stats: "Highly Competitive Prices",
        },
        {
          title: "Premium Ingredients",
          description:
            "The best products, many imported directly from Italy.",
          stats: "100% Italian Quality",
        },
      ],
    },
    location: {
      mapTitle: "Map of Pizzeria Fejza",
      mapLanguage: "en",
      areaNearby: "areas very close to Bathore",
      eyebrow: "Location",
      title: "Find us in Bathore, Kamëz",
      directions: "Get Directions",
      note: "Tap the button for directions to Pizzeria Fejza.",
    },
    localSeo: {
      eyebrow: "Areas we serve",
      title: "A family pizzeria for Bathore, near Kamëz",
      intro:
        "Pizzeria Fejza is located on Rruga Gjallica Bathore and is built for customers who want fresh pizza, fair prices, and simple phone ordering.",
      bathoreTitle: "Close to home in Bathore",
      bathoreText:
        "If you live in Bathore or near Rruga Gjallica, you can order quickly by phone or stop by for takeaway.",
      kamezTitle: "Near Kamëz, without overpromising",
      kamezText:
        "The pizzeria is in Bathore, near the Kamëz area. It is convenient for customers close to Bathore, but not for far areas of Kamëz.",
      deliveryTitle: "Free delivery near Bathore",
      deliveryText:
        "Free delivery is available in Bathore and areas very close to Bathore. For any other address, call us before ordering so we can confirm accurately.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Questions about Pizzeria Fejza",
      items: [
        {
          question: "Where is Pizzeria Fejza located?",
          answer:
            "Pizzeria Fejza is located at Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania.",
        },
        {
          question: "Does Pizzeria Fejza take pizza orders?",
          answer:
            "Yes, you can order directly by phone at +355 68 64 17 599.",
        },
        {
          question: "Which pizzas are popular?",
          answer:
            "Popular choices include Margherita Pizza, Spicy Pizza, Four Cheese Pizza, Four Seasons Pizza, and Special Pizza.",
        },
        {
          question: "Is Pizzeria Fejza near Kamëz and Bathore?",
          answer:
            "Yes, the pizzeria is in Bathore, Kamëz, convenient for customers searching for pizza in Bathore or Kamëz.",
        },
        {
          question: "Does Pizzeria Fejza serve sandwiches?",
          answer:
            "Yes, the menu includes pizza-dough sandwiches such as classic, spicy, tuna, four cheese, vegetarian, and special.",
        },
        {
          question: "What are the opening hours?",
          answer:
            "Pizzeria Fejza is open Monday to Saturday, 08:00 - 20:00. It is closed on Sundays.",
        },
        {
          question: "Does Pizzeria Fejza offer free delivery?",
          answer:
            "Yes, free delivery is available in Bathore and areas very close to Bathore. It is not offered as a general service for central Kamëz, Paskuqan, or farther areas.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Contact Us",
      text: "Reach us for orders, questions, or directions to the pizzeria.",
      phone: "Phone",
      phoneText: "Call us for orders or information.",
      callNow: "Call Now",
      whatsappText: "Message or call us directly for orders or questions.",
      sendMessage: "Send Message",
      instagramText: "See our pizza photos and customer moments.",
      followUs: "Follow Us",
      chat: {
        label: "Quick answers",
        greeting: "Hello! How can we help? Pick a question.",
        orderAnswer:
          "Call us or write on WhatsApp and tell us what you would like.",
        restart: "Start again",
        questions: {
          order: "I want to order",
          where: "Where are you?",
          hours: "When are you open?",
          delivery: "Do you deliver?",
        },
      },
      tiktokText: "Watch our videos on TikTok.",
      openNow: "Open now",
      closedNow: "Closed now",
      facebookText: "Follow us for special offers and the latest news.",
      visitPage: "Visit Page",
      visitAddress: "Or visit us at:",
      hours: "Monday - Saturday: 08:00 - 20:00. Sunday: closed",
    },
    footer: {
      aboutText:
        "Pizzeria Fejza - Authentic Italian pizza, made with love and tradition. Enjoy our best pizza flavors!",
      quickLinks: "Quick Links",
      contact: "Contact",
      faq: "FAQ",
      specialties: "Our Specialties",
      specialtyItems: [
        "Margherita Pizza",
        "Ham Pizza",
        "Spicy Pizza",
        "Fejza Special Pizza",
      ],
      rights: "All rights reserved.",
      developed: "Developed by EEFinity Tech",
    },
    game: {
      metaTitle: "Pizza Game | Pizzeria Fejza",
      metaDescription:
        "Play the Pizzeria Fejza catching game, save your score, and view the public leaderboard.",
      title: "Catch the Pizza Ingredients",
      description:
        "Drag the pizza box and catch fresh toppings. Avoid spoiled ones.",
      score: "Score",
      offline: "The game is currently closed.",
      mobileOnly: "This game can only be played on a phone or tablet.",
      gameOver: "Game over",
      ready: "Ready",
      points: "points",
      playAgain: "Play again",
      start: "Start game",
      firstPrize: "1st place",
      secondPrize: "2nd place",
      thirdPrize: "3rd place",
      prizes: {
        first: "Free large pizza",
        second: "Free medium pizza",
        third: "Free small pizza",
      },
      pause: "Pause game",
      paused: "Game paused",
      resume: "Resume",
      leave: "Leave",
      soundOn: "Turn sound on",
      soundOff: "Turn sound off",
      combo: "Streak",
      comboHint: "Catch 5 in a row for bonus points. Ingredients in a gold circle are worth double.",
      catchThese: "Catch these",
      avoidThese: "Avoid these",
      caught: "Ingredients caught",
      bestCombo: "Longest streak",
      boxAlt: "Pizza box",
      items: {
        cheese: "Cheese",
        tomato: "Tomato",
        basil: "Basil",
        mushroom: "Mushroom",
        "bad-tomato": "Rotten tomato",
        "bad-mushroom": "Spoiled mushroom",
      },
      saveErrors: {
        offline:
          "The game is currently closed.",
        invalidName:
          "Name must be between 2 and 40 characters.",
        invalidPhone:
          "The phone number is not valid.",
        invalidScore:
          "The score is not valid.",
        invalidDuration:
          "The game duration is not valid.",
        submissionLimit:
          "This phone number has already submitted all its scores this week.",
        saveFailed:
          "Your score has not been sent yet. It is saved on this device.",
      },
      leaderboard: "Leaderboard",
      top: "Top 20",
      loadingScores: "Loading scores...",
      noScores: "No scores saved yet.",
      playerTitle: "Your details",
      playerText: "Enter your name and phone number to play.",
      submitScore: "Submit score",
      submitsLeft: (left: number, max: number) =>
        `Play as much as you like, but you can only submit ${max} scores a week. You have ${left} left.`,
      noSubmitsLeft: (max: number) =>
        `You have submitted all ${max} scores for this week. You can keep playing, and submit again from Monday.`,
      privacyText: "We only use your phone number to contact you if you win.",
      back: "Back",
      retry: "Try again",
      weeklyBest: "Your best this week",
      name: "Name",
      phone: "Phone",
      saving: "Saving...",
      savedTitle: "Score saved",
      atRank: "at rank",
      reviewTitle: "What do you think of Pizzeria Fejza?",
      reviewText:
        "Share your opinion on Google. It takes less than a minute.",
      close: "Close",
      maybeLater: "Maybe later",
      leaveReview: "Leave an honest review",
    },
    gameBanner: {
      title: "Play our game and win!",
      text: "Catch the pizza ingredients, collect points and win prizes from Pizzeria Fejza.",
      cta: "Play now",
      badge: "Fun for the whole family",
      screenAlt: "Screenshot of the Pizzeria Fejza pizza game",
    },
    gamePromo: {
      imageAlt: "Pizzeria Fejza pizza game",
      eyebrow: "Pizza Game",
      title: "Play and win free pizza",
      text: "Catch fresh ingredients, avoid spoiled ones, and save your score on the weekly leaderboard.",
      firstPrize: "1st place: free large pizza",
      secondPrize: "2nd place: free medium pizza",
      thirdPrize: "3rd place: free small pizza",
      cta: "Play now",
    },
    meta: {
      homeTitle: "Pizzeria Fejza | Authentic Italian Pizza",
      homeDescription:
        "Enjoy authentic Italian pizza prepared with fresh ingredients and traditional recipes.",
      menuTitle: "Menu | Pizzeria Fejza",
      menuDescription:
        "View the full Pizzeria Fejza menu with fresh pizzas and sandwiches.",
      contactTitle: "Contact Us | Pizzeria Fejza",
      contactDescription:
        "Contact Pizzeria Fejza for orders, questions, social links, and directions.",
      faqTitle: "FAQ | Pizzeria Fejza",
      faqDescription:
        "Frequently asked questions about Pizzeria Fejza: Bathore location, orders, free delivery near Bathore, menu, and opening hours.",
    },
  },
  it: {
    nav: {
      home: "Home",
      menu: "Menu",
      about: "Chi Siamo",
      contact: "Contatti",
      order: "Ordina Ora",
      addressShort: "Rruga Gjallica, Bathore",
      address: "Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania",
      closeMenu: "Chiudi menu",
      openMenu: "Apri menu",
    },
    images: {
      pizzaPrep: "Pizza in preparazione da Pizzeria Fejza a Bathore",
      margherita: "Pizza Margherita di Pizzeria Fejza a Bathore",
      menuHero: "Menu delle pizze di Pizzeria Fejza a Bathore, Kamëz",
      sandwich: "Panino con impasto pizza di Pizzeria Fejza a Bathore",
      social: "Pizzeria Fejza a Bathore, Kamëz",
    },
    notFound: {
      title: "Pagina non trovata",
      text: "Questa pagina non esiste. Torna a Pizzeria Fejza per menu, contatti e indicazioni.",
      back: "Torna alla home",
    },
    hero: {
      spinHint: "Trascina per girarla",
      since: "Dal 2011",
      title: "Pizzeria Fejza",
      text: "Pizza cotta con cura, impasto fresco e gusto italiano per ordini rapidi a Bathore e Kamëz.",
      menu: "Vedi Menu",
      tags: ["Pizza", "Panini", "Takeaway"],
      imageAlt: "Pizza fresca da Pizzeria Fejza",
    },
    about: {
      eyebrow: "Chi Siamo",
      title: "Una pizzeria di famiglia con esperienza italiana.",
      p1: "Pizzeria Fejza è stata fondata nel settembre 2011. Da allora siamo una parte importante della comunità, offrendo pizza italiana autentica con dedizione e cura.",
      p2: "Il proprietario porta 17 anni di esperienza maturata in Italia, dove ha perfezionato l'arte della pizza. Questa attività familiare nasce dalla passione e dall'impegno di tutta la famiglia, garantendo alta qualità in ogni pizza.",
      summary: (years: number) =>
        `Oggi, con ${years}+ anni di servizio e 17 anni di esperienza italiana, manteniamo lo stesso standard in ogni ordine.`,
    },
    menu: {
      eyebrow: "Menu",
      previewTitle: "I preferiti della casa",
      fullMenu: "Menu completo",
      pizzas: "Pizze",
      sandwiches: "Panini",
      threeSizes: "3 formati",
      pizzaDough: "Impasto pizza",
      small: "Piccola",
      medium: "Media",
      family: "Familiare",
      search: "Cerca nel menu",
      clearSearch: "Cancella ricerca",
      quickSearches: ["Prosciutto", "Funghi", "Olive", "Tonno", "Piccante"],
      results: (count: number) => `${count} risultati`,
      noResults: "Nessun prodotto con questo nome.",
      showAll: "Mostra tutto il menu",
      order: {
        title: "Il tuo ordine",
        items: (count: number) =>
          count === 1 ? "1 articolo" : `${count} articoli`,
        total: "Totale",
        view: "Vedi ordine",
        close: "Chiudi ordine",
        add: (item: string) => `Aggiungi: ${item}`,
        remove: (item: string) => `Rimuovi: ${item}`,
        greeting: "Salve, vorrei ordinare:",
        whatsapp: "Invia su WhatsApp",
        call: "Ordina per telefono",
        note: "L'ordine si apre in WhatsApp e lo invii tu.",
      },
      fullTitle: "Menu Completo",
      fullText:
        "Scegli la tua pizza o il tuo panino preferito e ordina direttamente per telefono.",
      orderNow: "Ordina Ora:",
    },
    why: {
      eyebrow: "Perché Fejza",
      title: "Semplice, fresco, costante.",
      experienceTitle: (years: number) => `${years} Anni di Esperienza`,
      experienceDescription: (years: number) =>
        `${years} anni di dedizione per portare il miglior gusto della pizza italiana.`,
      experienceStats: (years: number) => `${years} Anni di Gusto Costante`,
      items: [
        {
          title: "Prezzi Irresistibili",
          description: "Massima qualità con prezzi difficili da battere.",
          stats: "Prezzi Molto Competitivi",
        },
        {
          title: "Ingredienti Premium",
          description:
            "I migliori prodotti, molti importati direttamente dall'Italia.",
          stats: "100% Qualità Italiana",
        },
      ],
    },
    location: {
      mapTitle: "Mappa di Pizzeria Fejza",
      mapLanguage: "it",
      areaNearby: "zone molto vicine a Bathore",
      eyebrow: "Posizione",
      title: "Ci trovi a Bathore, Kamëz",
      directions: "Indicazioni",
      note: "Clicca il pulsante per le indicazioni verso Pizzeria Fejza.",
    },
    localSeo: {
      eyebrow: "Zone servite",
      title: "Una pizzeria di famiglia per Bathore, vicino a Kamëz",
      intro:
        "Pizzeria Fejza si trova in Rruga Gjallica Bathore ed è pensata per chi vuole pizza fresca, prezzi giusti e ordini telefonici semplici.",
      bathoreTitle: "Vicino casa a Bathore",
      bathoreText:
        "Se vivi a Bathore o vicino a Rruga Gjallica, puoi ordinare rapidamente al telefono o passare per il takeaway.",
      kamezTitle: "Vicino a Kamëz, senza promesse eccessive",
      kamezText:
        "La pizzeria si trova a Bathore, vicino alla zona di Kamëz. È comoda per chi è vicino a Bathore, ma non per zone lontane di Kamëz.",
      deliveryTitle: "Delivery gratuito vicino a Bathore",
      deliveryText:
        "La consegna è gratuita a Bathore e nelle zone molto vicine a Bathore. Per qualsiasi altro indirizzo, chiamaci prima dell'ordine per confermare con precisione.",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Domande su Pizzeria Fejza",
      items: [
        {
          question: "Dove si trova Pizzeria Fejza?",
          answer:
            "Pizzeria Fejza si trova presso Piceri Fejza, Rruga Gjallica Bathore, Kamez 1054, Albania.",
        },
        {
          question: "Pizzeria Fejza accetta ordini di pizza?",
          answer:
            "Sì, puoi ordinare direttamente al telefono al numero +355 68 64 17 599.",
        },
        {
          question: "Quali sono le pizze più richieste?",
          answer:
            "Tra le scelte principali ci sono Pizza Margherita, Pizza Piccante, Pizza 4 Formaggi, Pizza 4 Stagioni e Pizza Speciale.",
        },
        {
          question: "Pizzeria Fejza è vicino a Kamëz e Bathore?",
          answer:
            "Sì, la pizzeria si trova a Bathore, Kamëz, comoda per chi cerca pizza a Bathore o Kamëz.",
        },
        {
          question: "Pizzeria Fejza serve panini?",
          answer:
            "Sì, il menu include panini con impasto pizza, come classico, piccante, tonno, 4 formaggi, vegetariano e speciale.",
        },
        {
          question: "Quali sono gli orari di apertura?",
          answer:
            "Pizzeria Fejza è aperta dal lunedì al sabato, 08:00 - 20:00. La domenica è chiusa.",
        },
        {
          question: "Pizzeria Fejza offre delivery gratuito?",
          answer:
            "Sì, la consegna è gratuita a Bathore e nelle zone molto vicine a Bathore. Non è un servizio generale per il centro di Kamëz, Paskuqan o zone lontane.",
        },
      ],
    },
    contact: {
      eyebrow: "Contatti",
      title: "Contattaci",
      text: "Contattaci per ordini, domande o indicazioni verso la pizzeria.",
      phone: "Telefono",
      phoneText: "Chiamaci per ordini o informazioni.",
      callNow: "Chiama Ora",
      whatsappText: "Scrivici o chiamaci direttamente per ordini o domande.",
      sendMessage: "Invia Messaggio",
      instagramText: "Guarda le foto delle nostre pizze e i momenti dei clienti.",
      followUs: "Seguici",
      chat: {
        label: "Risposte rapide",
        greeting: "Ciao! Come possiamo aiutarti? Scegli una domanda.",
        orderAnswer:
          "Chiamaci o scrivici su WhatsApp e dicci cosa desideri.",
        restart: "Ricomincia",
        questions: {
          order: "Voglio ordinare",
          where: "Dove siete?",
          hours: "Quando siete aperti?",
          delivery: "Fate consegne?",
        },
      },
      tiktokText: "Guarda i nostri video su TikTok.",
      openNow: "Aperto ora",
      closedNow: "Chiuso ora",
      facebookText: "Seguici per offerte speciali e ultime novità.",
      visitPage: "Visita Pagina",
      visitAddress: "Oppure vieni a trovarci a:",
      hours: "Lunedì - Sabato: 08:00 - 20:00. Domenica: chiuso",
    },
    footer: {
      aboutText:
        "Pizzeria Fejza - Pizza italiana autentica, fatta con amore e tradizione. Gusta i nostri migliori sapori!",
      quickLinks: "Link Rapidi",
      contact: "Contatti",
      faq: "FAQ",
      specialties: "Le Nostre Specialità",
      specialtyItems: [
        "Pizza Margherita",
        "Pizza con Prosciutto",
        "Pizza Piccante",
        "Pizza Speciale Fejza",
      ],
      rights: "Tutti i diritti riservati.",
      developed: "Sviluppato da EEFinity Tech",
    },
    game: {
      metaTitle: "Gioco Pizza | Pizzeria Fejza",
      metaDescription:
        "Gioca al gioco di Pizzeria Fejza, salva il punteggio e guarda la classifica pubblica.",
      title: "Prendi gli Ingredienti della Pizza",
      description:
        "Trascina la scatola della pizza e prendi ingredienti freschi. Evita quelli rovinati.",
      score: "Punti",
      offline: "Il gioco è attualmente chiuso.",
      mobileOnly: "Questo gioco può essere giocato solo su telefono o tablet.",
      gameOver: "Fine partita",
      ready: "Pronto",
      points: "punti",
      playAgain: "Gioca ancora",
      start: "Inizia",
      firstPrize: "1º posto",
      secondPrize: "2º posto",
      thirdPrize: "3º posto",
      prizes: {
        first: "Pizza grande gratis",
        second: "Pizza media gratis",
        third: "Pizza piccola gratis",
      },
      pause: "Metti in pausa",
      paused: "Gioco in pausa",
      resume: "Riprendi",
      leave: "Esci",
      soundOn: "Attiva audio",
      soundOff: "Disattiva audio",
      combo: "Serie",
      comboHint: "Prendine 5 di fila per punti extra. Gli ingredienti nel cerchio dorato valgono doppio.",
      catchThese: "Prendi questi",
      avoidThese: "Evita questi",
      caught: "Ingredienti presi",
      bestCombo: "Serie più lunga",
      boxAlt: "Scatola della pizza",
      items: {
        cheese: "Formaggio",
        tomato: "Pomodoro",
        basil: "Basilico",
        mushroom: "Fungo",
        "bad-tomato": "Pomodoro marcio",
        "bad-mushroom": "Fungo avariato",
      },
      saveErrors: {
        offline:
          "Il gioco è attualmente chiuso.",
        invalidName:
          "Il nome deve avere tra 2 e 40 caratteri.",
        invalidPhone:
          "Il numero di telefono non è valido.",
        invalidScore:
          "Il punteggio non è valido.",
        invalidDuration:
          "La durata della partita non è valida.",
        submissionLimit:
          "Questo numero di telefono ha già inviato tutti i punteggi della settimana.",
        saveFailed:
          "Il punteggio non è stato ancora inviato. È salvato su questo dispositivo.",
      },
      leaderboard: "Classifica",
      top: "Top 20",
      loadingScores: "Caricamento punteggi...",
      noScores: "Nessun punteggio salvato.",
      playerTitle: "I tuoi dati",
      playerText: "Inserisci nome e telefono per giocare.",
      submitScore: "Invia punteggio",
      submitsLeft: (left: number, max: number) =>
        `Gioca quanto vuoi, ma puoi inviare solo ${max} punteggi a settimana. Te ne ${left === 1 ? "resta" : "restano"} ${left}.`,
      noSubmitsLeft: (max: number) =>
        `Hai inviato tutti i ${max} punteggi di questa settimana. Puoi continuare a giocare e inviarne altri da lunedì.`,
      privacyText: "Usiamo il telefono solo per contattarti se vinci.",
      back: "Indietro",
      retry: "Riprova",
      weeklyBest: "Il tuo record settimanale",
      name: "Nome",
      phone: "Telefono",
      saving: "Salvataggio...",
      savedTitle: "Punteggio salvato",
      atRank: "alla posizione",
      reviewTitle: "Cosa pensi di Pizzeria Fejza?",
      reviewText:
        "Condividi la tua opinione su Google. Ci vuole meno di un minuto.",
      close: "Chiudi",
      maybeLater: "Forse più tardi",
      leaveReview: "Lascia una recensione sincera",
    },
    gameBanner: {
      title: "Gioca al nostro gioco e vinci!",
      text: "Prendi gli ingredienti della pizza, accumula punti e vinci premi da Pizzeria Fejza.",
      cta: "Gioca ora",
      badge: "Divertimento per tutta la famiglia",
      screenAlt: "Schermata del gioco della pizza di Pizzeria Fejza",
    },
    gamePromo: {
      imageAlt: "Gioco della pizza di Pizzeria Fejza",
      eyebrow: "Gioco Pizza",
      title: "Gioca e vinci pizza gratis",
      text: "Prendi ingredienti freschi, evita quelli rovinati e salva il punteggio nella classifica settimanale.",
      firstPrize: "1º posto: pizza grande gratis",
      secondPrize: "2º posto: pizza media gratis",
      thirdPrize: "3º posto: pizza piccola gratis",
      cta: "Gioca ora",
    },
    meta: {
      homeTitle: "Pizzeria Fejza | Pizza Italiana Autentica",
      homeDescription:
        "Gusta la pizza italiana autentica preparata con ingredienti freschi e ricette tradizionali.",
      menuTitle: "Menu | Pizzeria Fejza",
      menuDescription:
        "Scopri il menu completo di Pizzeria Fejza con pizze e panini freschi.",
      contactTitle: "Contatti | Pizzeria Fejza",
      contactDescription:
        "Contatta Pizzeria Fejza per ordini, domande, social e indicazioni.",
      faqTitle: "FAQ | Pizzeria Fejza",
      faqDescription:
        "Domande frequenti su Pizzeria Fejza: posizione a Bathore, ordini, delivery gratuito vicino a Bathore, menu e orari.",
    },
  },
} as const;

export const getDictionary = (locale: Locale) => dictionaries[locale];
