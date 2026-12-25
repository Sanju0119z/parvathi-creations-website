/* Early language engine: independent of gallery/CDN loading. */
(function () {
const pcTranslations = {
  en: { heroSlideName:"Thoughtfully Made, Beautifully Yours", heroSlideCategory:"Custom stitching & occasionwear", home:"Home", collection:"Collection", craft:"Our Craft", services:"Services", contact:"Contact", enquire:"Enquire", language:"🌐 Language", all:"All Designs", maggam:"Maggam Work", computer:"Computer Embroidery", blouse:"Blouse Designs", designerBlouses:"Designer Blouses", custom:"Custom Designs", designer:"Designer Wear", frocks:"Frocks", lehenga:"Designer Lehengas", bridal:"Wedding Wear", kids:"Kids Wear", saree:"Saree Tassels", search:"Search designs", sortNewest:"Newest first", sortOldest:"Oldest first", sortName:"Name A–Z", featured:"★ Featured only", sectionCollection:"01 — THE COLLECTION", sectionServices:"02 — OUR SERVICES", heroEyebrow:"PARVATHI CREATIONS · TELANGANA", heroTitle:"Tradition, tailored to you.", heroDescription:"Thoughtful stitching, intricate embroidery and occasionwear made with care — for the moments you want to remember.", explore:"Explore the collection", heroNote:"Made with care. Finished with love.", collectionEyebrow:"A LITTLE SOMETHING FOR EVERY OCCASION", collectionTitle:"Find your favourite.", collectionDescription:"From everyday elegance to wedding-day details, explore pieces inspired by your style.", photoDisclaimer:"Each custom order is discussed with you before stitching.", craftEyebrow:"THE BEAUTY IS IN THE DETAILS", craftTitle:"Made by hand. Made for you.", craftDescription:"From delicate threadwork to carefully finished blouses, we bring your ideas to life with patience, skill and a personal touch.", craftCta:"Let's create something together", servicesEyebrow:"WHAT WE DO", servicesTitle:"Every detail, considered.", servicesDescription:"Tell us what you have in mind. We'll help you find the right finish, fit and details for your occasion.", contactEyebrow:"YOUR IDEA, OUR CRAFT", contactTitle:"Have something in mind?", contactDescription:"Share your inspiration with us. Let's talk about your design.", whatsapp:"Chat with us on WhatsApp", footerStory:"Where every stitch tells a story.", instagramBrand:"Instagram – Parvathi Creations", instagramProfessional:"Instagram – Professional", facebook:"Facebook", youtube:"యూట్యూబ్", owner:"Owner login", visitBoutique:"Visit our boutique", mapDirections:"Get directions", welcomeTitle:"Choose your language", welcomeCopy:"Select the language you would like to use on this website.", welcomeNote:"You can change your language anytime from the top of the page.", footerCollection:"Collection", footerServices:"Services", footerContact:"Contact", call:"Call us", email:"Email us", footerCopyright:"Made with care.", galleryFilterLabel:"Filter designs by category", gallerySortLabel:"Sort designs", service1:"Maggam work & hand embroidery", service2:"Computer embroidery", service3:"Blouse stitching & custom designs", service4:"Bridal wear, lehengas & occasionwear", service5:"Frocks, kids wear & salwar stitching", service6:"Saree tassels & finishing" },
  te: { heroSlideName:"మీ కోసం శ్రద్ధగా రూపొందించిన డిజైన్లు", heroSlideCategory:"కస్టమ్ కుట్టు మరియు ప్రత్యేక దుస్తులు", home:"హోమ్", collection:"కలెక్షన్", craft:"మా కళ", services:"సేవలు", contact:"సంప్రదించండి", enquire:"విచారించండి", language:"🌐 భాష", all:"అన్ని డిజైన్లు", maggam:"మగ్గం వర్క్", computer:"కంప్యూటర్ ఎంబ్రాయిడరీ", blouse:"బ్లౌజ్ డిజైన్లు", designerBlouses:"డిజైనర్ బ్లౌజులు", custom:"కస్టమ్ డిజైన్లు", designer:"డిజైనర్ దుస్తులు", frocks:"ఫ్రాక్స్", lehenga:"డిజైనర్ లెహంగాలు", bridal:"పెళ్లి దుస్తులు", kids:"పిల్లల దుస్తులు", saree:"చీర టాసెల్స్", search:"డిజైన్లను వెతకండి", sortNewest:"కొత్తవి ముందు", sortOldest:"పాతవి ముందు", sortName:"పేరు ప్రకారం", featured:"★ ప్రత్యేక డిజైన్లు మాత్రమే", sectionCollection:"01 — కలెక్షన్", sectionServices:"02 — మా సేవలు", heroEyebrow:"పార్వతి క్రియేషన్స్ · తెలంగాణ", heroTitle:"మీ అభిరుచికి తగ్గ సంప్రదాయ శైలి.", heroDescription:"మీకు గుర్తుండిపోయే సందర్భాల కోసం శ్రద్ధగా కుట్టిన దుస్తులు, అందమైన ఎంబ్రాయిడరీ, ప్రత్యేక వేడుకల దుస్తులు.", explore:"కలెక్షన్ చూడండి", heroNote:"శ్రద్ధతో తయారు చేసి, ప్రేమతో పూర్తి చేస్తాం.", collectionEyebrow:"ప్రతి సందర్భానికీ ప్రత్యేకంగా", collectionTitle:"మీకు నచ్చిన డిజైన్‌ను ఎంచుకోండి.", collectionDescription:"రోజువారీ అందం నుంచి పెళ్లి వేడుకల దుస్తుల వరకు, మీ శైలికి సరిపోయే డిజైన్లను చూడండి.", photoDisclaimer:"కుట్టు ప్రారంభించే ముందు ప్రతి కస్టమ్ ఆర్డర్ గురించి మీతో చర్చిస్తాం.", craftEyebrow:"వివరాల్లోనే అందం", craftTitle:"చేతితో తయారు చేసినవి. మీకోసమే.", craftDescription:"సున్నితమైన దారపు పనుల నుంచి చక్కగా పూర్తి చేసిన బ్లౌజ్‌ల వరకు, మీ ఆలోచనలకు రూపం ఇస్తాం.", craftCta:"మనిద్దరం కలిసి అందమైన డిజైన్ చేద్దాం", servicesEyebrow:"మా సేవలు", servicesTitle:"ప్రతి వివరానికీ ప్రత్యేక శ్రద్ధ.", servicesDescription:"మీకు కావలసిన డిజైన్‌ను చెప్పండి. సరైన ఫిట్, ఫినిషింగ్, వివరాలను ఎంచుకోవడంలో సహాయం చేస్తాం.", contactEyebrow:"మీ ఆలోచన — మా కళ", contactTitle:"మీ మనసులో ఏదైనా డిజైన్ ఉందా?", contactDescription:"మీకు నచ్చిన నమూనాను మాతో పంచుకోండి. మీ డిజైన్ గురించి మాట్లాడుకుందాం.", whatsapp:"వాట్సాప్‌లో మాట్లాడండి", footerStory:"ప్రతి కుట్టులో ఒక కథ ఉంటుంది.", instagramBrand:"ఇన్‌స్టాగ్రామ్ – పార్వతి క్రియేషన్స్", instagramProfessional:"ఇన్‌స్టాగ్రామ్ – ప్రొఫెషనల్", facebook:"ఫేస్‌బుక్", youtube:"యూట్యూబ్", owner:"యజమాని లాగిన్", visitBoutique:"మా బుటిక్‌ను సందర్శించండి", mapDirections:"దారి చూపించండి", welcomeTitle:"మీ భాషను ఎంచుకోండి", welcomeCopy:"ఈ వెబ్‌సైట్‌లో ఉపయోగించాలనుకునే భాషను ఎంచుకోండి.", welcomeNote:"పేజీ పైభాగంలో ఎప్పుడైనా భాషను మార్చుకోవచ్చు.", footerCollection:"కలెక్షన్", footerServices:"సేవలు", footerContact:"సంప్రదించండి", call:"కాల్ చేయండి", email:"ఈమెయిల్", footerCopyright:"శ్రద్ధతో రూపొందించాం.", galleryFilterLabel:"వర్గం ఆధారంగా డిజైన్లను వడపోసండి", gallerySortLabel:"డిజైన్లను క్రమబద్ధీకరించండి", service1:"మగ్గం వర్క్ మరియు చేతి ఎంబ్రాయిడరీ", service2:"కంప్యూటర్ ఎంబ్రాయిడరీ", service3:"బ్లౌజ్ కుట్టు మరియు కస్టమ్ డిజైన్లు", service4:"పెళ్లి దుస్తులు, లెహంగాలు మరియు ప్రత్యేక దుస్తులు", service5:"ఫ్రాక్స్, పిల్లల దుస్తులు మరియు సల్వార్ కుట్టు", service6:"చీర టాసెల్స్ మరియు ఫినిషింగ్" },
  hi: { heroSlideName:"आपके लिए प्यार से तैयार डिज़ाइन", heroSlideCategory:"कस्टम सिलाई और खास परिधान", home:"होम", collection:"कलेक्शन", craft:"हमारी कला", services:"सेवाएँ", contact:"संपर्क", enquire:"पूछताछ", language:"🌐 भाषा", all:"सभी डिज़ाइन", maggam:"मग्गम वर्क", computer:"कंप्यूटर कढ़ाई", blouse:"ब्लाउज़ डिज़ाइन", designerBlouses:"डिज़ाइनर ब्लाउज़", custom:"कस्टम डिज़ाइन", designer:"डिज़ाइनर वियर", frocks:"फ्रॉक", lehenga:"डिज़ाइनर लहंगे", bridal:"शादी के कपड़े", kids:"बच्चों के कपड़े", saree:"साड़ी टैसल", search:"डिज़ाइन खोजें", sortNewest:"नए पहले", sortOldest:"पुराने पहले", sortName:"नाम के अनुसार", featured:"★ केवल विशेष डिज़ाइन", sectionCollection:"01 — कलेक्शन", sectionServices:"02 — हमारी सेवाएँ", heroEyebrow:"पार्वती क्रिएशन्स · तेलंगाना", heroTitle:"आपकी पसंद के अनुसार परंपरा।", heroDescription:"यादगार पलों के लिए सावधानी से की गई सिलाई, बारीक कढ़ाई और खास अवसरों के कपड़े।", explore:"कलेक्शन देखें", heroNote:"सावधानी से बनाया, प्यार से पूरा किया।", collectionEyebrow:"हर अवसर के लिए कुछ खास", collectionTitle:"अपना पसंदीदा डिज़ाइन चुनें।", collectionDescription:"रोज़मर्रा की सुंदरता से लेकर शादी के खास कपड़ों तक, अपनी शैली से प्रेरित डिज़ाइन देखें।", photoDisclaimer:"सिलाई शुरू करने से पहले हर कस्टम ऑर्डर पर आपसे चर्चा की जाती है।", craftEyebrow:"खूबसूरती बारीकियों में है", craftTitle:"हाथों से बनाया। आपके लिए।", craftDescription:"नाज़ुक धागे के काम से लेकर अच्छी तरह तैयार ब्लाउज़ तक, हम आपके विचारों को आकार देते हैं।", craftCta:"आइए, मिलकर कुछ खास बनाएँ", servicesEyebrow:"हमारी सेवाएँ", servicesTitle:"हर बारीकी पर ध्यान।", servicesDescription:"अपनी पसंद बताएँ। हम सही फिट, फिनिश और अवसर के अनुसार विवरण चुनने में मदद करेंगे।", contactEyebrow:"आपका विचार, हमारी कला", contactTitle:"क्या आपके मन में कोई डिज़ाइन है?", contactDescription:"अपनी पसंद की तस्वीर या प्रेरणा साझा करें। आइए, आपके डिज़ाइन पर बात करें।", whatsapp:"व्हाट्सऐप पर बात करें", footerStory:"हर सिलाई एक कहानी कहती है।", instagramBrand:"इंस्टाग्राम – पार्वती क्रिएशन्स", instagramProfessional:"इंस्टाग्राम – प्रोफेशनल", facebook:"फ़ेसबुक", youtube:"यूट्यूब", owner:"मालिक लॉगिन", visitBoutique:"हमारे बुटीक आएँ", mapDirections:"रास्ता देखें", welcomeTitle:"अपनी भाषा चुनें", welcomeCopy:"इस वेबसाइट पर उपयोग करने के लिए अपनी पसंदीदा भाषा चुनें।", welcomeNote:"आप पेज के ऊपर से कभी भी भाषा बदल सकते हैं।", footerCollection:"कलेक्शन", footerServices:"सेवाएँ", footerContact:"संपर्क", call:"कॉल करें", email:"ईमेल", footerCopyright:"प्यार और सावधानी से बनाया गया।", galleryFilterLabel:"श्रेणी के अनुसार डिज़ाइन फ़िल्टर करें", gallerySortLabel:"डिज़ाइन क्रमबद्ध करें", service1:"मग्गम वर्क और हाथ की कढ़ाई", service2:"कंप्यूटर कढ़ाई", service3:"ब्लाउज़ सिलाई और कस्टम डिज़ाइन", service4:"शादी के कपड़े, लहंगे और खास परिधान", service5:"फ्रॉक, बच्चों के कपड़े और सलवार सिलाई", service6:"साड़ी टैसल और फिनिशिंग" }
};

const pcRichHeadingHtml = {
  en: {
    heroTitle: "Tradition, tailored<br>to <em>you.</em>",
    collectionTitle: "Find your <em>favourite.</em>",
    craftTitle: "Made by hand.<br>Made for <em>you.</em>",
    servicesTitle: "Every detail,<br><em>considered.</em>",
    contactTitle: "Have something<br><em>in mind?</em>"
  },
  te: {
    heroTitle: "మీ అభిరుచికి తగ్గ<br><em>సంప్రదాయ శైలి.</em>",
    collectionTitle: "మీకు నచ్చిన <em>డిజైన్‌ను ఎంచుకోండి.</em>",
    craftTitle: "చేతితో తయారు చేసినవి.<br><em>మీకోసమే.</em>",
    servicesTitle: "ప్రతి వివరానికీ<br><em>ప్రత్యేక శ్రద్ధ.</em>",
    contactTitle: "మీ మనసులో ఏదైనా<br><em>డిజైన్ ఉందా?</em>"
  },
  hi: {
    heroTitle: "आपकी पसंद के अनुसार<br><em>परंपरा।</em>",
    collectionTitle: "अपना <em>पसंदीदा डिज़ाइन चुनें।</em>",
    craftTitle: "हाथों से बनाया।<br><em>आपके लिए।</em>",
    servicesTitle: "हर बारीकी पर<br><em>ध्यान।</em>",
    contactTitle: "क्या आपके मन में<br><em>कोई डिज़ाइन है?</em>"
  }
};

const pcStaticTranslations = [
  [".hero-slide-name","heroSlideName"],[".hero-slide-category","heroSlideCategory"],[".hero-copy .eyebrow","heroEyebrow"],[".hero-copy h1","heroTitle"],[".hero-description","heroDescription"],[".hero-copy .button-dark span:first-child","explore"],[".hero-note","heroNote"],
  [".collection .section-topline .eyebrow","collectionEyebrow"],[".collection .section-index","sectionCollection"],[".services .section-index","sectionServices"],[".collection .section-heading-row h2","collectionTitle"],[".collection .section-heading-row > p","collectionDescription"],[".photo-disclaimer","photoDisclaimer"],
  [".craft-copy .eyebrow","craftEyebrow"],[".craft-copy h2","craftTitle"],[".craft-copy > p:not(.eyebrow)","craftDescription"],
  [".services .section-topline .eyebrow","servicesEyebrow"],[".services-heading h2","servicesTitle"],[".services-heading > p","servicesDescription"],
  [".contact-band .eyebrow","contactEyebrow"],[".contact-band h2","contactTitle"],[".contact-band > p:not(.eyebrow)","contactDescription"],[".contact-band .button span:first-child","whatsapp"],
  [".site-footer > p","footerStory"],[".service-list > div:nth-child(1) h3","service1"],[".service-list > div:nth-child(2) h3","service2"],[".service-list > div:nth-child(3) h3","service3"],[".service-list > div:nth-child(4) h3","service4"],[".service-list > div:nth-child(5) h3","service5"],[".service-list > div:nth-child(6) h3","service6"]
];

window.changeLanguage = function (language) {
  if (!Object.prototype.hasOwnProperty.call(pcTranslations, language)) language = "en";
  const t = pcTranslations[language];
  try { localStorage.setItem("parvathiLanguage", language); } catch (error) {}
  const welcome = document.getElementById("languageWelcome");
  if (welcome) welcome.hidden = true;
  document.documentElement.lang = language;
  document.documentElement.setAttribute("data-language", language);
  const selector = document.getElementById("languageSelect");
  if (selector && selector.value !== language) selector.value = language;

  document.querySelectorAll("[data-en]").forEach(function (element) {
    const translated = element.getAttribute("data-" + language);
    const fallback = element.getAttribute("data-en");
    // Translation attributes contain customer-facing text, not executable markup.
    // Use textContent so a translated label cannot remove icons or inject HTML.
    if (translated !== null) element.textContent = translated;
    else if (fallback !== null) element.textContent = fallback;
  });

  const navKeys = ["home", "collection", "craft", "services", "contact"];
  document.querySelectorAll(".main-nav a").forEach(function (element, index) {
    if (navKeys[index]) element.textContent = t[navKeys[index]];
  });
  const enquire = document.querySelector(".header-cta");
  if (enquire) enquire.innerHTML = t.enquire + " <span>↗</span>";

  pcStaticTranslations.forEach(function (pair) {
    const element = document.querySelector(pair[0]);
    if (element && t[pair[1]]) {
      if (pair[1] === "heroNote") {
        const star = element.querySelector(".tiny-star");
        element.textContent = t[pair[1]];
        if (star) element.prepend(star);
      } else if (pair[1] === "heroTitle" || pair[1] === "collectionTitle" || pair[1] === "craftTitle" || pair[1] === "servicesTitle" || pair[1] === "contactTitle") {
        const richHeading = pcRichHeadingHtml[language] && pcRichHeadingHtml[language][pair[1]];
        element.innerHTML = richHeading || t[pair[1]];
      } else {
        const child = element.querySelector("span");
        if (child && ["explore","craftCta","whatsapp"].includes(pair[1])) child.textContent = t[pair[1]];
        else element.textContent = t[pair[1]];
      }
    }
  });

  const contactWhatsApp = document.querySelector(".contact-band .button-light");
  if (contactWhatsApp) {
    const messages = {
      en: "Hello Parvathi Creations, I'd like to enquire about a custom order.",
      te: "నమస్కారం పార్వతి క్రియేషన్స్, కస్టమ్ ఆర్డర్ గురించి వివరాలు కావాలి.",
      hi: "नमस्ते पार्वती क्रिएशन्स, मैं कस्टम ऑर्डर के बारे में पूछताछ करना चाहता/चाहती हूँ।"
    };
    contactWhatsApp.href = "https://wa.me/919550766784?text=" + encodeURIComponent(messages[language] || messages.en);
  }

  const heroSlider = document.getElementById("heroSlider");
  if (heroSlider) heroSlider.setAttribute("aria-label", language === "te" ? "పార్వతి క్రియేషన్స్ ప్రత్యేక డిజైన్లు" : language === "hi" ? "पार्वती क्रिएशन्स के खास डिज़ाइन" : "Parvathi Creations featured designs");
  const heroLink = document.querySelector(".hero-slide-link");
  if (heroLink) heroLink.setAttribute("aria-label", language === "te" ? "ఈ డిజైన్‌ను కలెక్షన్‌లో చూడండి" : language === "hi" ? "इस डिज़ाइन को कलेक्शन में देखें" : "Explore this design in the collection");
  const heroPrev = document.getElementById("heroSlidePrev");
  const heroNext = document.getElementById("heroSlideNext");
  const heroDots = document.getElementById("heroSlideDots");
  if (heroPrev) heroPrev.setAttribute("aria-label", language === "te" ? "మునుపటి డిజైన్" : language === "hi" ? "पिछला डिज़ाइन" : "Previous design");
  if (heroNext) heroNext.setAttribute("aria-label", language === "te" ? "తదుపరి డిజైన్" : language === "hi" ? "अगला डिज़ाइन" : "Next design");
  if (heroDots) heroDots.setAttribute("aria-label", language === "te" ? "ప్రత్యేక డిజైన్‌ను ఎంచుకోండి" : language === "hi" ? "खास डिज़ाइन चुनें" : "Choose featured design");
  const logoImages = document.querySelectorAll(".brand img, .footer-brand img");
  logoImages.forEach(function (img) { img.alt = language === "te" ? "పార్వతి క్రియేషన్స్ లోగో" : language === "hi" ? "पार्वती क्रिएशन्स लोगो" : "Parvathi Creations logo"; });
  const heroImage = document.getElementById("heroSlideImage");
  if (heroImage && !heroImage.dataset.designId) heroImage.alt = language === "te" ? "పార్వతి క్రియేషన్స్ బుటిక్ డిజైన్" : language === "hi" ? "पार्वती क्रिएशन्स बुटीक डिज़ाइन" : "Parvathi Creations boutique design";
  const skipLink = document.querySelector(".skip-link");
  if (skipLink) skipLink.textContent = language === "te" ? "విషయానికి వెళ్లండి" : language === "hi" ? "मुख्य सामग्री पर जाएँ" : "Skip to content";
  const label = document.querySelector('label[for="languageSelect"]');
  if (label) label.textContent = t.language;
  const welcomeTitle = document.getElementById("languageWelcomeTitle");
  if (welcomeTitle) welcomeTitle.textContent = t.welcomeTitle;
  const welcomeCopy = document.querySelector(".language-welcome-copy");
  if (welcomeCopy) welcomeCopy.textContent = t.welcomeCopy;
  const footerCopyright = document.querySelector(".site-footer small");
  if (footerCopyright) footerCopyright.innerHTML = "© <span id=\"year\">" + new Date().getFullYear() + "</span> Parvathi Creations. " + t.footerCopyright;
  const galleryFilters = document.getElementById("galleryFilters");
  if (galleryFilters) galleryFilters.setAttribute("aria-label", t.galleryFilterLabel);
  const gallerySortControl = document.getElementById("gallerySort");
  if (gallerySortControl) gallerySortControl.setAttribute("aria-label", t.gallerySortLabel);
  const welcomeNote = document.querySelector(".language-welcome-note");
  if (welcomeNote) welcomeNote.textContent = t.welcomeNote;
  const locationTitle = document.getElementById("footerLocationTitle");
  if (locationTitle) locationTitle.textContent = t.visitBoutique;
  const mapFrame = document.querySelector(".footer-map-frame iframe");
  if (mapFrame) mapFrame.title = language === "te" ? "పార్వతి క్రియేషన్స్ సమీపంలోని అబ్దుల్లాపూర్‌మెట్ మ్యాప్" : language === "hi" ? "पार्वती क्रिएशन्स के पास अब्दुल्लापुरमेट का नक्शा" : "Map of Abdullahpurmet, Hyderabad near Parvathi Creations";
  document.querySelectorAll(".footer-map-directions").forEach(function (link) {
    link.setAttribute("aria-label", t.mapDirections);
  });
  const footerCall = document.querySelector('.footer-links a[href^="tel:"]');
  if (footerCall) {
    footerCall.textContent = t.call;
    footerCall.setAttribute("aria-label", t.call);
  }
  const footerEmail = document.querySelector('.footer-links a[href^="mailto:"]');
  if (footerEmail) {
    footerEmail.textContent = t.email;
    footerEmail.setAttribute("aria-label", t.email);
  }
  const footerSocialLinks = [
    ['a[href="https://www.instagram.com/parvathicreations8/"]', t.instagramBrand],
    ['a[href="https://www.instagram.com/parvathichilakala/"]', t.instagramProfessional]
  ];
  footerSocialLinks.forEach(function (pair) {
    const link = document.querySelector(".footer-links " + pair[0]);
    if (link) link.textContent = pair[1] + " ↗";
  });
  const nav = document.querySelector(".main-nav");
  if (nav) nav.setAttribute("aria-label", language === "te" ? "ప్రధాన నావిగేషన్" : language === "hi" ? "मुख्य नेविगेशन" : "Main navigation");

  // Keep customer-facing accessibility text in the same language as visible content.
  const brandLink = document.querySelector(".brand");
  if (brandLink) brandLink.setAttribute("aria-label", language === "te" ? "పార్వతి క్రియేషన్స్ హోమ్" : language === "hi" ? "पार्वती क्रिएशन्स होम" : "Parvathi Creations home");
  const socialLabels = [
    ['a[href="https://www.instagram.com/parvathicreations8/"]', language === "te" ? "పార్వతి క్రియేషన్స్ ఇన్‌స్టాగ్రామ్" : language === "hi" ? "पार्वती क्रिएशन्स इंस्टाग्राम" : "Instagram – Parvathi Creations"],
    ['a[href="https://www.instagram.com/parvathichilakala/"]', language === "te" ? "ప్రొఫెషనల్ ఇన్‌స్టాగ్రామ్" : language === "hi" ? "प्रोफेशनल इंस्टाग्राम" : "Professional Instagram"]
  ];
  socialLabels.forEach(function (pair) {
    const link = document.querySelector(".footer-links " + pair[0]);
    if (link) link.setAttribute("aria-label", pair[1]);
  });
  const heroCount = document.getElementById("heroSlideCount");
  if (heroCount) heroCount.setAttribute("aria-label", language === "te" ? "ప్రత్యేక డిజైన్ల సంఖ్య" : language === "hi" ? "खास डिज़ाइनों की संख्या" : "Featured design count");
  const galleryStatus = document.getElementById("galleryStatus");
  if (galleryStatus) galleryStatus.setAttribute("aria-label", language === "te" ? "గ్యాలరీ స్థితి" : language === "hi" ? "गैलरी की स्थिति" : "Gallery status");
  const pageTitles = {
    en: "Parvathi Creations | Thoughtfully Made, Beautifully Yours",
    te: "పార్వతి క్రియేషన్స్ | మీ కోసం శ్రద్ధగా రూపొందించిన డిజైన్లు",
    hi: "पार्वती क्रिएशन्स | आपके लिए प्यार से तैयार डिज़ाइन"
  };
  document.title = pageTitles[language] || pageTitles.en;
  const descriptionMeta = document.querySelector('meta[name="description"]');
  if (descriptionMeta) {
    const descriptions = {
      en: "Parvathi Creations in Abdullahpurmet, Hyderabad, Telangana. Custom blouses, maggam work, embroidery, bridal wear, frocks and thoughtful tailoring.",
      te: "హైదరాబాద్‌లోని అబ్దుల్లాపూర్‌మెట్‌లో పార్వతి క్రియేషన్స్. కస్టమ్ బ్లౌజ్‌లు, మగ్గం వర్క్, ఎంబ్రాయిడరీ, పెళ్లి దుస్తులు మరియు టైలరింగ్.",
      hi: "हैदराबाद के अब्दुल्लापुरमेट में पार्वती क्रिएशन्स। कस्टम ब्लाउज़, मग्गम वर्क, कढ़ाई, शादी के कपड़े और सिलाई।"
    };
    descriptionMeta.setAttribute("content", descriptions[language] || descriptions.en);
  }
  // Translate footer links by destination, not by position. Call and Email appear before social links.
  const footerLinkTranslations = [
    ['a[href="#collection"]', t.footerCollection],
    ['a[href="#services"]', t.footerServices],
    ['a[href="#contact"]', t.footerContact],
    ['a[href^="tel:"]', t.call],
    ['a[href^="mailto:"]', t.email],
    ['a[href="https://www.instagram.com/parvathicreations8/"]', t.instagramBrand],
    ['a[href="https://www.instagram.com/parvathichilakala/"]', t.instagramProfessional],
    ['a[href*="youtube.com"]', t.youtube],
    ['a[href*="facebook.com"]', t.facebook],
    ['a[href="admin.html"]', t.owner]
  ];
  footerLinkTranslations.forEach(function (pair) {
    const element = document.querySelector(".footer-links " + pair[0]);
    if (!element || !pair[1]) return;
    const isExternalSocial = pair[0].includes("instagram.com") || pair[0].includes("youtube.com") || pair[0].includes("facebook.com");
    element.textContent = pair[1] + (isExternalSocial ? " ↗" : "");
  });

  const categoryLabels = {all:t.all,maggam:t.maggam,computer:t.computer,blouse:t.blouse,"designer-blouses":t.designerBlouses,designer:t.designer,frocks:t.frocks,lehenga:t.lehenga,bridal:t.bridal,kids:t.kids,saree:t.saree,custom:t.custom};
  document.querySelectorAll(".gallery-filters button[data-filter]").forEach(function (button) {
    const key = button.dataset.filter;
    if (categoryLabels[key]) button.textContent = categoryLabels[key];
  });
  const search = document.getElementById("gallerySearch");
  if (search) { search.placeholder = t.search; search.setAttribute("aria-label", t.search); }
  const sort = document.getElementById("gallerySort");
  if (sort && sort.options.length >= 3) {
    sort.options[0].textContent = t.sortNewest;
    sort.options[1].textContent = t.sortOldest;
    sort.options[2].textContent = t.sortName;
  }
  const featured = document.getElementById("galleryFeatured");
  if (featured) featured.textContent = t.featured;
  document.dispatchEvent(new Event("parvathi-language-changed"));
};

function applySavedLanguageOrAsk() {
  let saved = null;
  try { saved = localStorage.getItem("parvathiLanguage"); } catch (error) {}
  if (saved && Object.prototype.hasOwnProperty.call(pcTranslations, saved)) {
    window.changeLanguage(saved);
  } else {
    const welcome = document.getElementById("languageWelcome");
    if (welcome) {
      welcome.hidden = false;
      const firstChoice = welcome.querySelector("button");
      if (firstChoice) firstChoice.focus();
    }
  }
}

window.addEventListener("pageshow", applySavedLanguageOrAsk);

function initSavedLanguage() { applySavedLanguageOrAsk(); }

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSavedLanguage, { once: true });
} else {
  initSavedLanguage();
}


})();
