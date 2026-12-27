(() => {
  "use strict";

  /* ---------- Configuration ---------- */
  const SUPABASE_URL = "https://ydhqjkyzbbooolaugydk.supabase.co";
  const SUPABASE_KEY = "sb_publishable_uAy9Zv6zXK_cVFFGJfOxKQ_I1aRhJMs"; // public (publishable) key by design; access is controlled by RLS
  const WHATSAPP_NUMBER = "919550766784";
  const LIKES_KEY = "parvathi-creations-liked-designs";
  const RECENT_KEY = "parvathi-creations-recently-viewed";
  const INTEREST_TABLE = "design_interactions";

  /* Customer-facing text lives in one place so it can be translated later. */
  const TEXT = {
    all: "All Designs",
    loading: "Loading designs\u2026",
    errorTitle: "We couldn\u2019t load the designs right now.",
    errorHelp: "Please check your connection and try again.",
    retry: "Try again",
    emptyTitle: "Our design gallery is being updated.",
    emptyHelp: "New designs will appear here soon. In the meantime, message us on WhatsApp to see our latest work.",
    noMatchTitle: "No designs match your choices.",
    noMatchHelp: "Try another category or search, or clear the filters.",
    clearFilters: "Clear filters",
    featured: "\u2605 Featured",
    featuredOnly: "\u2605 Featured only",
    searchLabel: "Search designs",
    searchPlaceholder: "Search designs\u2026",
    sortLabel: "Sort designs",
    sortNewest: "Newest first",
    sortOldest: "Oldest first",
    sortName: "Name A\u2013Z",
    photoUnavailable: "Photo unavailable",
    like: "\u2661 I Like This Design",
    liked: "\u2665 Liked",
    enquire: "Enquire on WhatsApp",
    contactUnavailable: "The WhatsApp contact number is not available right now.",
    showing: (n, total) => "Showing " + n + " of " + total + " design" + (total === 1 ? "" : "s")
  };

  /* Gallery status and count text follows the same language selector as the rest of the site. */
  const galleryTextByLanguage = {
    en: {all:"All Designs",loading:"Loading designs…",errorTitle:"We couldn't load the designs right now.",errorHelp:"Please check your connection and try again.",retry:"Try again",emptyTitle:"Our design gallery is being updated.",emptyHelp:"New designs will appear here soon. In the meantime, message us on WhatsApp to see our latest work.",noMatchTitle:"No designs match your choices.",noMatchHelp:"Try another category or search, or clear the filters.",clearFilters:"Clear filters",photoUnavailable:"Photo unavailable",showing:(n,total)=>"Showing "+n+" of "+total+" design"+(total===1?"":"s"),featured:"★ Featured",featuredOnly:"★ Featured only",searchLabel:"Search designs",searchPlaceholder:"Search designs…",sortLabel:"Sort designs",sortNewest:"Newest first",sortOldest:"Oldest first",sortName:"Name A–Z",like:"♡ I Like This Design",liked:"♥ Liked",enquire:"Enquire on WhatsApp",contactUnavailable:"The WhatsApp contact number is not available right now."},
    te: {all:"అన్ని డిజైన్లు",loading:"డిజైన్లు లోడ్ అవుతున్నాయి…",errorTitle:"ప్రస్తుతం డిజైన్లను లోడ్ చేయలేకపోయాం.",errorHelp:"ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",retry:"మళ్లీ ప్రయత్నించండి",emptyTitle:"మా డిజైన్ గ్యాలరీ నవీకరించబడుతోంది.",emptyHelp:"కొత్త డిజైన్లు త్వరలో కనిపిస్తాయి. అప్పటివరకు మా తాజా పనిని చూడటానికి వాట్సాప్‌లో సందేశం పంపండి.",noMatchTitle:"మీ ఎంపికలకు సరిపోయే డిజైన్లు లేవు.",noMatchHelp:"మరొక వర్గం లేదా శోధనను ప్రయత్నించండి, లేదా ఫిల్టర్లను తొలగించండి.",clearFilters:"ఫిల్టర్లను తొలగించండి",photoUnavailable:"ఫోటో అందుబాటులో లేదు",showing:(n,total)=>total+" డిజైన్లలో "+n+" చూపిస్తున్నాం",featured:"★ ప్రత్యేక డిజైన్",featuredOnly:"★ ప్రత్యేక డిజైన్లు మాత్రమే",searchLabel:"డిజైన్లను వెతకండి",searchPlaceholder:"డిజైన్లను వెతకండి…",sortLabel:"డిజైన్లను క్రమబద్ధీకరించండి",sortNewest:"కొత్తవి ముందు",sortOldest:"పాతవి ముందు",sortName:"పేరు ప్రకారం",like:"♡ ఈ డిజైన్ నాకు నచ్చింది",liked:"♥ నచ్చింది",enquire:"వాట్సాప్‌లో వివరాలు అడగండి",contactUnavailable:"ప్రస్తుతం వాట్సాప్ నంబర్ అందుబాటులో లేదు."},
    hi: {all:"सभी डिज़ाइन",loading:"डिज़ाइन लोड हो रहे हैं…",errorTitle:"अभी डिज़ाइन लोड नहीं हो सके।",errorHelp:"अपना इंटरनेट कनेक्शन जाँचें और फिर कोशिश करें।",retry:"फिर कोशिश करें",emptyTitle:"हमारी डिज़ाइन गैलरी अपडेट हो रही है।",emptyHelp:"नए डिज़ाइन जल्द दिखाई देंगे। तब तक हमारा नया काम देखने के लिए WhatsApp पर संदेश भेजें।",noMatchTitle:"आपकी पसंद से मेल खाने वाले डिज़ाइन नहीं मिले।",noMatchHelp:"दूसरी श्रेणी या खोज आज़माएँ, या फ़िल्टर हटाएँ।",clearFilters:"फ़िल्टर हटाएँ",photoUnavailable:"फ़ोटो उपलब्ध नहीं है",showing:(n,total)=>total+" डिज़ाइन में से "+n+" दिखाए जा रहे हैं",featured:"★ खास डिज़ाइन",featuredOnly:"★ केवल खास डिज़ाइन",searchLabel:"डिज़ाइन खोजें",searchPlaceholder:"डिज़ाइन खोजें…",sortLabel:"डिज़ाइन क्रमबद्ध करें",sortNewest:"नए पहले",sortOldest:"पुराने पहले",sortName:"नाम के अनुसार",like:"♡ मुझे यह डिज़ाइन पसंद है",liked:"♥ पसंद आया",enquire:"WhatsApp पर पूछताछ करें",contactUnavailable:"अभी WhatsApp नंबर उपलब्ध नहीं है।"}
  };

  const galleryCategoryLabels = {
    en: {maggam:"Maggam Work",computer:"Computer Embroidery",blouse:"Blouse Designs","designer-blouses":"Designer Blouses",designer:"Designer Wear",frocks:"Frocks",lehenga:"Designer Lehengas",bridal:"Wedding Wear",kids:"Kids Wear",saree:"Sarees & Tassels",custom:"Custom Designs"},
    te: {maggam:"మగ్గం వర్క్",computer:"కంప్యూటర్ ఎంబ్రాయిడరీ",blouse:"బ్లౌజ్ డిజైన్లు","designer-blouses":"డిజైనర్ బ్లౌజులు",designer:"డిజైనర్ దుస్తులు",frocks:"ఫ్రాక్స్",lehenga:"డిజైనర్ లెహంగాలు",bridal:"పెళ్లి దుస్తులు",kids:"పిల్లల దుస్తులు",saree:"చీరలు మరియు టాసెల్స్",custom:"కస్టమ్ డిజైన్లు"},
    hi: {maggam:"मग्गम वर्क",computer:"कंप्यूटर कढ़ाई",blouse:"ब्लाउज़ डिज़ाइन","designer-blouses":"डिज़ाइनर ब्लाउज़",designer:"डिज़ाइनर परिधान",frocks:"फ्रॉक",lehenga:"डिज़ाइनर लहंगे",bridal:"शादी के कपड़े",kids:"बच्चों के कपड़े",saree:"साड़ी और टैसल",custom:"कस्टम डिज़ाइन"}
  };

  function applyGalleryLanguage(language) {
    const translated = galleryTextByLanguage[language] || galleryTextByLanguage.en;
    Object.keys(translated).forEach(key => { TEXT[key] = translated[key]; });
    const labels = galleryCategoryLabels[language] || galleryCategoryLabels.en;
    if (el.filters) {
      el.filters.querySelectorAll("button[data-filter]").forEach(button => {
        const key = button.dataset.filter;
        if (key === "all") button.textContent = translated.all || "All Designs";
        else if (labels[key]) button.textContent = labels[key];
      });
    }
  }

  const cats = window.PCCategories || (function () {
    /* Keep the gallery usable if categories.js is blocked by a CDN/network hiccup. */
    const list = [
      { key: "maggam", label: "Maggam Work", aliases: ["maggam", "maggam work", "thread work", "hand embroidery"] },
      { key: "computer", label: "Computer Embroidery", aliases: ["computer", "computer work", "computer embroidery", "computerized embroidery", "machine embroidery"] },
      { key: "blouse", label: "Blouse Designs", aliases: ["blouse", "blouses", "blouse designs"] },
      { key: "designer-blouses", label: "Designer Blouses", aliases: ["designer blouse", "designer blouses"] },
      { key: "designer", label: "Designer Wear", aliases: ["designer", "designer wear", "designerwear"] },
      { key: "frocks", label: "Frocks", aliases: ["frock", "frocks", "kids frock", "baby frock"] },
      { key: "lehenga", label: "Designer Lehengas", aliases: ["lehenga", "lehengas", "designer lehengas"] },
      { key: "bridal", label: "Wedding Wear", aliases: ["bridal", "bridal wear", "wedding", "wedding wear", "wedding dresses", "occasionwear"] },
      { key: "kids", label: "Kids Wear", aliases: ["kids", "kids wear", "children wear"] },
      { key: "saree", label: "Sarees & Tassels", aliases: ["saree", "sarees", "saree tassels", "tassels"] },
      { key: "custom", label: "Custom Designs", aliases: ["custom", "custom design", "custom designs", "tailoring", "salwar"] }
    ];
    const normalizeText = value => String(value == null ? "" : value).toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
    const aliasToKey = {};
    list.forEach(category => {
      aliasToKey[normalizeText(category.key)] = category.key;
      aliasToKey[normalizeText(category.label)] = category.key;
      category.aliases.forEach(alias => { aliasToKey[normalizeText(alias)] = category.key; });
    });
    return {
      list,
      UNCATEGORIZED: "uncategorized",
      normalizeText,
      keyFor: value => aliasToKey[normalizeText(value)] || "uncategorized",
      labelFor: key => (list.find(category => category.key === key) || {}).label || "Other",
      isKnownKey: key => list.some(category => category.key === key)
    };
  })();
  const state = { designs: [], category: "all", query: "", sort: "newest", featuredOnly: false, view: "all", status: "loading", offlineFallback: false };
  let loading = false;
  let heroSlideIndex = 0;
  let heroSlideTimer = null;
  let skeletonHandoffTimer = null;
  let heroSlides = [];
  const el = {};

  /* ---------- Data preparation ---------- */
  function cleanText(value) { return typeof value === "string" ? value.trim() : ""; }

  /* The database stores "featured" as text ("true"/"false"), so accept both a real boolean and that text. */
  function isFeatured(value) {
    return value === true || (typeof value === "string" && value.trim().toLowerCase() === "true");
  }

  function polishGalleryCopy(value, kind) {
    const text = cleanText(value);
    const normalised = text.replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    if (kind === "name" && /^Lehanga$/i.test(normalised)) return "Lehenga";
    const corrections = {
      "This elegantly stiched frock is perfectly fit for parties is gives you of an amazing look it has puff seleves with the knee length frock": "This elegantly stitched knee-length frock is perfect for parties. Its puff sleeves give it a lovely, stylish look.",
      "Can be stiched according to respective customer": "Can be stitched to each customer's measurements and preferences.",
      "#Stiching only Lavender Pearl Blouse Details✨ 💜Sleeve:Sheer puff organza style with scattered floral embroidery and wide embroidered cuffs. 💜Back:Deep U-cut,pearl border,dori tie-up with fabric latkans,lower button placket.": "#Stitching only. Lavender Pearl Blouse details: Sleeves: Sheer puff organza with scattered floral embroidery and wide embroidered cuffs. Back: Deep U-cut with a pearl border, dori tie-up with fabric latkans, and a lower button placket.",
      "Saree doal silk borrder leavy": "Saree with a dual-silk border and a rich, heavy look."
    };
    return corrections[normalised] || text;
  }

  function toDesign(row) {
    let savedImages = row && row.image_urls;
    if (typeof savedImages === "string") {
      try { savedImages = JSON.parse(savedImages); } catch (_) { savedImages = []; }
    }
    if (!Array.isArray(savedImages)) savedImages = [];
    const galleryImages = [...new Set(savedImages.map(cleanText).filter(url => /^https?:\/\//i.test(url)))];
    const storedCover = cleanText(row && row.image_url);
    const imageUrl = /^https?:\/\//i.test(storedCover) ? storedCover : (galleryImages[0] || "");
    if (imageUrl && !galleryImages.includes(imageUrl)) galleryImages.unshift(imageUrl);
    const name = polishGalleryCopy(row && row.name, "name");
    const categoryRaw = cleanText(row && row.category);
    const key = cats.keyFor(categoryRaw);
    return {
      id: row && row.id != null ? String(row.id) : imageUrl,
      name: name,
      categoryRaw: categoryRaw,
      categoryKey: key,
      categoryLabel: /^festival\s*banner$/i.test(categoryRaw) ? "Festival Greeting" : (key === cats.UNCATEGORIZED ? (categoryRaw || "Other") : cats.labelFor(key)),
      isFestivalBanner: /^festival\s*banner$/i.test(categoryRaw),
      description: polishGalleryCopy(row && row.description, "description"),
      code: cleanText(row && row.design_code),
      price: cleanText(row && row.price),
      imageUrl: imageUrl,
      galleryImages: galleryImages.length ? galleryImages : (imageUrl ? [imageUrl] : []),
      featured: !!row && isFeatured(row.featured),
      hidden: !!row && row.hidden === true,
      created: row && row.created_at ? (Date.parse(row.created_at) || 0) : 0,
      numericId: row && Number.isFinite(Number(row.id)) ? Number(row.id) : 0
    };
  }

  /* ---------- Filtering, searching and sorting (all combine) ---------- */
  function visibleDesigns() {
    const q = cats.normalizeText(state.query);
    const savedIds = readLikedDesigns();
    const recentIds = readRecentDesigns();
    const list = state.designs.filter(d => {
      if (state.view === "saved" && !savedIds.includes(d.id)) return false;
      if (state.view === "recent" && !recentIds.includes(d.id)) return false;
      if (state.category !== "all" && d.categoryKey !== state.category) return false;
      if (state.featuredOnly && !d.featured) return false;
      if (q) {
        const hay = cats.normalizeText([d.name, d.description, d.categoryLabel, d.code].join(" "));
        if (!hay.includes(q)) return false;
      }
      return true;
    });
    const byNewest = (a, b) => (b.created - a.created) || (b.numericId - a.numericId);
    if (state.sort === "oldest") list.sort((a, b) => -byNewest(a, b));
    else if (state.sort === "name") list.sort((a, b) => (a.name || "\uffff").localeCompare(b.name || "\uffff", undefined, { sensitivity: "base" }) || byNewest(a, b));
    else list.sort(byNewest);
    return list;
  }

  /* ---------- Favourites (stored only on this device) ---------- */
  function readLikedDesigns() {
    try {
      const value = JSON.parse(localStorage.getItem(LIKES_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }
  function writeLikedDesigns(list) {
    try { localStorage.setItem(LIKES_KEY, JSON.stringify(list)); } catch (_) {}
  }
  function readRecentDesigns() {
    try {
      const value = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
      return Array.isArray(value) ? value : [];
    } catch (_) { return []; }
  }
  function rememberRecentDesign(id) {
    const recent = readRecentDesigns().filter(value => value !== id);
    recent.unshift(id);
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(recent.slice(0, 12))); } catch (_) {}
  }
  async function trackInterest(eventType, design) {
    if (!design || !design.id) return;
    try {
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { error } = await client.from(INTEREST_TABLE).insert({
        event_type: eventType,
        design_id: String(design.id),
        design_code: design.code || null,
        design_name: (design.name || design.categoryLabel || "Design").slice(0, 160)
      });
      if (error) throw error;
    } catch (error) {
      // Analytics is optional until the interest table and its policies are installed.
      if (window.__PC_ANALYTICS_DEBUG__) console.debug("Customer-interest tracking is not configured yet.", error);
    }
  }

  async function openWhatsApp(design) {
    if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER)) { window.alert(TEXT.contactUnavailable); return; }
    trackInterest("enquiry", design);
    const popup = window.open("about:blank", "_blank");
    if (popup) popup.opener = null;
    const language = document.documentElement.lang || "en";
    const [translatedName, translatedCategory, translatedDescription] = await Promise.all([
      pcTranslateDesignTextAsync(design.name || design.categoryLabel, language, "name"),
      pcTranslateDesignTextAsync(design.categoryLabel, language, "category"),
      design.description ? pcTranslateDesignTextAsync(design.description, language, "description") : Promise.resolve("")
    ]);
    if ((document.documentElement.lang || "en") !== language) { if (popup && !popup.closed) popup.close(); return; }
    const messageText = {
      en: { message: "I'm interested in ", code: "Design code: ", price: "Price: ", description: "Details: ", details: "Please share more information.", image: "Image: " },
      te: { message: "నాకు ఈ డిజైన్ కావాలి: ", code: "డిజైన్ కోడ్: ", price: "ధర: ", description: "వివరాలు: ", details: "దయచేసి మరిన్ని వివరాలు పంపండి.", image: "చిత్రం: " },
      hi: { message: "मुझे यह डिज़ाइन पसंद है: ", code: "डिज़ाइन कोड: ", price: "कीमत: ", description: "विवरण: ", details: "कृपया अधिक जानकारी भेजें।", image: "तस्वीर: " }
    }[language] || {
      message: "I'm interested in ", code: "Design code: ", price: "Price: ", description: "Details: ", details: "Please share more information.", image: "Image: "
    };
    const parts = [messageText.message + translatedName + " (" + translatedCategory + ")."];
    if (design.code) parts.push(messageText.code + design.code + ".");
    if (design.price) parts.push(messageText.price + design.price);
    if (translatedDescription) parts.push(messageText.description + translatedDescription);
    parts.push(messageText.image + design.imageUrl);
    parts.push(messageText.details);
    const whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(parts.join(" "));
    if (popup && !popup.closed) popup.location.href = whatsappUrl;
    else window.location.href = whatsappUrl;
  }

  /* Retry transient image/CDN failures and fall back to another saved photo.
     This never changes or deletes the original Supabase records or files. */
  /* Load the original public photo directly. Avoid transformation endpoints
     that may be unavailable on a project and add a timeout before the source loads. */
  /* Prefer compact WebP derivatives, but fall back to each saved original
     immediately if that derivative fails. Never rewrite or replace stored photos. */
  function setImageWithRecovery(img, candidates, onFailure, width) {
    const originals = [...new Set((Array.isArray(candidates) ? candidates : [candidates])
      .filter(url => typeof url === "string" && url.trim()))];
    const urls = [];
    originals.forEach(original => {
      try {
        const parsed = new URL(original, document.baseURI);
        if (parsed.pathname.includes("/storage/v1/object/public/")) {
          parsed.pathname = parsed.pathname.replace("/storage/v1/object/public/", "/storage/v1/render/image/public/");
          parsed.searchParams.set("width", String(width || 700));
          parsed.searchParams.set("quality", "72");
          parsed.searchParams.set("resize", "contain");
          parsed.searchParams.set("format", "webp");
          urls.push(parsed.href);
        }
      } catch (_) {}
      urls.push(original);
    });
    let index = 0;
    function loadNext() {
      if (!urls[index]) {
        img.onerror = null;
        if (typeof onFailure === "function") onFailure();
        return;
      }
      img.src = urls[index++];
    }
    img.onerror = loadNext;
    loadNext();
  }
  /* ---------- Rendering ---------- */
  /* Translate uploaded design labels without changing the saved Supabase values. */
  function pcTranslateDesignText(value, language, kind) {
    const original = typeof value === "string" ? value.trim() : "";
    if (!original || language === "en") return original;
    // Exact translations for the designs currently published in the gallery.
    // Normalisation removes invisible zero-width characters and formatting differences from database text.
    const normalisedOriginal = original.replace(/[\u200B-\u200D\uFEFF]/g, "").replace(/\s+/g, " ").trim();
    const publishedDesignTranslations = {
      te: {
        "Long frock":"పొడవాటి ఫ్రాక్",
        "Knee length frock":"మోకాలి పొడవు ఫ్రాక్",
        "White long Dress":"తెల్లని పొడవాటి డ్రెస్",
        "Happy dasara":"దసరా శుభాకాంక్షలు",
        "Lehenga":"లెహంగా",
        "Maggam":"మగ్గం వర్క్",
        "Sweetheart Blouse":"హార్ట్ నెక్ బ్లౌజ్",
        "Cutwork scallop blouse":"కట్‌వర్క్ స్కాలోప్ బ్లౌజ్",
        "Multicolour saree":"బహుళ రంగుల చీర",
        "This silhouette is an Anarkali-style Gown Suit, a traditional South Asian attire known for its flared, floor-length umbrella cut paired with a simple neck line and matching dupatta. Style & Model Breakdown Neckline & Bodice: Features a clean scoop neck (wide U-shaped neckline) paired with a fitted chest region. Sleeve Design: Long, full-length fitted sleeves that create a streamlined aesthetic. Cut & Flare: High-waisted waistline featuring tight gathering that transitions into a wide, floor-length A-line flare (Umbrella cut). Fabric & Details: Crafted with a subtle, all-over tonal floral embroidery pattern, paired with a lightweight sheer dupatta wrapped neatly around the neck.":"ఈ డిజైన్ అనార్కలి శైలి గౌన్ సూట్. దక్షిణాసియా సంప్రదాయ దుస్తులైన ఇందులో, నేలవరకు వచ్చే గొడుగు ఆకారపు ఫ్లేర్‌తో పాటు సరళమైన మెడ డిజైన్ మరియు మ్యాచింగ్ దుపట్టా ఉంటాయి. డిజైన్ వివరాలు: మెడ మరియు పైభాగం: వెడల్పైన U ఆకారపు స్కూప్ నెక్‌తో పాటు శరీరానికి సరిపోయే ఫిట్. చేతుల డిజైన్: చక్కని ఆకృతిని ఇచ్చే పూర్తి పొడవైన ఫిట్ స్లీవ్స్. కట్ మరియు ఫ్లేర్: నడుము వద్ద గ్యాదరింగ్‌తో మొదలై, కిందికి విస్తరించే వెడల్పైన A-లైన్ గొడుగు కట్. వస్త్రం మరియు వివరాలు: మొత్తం మీద సున్నితమైన ఒకే టోన్ పూల ఎంబ్రాయిడరీ, మెడ చుట్టూ చక్కగా చుట్టిన తేలికపాటి పారదర్శక దుపట్టా.",
        "This elegantly stitched knee-length frock is perfect for parties. Its puff sleeves give it a lovely, stylish look.":"పార్టీలకు చక్కగా సరిపోయే అందమైన మోకాలి పొడవు ఫ్రాక్ ఇది. పఫ్ స్లీవ్స్ ఈ ఫ్రాక్‌కు మరింత ఆకర్షణీయమైన రూపాన్ని ఇస్తాయి.",
        "Customer must bring the fabric. • Overall Silhouette: Floor-Length Anarkali Gown / Kali-Cut Long Frock • Front Neckline: Sweetheart Neck with Sheer Illusion Yoke & Chinese Collar (Mandarin Collar) • Front Cutout Detail: Boat-Keyhole / Front Cutout Neckline • Back Neckline: Sheer Illusion Yoke with Teardrop Keyhole Back • Sleeves: Elbow-Length Plain Sleeves with Zari/Gota Border":"వస్త్రాన్ని కస్టమరే తీసుకురావాలి. • మొత్తం డిజైన్: నేలవరకు ఉండే అనార్కలి గౌన్ / కాళీ-కట్ పొడవాటి ఫ్రాక్ • ముందు మెడ డిజైన్: స్వీట్‌హార్ట్ నెక్‌తో పారదర్శక ఇల్యూషన్ యోక్ మరియు చైనీస్ (మందారిన్) కాలర్ • ముందు కట్ డిజైన్: బోట్-కీహోల్ ఆకారపు ఓపెనింగ్ • వెనుక మెడ డిజైన్: పారదర్శక యోక్‌తో కన్నీటి చుక్క ఆకారపు కీహోల్ • చేతులు: జరీ/గోటా అంచుతో మోచేతి వరకు ఉండే సాదా స్లీవ్స్",
        "Can be stitched to each customer's measurements and preferences.":"ప్రతి కస్టమర్ అభిరుచి మరియు కొలతలకు అనుగుణంగా కుట్టించవచ్చు.",
        "Seasonal homepage greeting":"పండుగ సందర్భంగా హోమ్‌పేజీలో చూపించే శుభాకాంక్షల సందేశం.",
        "#Stitching only. Lavender Pearl Blouse details: Sleeves: Sheer puff organza with scattered floral embroidery and wide embroidered cuffs. Back: Deep U-cut with a pearl border, dori tie-up with fabric latkans, and a lower button placket.":"కుట్టు మాత్రమే. లావెండర్ పెర్ల్ బ్లౌజ్ వివరాలు: చేతులు: అక్కడక్కడా పూల ఎంబ్రాయిడరీతో పారదర్శక ఆర్గన్జా పఫ్ స్లీవ్స్, వెడల్పైన ఎంబ్రాయిడరీ కఫ్స్. వెనుక భాగం: లోతైన U-కట్, ముత్యాల అంచు, దోరీ టై-అప్‌తో పాటు ఫాబ్రిక్ లట్కన్స్, కింద బటన్ల పట్టీ.",
        "Customized according to measurements Design: Pastel yellow designer blouse with colorful floral embroidery. Neckline: Square neck with a scalloped border in the front, and a deep cut with gold dori and beaded tassels in the back. Finishing: Neat scalloped borders on the neckline, back, and sleeves. Sleeves: Elbow-length sleeves with matching floral threadwork and scalloped hems.":"కొలతలకు అనుగుణంగా కస్టమైజ్ చేయవచ్చు. డిజైన్: రంగురంగుల పూల ఎంబ్రాయిడరీతో పాస్టెల్ పసుపు రంగు డిజైనర్ బ్లౌజ్. మెడ డిజైన్: ముందు భాగంలో స్కాలోప్ అంచుతో చతురస్రాకార మెడ; వెనుక భాగంలో లోతైన కట్‌తో బంగారు దోరీ మరియు పూసల టాసెల్స్. ఫినిషింగ్: మెడ, వెనుక భాగం మరియు చేతుల వద్ద చక్కని స్కాలోప్ అంచులు. చేతులు: మ్యాచింగ్ పూల దారపు పనితో మోచేతి వరకు ఉండే స్లీవ్స్, స్కాలోప్ అంచులతో.",
        "Saree with a dual-silk border and a rich, heavy look.":"డ్యూయల్ సిల్క్ బోర్డర్‌తో, హెవీ లుక్ కలిగిన చీర.",
        "Round-Neck Floral Computer Embroidery Work":"గుండ్రని మెడ పూల కంప్యూటర్ ఎంబ్రాయిడరీ వర్క్",
        "Scallop Sweetheart Maggam Work":"స్కాలోప్ హార్ట్ నెక్ మగ్గం వర్క్",
        "Collar neck anarkali":"చైనీస్ కాలర్ అనార్కలి డ్రెస్",
        "Nila lehanga":"నీల లెహంగా",
        "Kiara lehanga":"కియారా లెహంగా",
        "Lotus Cutwork design":"తామర కట్‌వర్క్ డిజైన్",
        "Kalyani scallop blouse":"కళ్యాణి స్కాలోప్ బ్లౌజ్",
        "Scalloped Keyhole Back":"స్కాలోప్ కీహోల్ బ్యాక్",
        "Square flower tassels":"చతురస్ర పూల టాసెల్స్",
        "Butterfly tassels":"సీతాకోకచిలుక టాసెల్స్"
      },
      hi: {
        "Long frock":"लंबी फ्रॉक",
        "Knee length frock":"घुटने तक की फ्रॉक",
        "White long Dress":"सफेद लंबी ड्रेस",
        "Happy dasara":"दशहरा की शुभकामनाएँ",
        "Lehenga":"लहंगा",
        "Maggam":"मग्गम वर्क",
        "Sweetheart Blouse":"हार्ट-नेक ब्लाउज़",
        "Cutwork scallop blouse":"कटवर्क स्कैलप ब्लाउज़",
        "Multicolour saree":"बहुरंगी साड़ी",
        "This silhouette is an Anarkali-style Gown Suit, a traditional South Asian attire known for its flared, floor-length umbrella cut paired with a simple neck line and matching dupatta. Style & Model Breakdown Neckline & Bodice: Features a clean scoop neck (wide U-shaped neckline) paired with a fitted chest region. Sleeve Design: Long, full-length fitted sleeves that create a streamlined aesthetic. Cut & Flare: High-waisted waistline featuring tight gathering that transitions into a wide, floor-length A-line flare (Umbrella cut). Fabric & Details: Crafted with a subtle, all-over tonal floral embroidery pattern, paired with a lightweight sheer dupatta wrapped neatly around the neck.":"यह अनारकली शैली का गाउन सूट है। इस पारंपरिक दक्षिण एशियाई परिधान में फर्श तक फैला छतरी जैसा घेर, साधारण नेकलाइन और मैचिंग दुपट्टा है। डिज़ाइन का विवरण: गला और ऊपरी हिस्सा: चौड़ी U-आकार की स्कूप नेकलाइन और शरीर के अनुरूप फिटिंग। आस्तीन: साफ़-सुथरा लुक देने वाली पूरी लंबाई की फिटेड आस्तीन। कट और घेर: कमर पर बारीक चुन्नटों से शुरू होकर नीचे तक फैलता हुआ A-लाइन छतरी कट। कपड़ा और बारीकियाँ: पूरे कपड़े पर हल्की टोनल फूलों की कढ़ाई और गले के चारों ओर करीने से लपेटा गया हल्का पारदर्शी दुपट्टा।",
        "This elegantly stitched knee-length frock is perfect for parties. Its puff sleeves give it a lovely, stylish look.":"यह सुंदर घुटने तक की फ्रॉक पार्टियों के लिए बहुत अच्छी है। इसकी पफ आस्तीन इसे आकर्षक लुक देती हैं।",
        "Customer must bring the fabric. • Overall Silhouette: Floor-Length Anarkali Gown / Kali-Cut Long Frock • Front Neckline: Sweetheart Neck with Sheer Illusion Yoke & Chinese Collar (Mandarin Collar) • Front Cutout Detail: Boat-Keyhole / Front Cutout Neckline • Back Neckline: Sheer Illusion Yoke with Teardrop Keyhole Back • Sleeves: Elbow-Length Plain Sleeves with Zari/Gota Border":"कपड़ा ग्राहक को स्वयं लाना होगा। • पूरी बनावट: फ़र्श तक लंबी अनारकली गाउन / कली-कट लंबी फ्रॉक • आगे की नेकलाइन: स्वीटहार्ट नेक के साथ पारदर्शी इल्यूज़न योक और चाइनीज़ (मंदारिन) कॉलर • सामने का कट: बोट-कीहोल आकार का कट • पीछे की नेकलाइन: पारदर्शी योक के साथ आँसू की बूँद के आकार का कीहोल • आस्तीन: ज़री/गोटा बॉर्डर वाली कोहनी तक की सादी आस्तीन",
        "Can be stitched to each customer's measurements and preferences.":"हर ग्राहक की पसंद और नाप के अनुसार सिलाई की जा सकती है।",
        "Seasonal homepage greeting":"त्योहार के अवसर पर होमपेज पर दिखाया जाने वाला शुभकामना संदेश।",
        "#Stitching only. Lavender Pearl Blouse details: Sleeves: Sheer puff organza with scattered floral embroidery and wide embroidered cuffs. Back: Deep U-cut with a pearl border, dori tie-up with fabric latkans, and a lower button placket.":"केवल सिलाई। लैवेंडर पर्ल ब्लाउज़ का विवरण: आस्तीन: जगह-जगह फूलों की कढ़ाई वाला पारदर्शी ऑर्गेंज़ा पफ स्टाइल और चौड़े कढ़ाईदार कफ। पीछे: गहरी U-कट नेकलाइन, मोतियों की बॉर्डर, डोरी टाई-अप के साथ कपड़े की लटकन और नीचे बटनों की पट्टी।",
        "Customized according to measurements Design: Pastel yellow designer blouse with colorful floral embroidery. Neckline: Square neck with a scalloped border in the front, and a deep cut with gold dori and beaded tassels in the back. Finishing: Neat scalloped borders on the neckline, back, and sleeves. Sleeves: Elbow-length sleeves with matching floral threadwork and scalloped hems.":"नाप के अनुसार कस्टमाइज़ किया जा सकता है। डिज़ाइन: रंगीन फूलों की कढ़ाई वाला हल्का पेस्टल पीला डिज़ाइनर ब्लाउज़। गला: सामने स्कैलप बॉर्डर वाला चौकोर गला और पीछे गहरी कट डिज़ाइन के साथ सुनहरी डोरी व मोतियों की लटकन। फिनिशिंग: गले, पीछे और आस्तीन पर साफ़ स्कैलप बॉर्डर। आस्तीन: मैचिंग फूलों की धागे वाली कढ़ाई और स्कैलप किनारों के साथ कोहनी तक की आस्तीन।",
        "Saree with a dual-silk border and a rich, heavy look.":"डुअल सिल्क बॉर्डर वाली साड़ी, हैवी लुक के साथ।",
        "Round-Neck Floral Computer Embroidery Work":"गोल गले का फूलों वाला कंप्यूटर एम्ब्रॉयडरी वर्क",
        "Scallop Sweetheart Maggam Work":"स्कैलप हार्ट-नेक मग्गम वर्क",
        "Collar neck anarkali":"चाइनीज़ कॉलर अनारकली ड्रेस",
        "Nila lehanga":"नीला लहंगा",
        "Kiara lehanga":"कियारा लहंगा",
        "Lotus Cutwork design":"कमल कटवर्क डिज़ाइन",
        "Kalyani scallop blouse":"कल्याणी स्कैलप ब्लाउज़",
        "Scalloped Keyhole Back":"स्कैलप्ड कीहोल बैक",
        "Square flower tassels":"चौकोर फूलों वाली लटकन",
        "Butterfly tassels":"तितली वाली लटकन"
      }
    };
    // Offline translations for the designs currently published in Supabase.
    // The remote translator remains available for new uploads; these exact matches
    // keep existing design descriptions readable when that service is unavailable.
    const publishedDescriptionTranslations = {
      te: {
        "• Front Neckline: Wide Round Neck / Scoop Neck with Floral Vine Border • Back Neckline: Closed-Top Round Keyhole Back (Oval / Matka Cutout) with Dori Tie-Up & Custom Latkans • Sleeves: Elbow-Length Plain Silk Sleeves with Embroidered Floral Border & Scattered Buttas • Blouse Cut: Princess-Cut Padded Silk Saree Blouse • Work Style: Delicate Resham Thread, Zardosi, & Pearl Floral Vine":
          "• ముందు మెడ డిజైన్: పూల తీగ అంచుతో వెడల్పైన గుండ్రని / స్కూప్ నెక్ • వెనుక మెడ డిజైన్: పైభాగం మూసివున్న గుండ్రని కీహోల్ బ్యాక్ (ఓవల్ / మట్కా కట్), దోరీ టై-అప్ మరియు కస్టమ్ లట్కన్స్‌తో • చేతులు: ఎంబ్రాయిడరీ పూల అంచు, అక్కడక్కడా బుట్టాలతో మోచేతి వరకు ఉండే సాదా సిల్క్ స్లీవ్స్ • బ్లౌజ్ కట్: ప్రిన్సెస్ కట్ ప్యాడెడ్ సిల్క్ చీర బ్లౌజ్ • వర్క్ శైలి: సున్నితమైన రేషమ్ దారం, జర్దోసీ మరియు ముత్యాలతో పూల తీగ డిజైన్",
        "• Front Neckline: Scalloped Queen Anne Neckline with a Sweetheart Center Dip • Back Neckline: Deep U-Neck with a Subtle Sweetheart Point • Sleeves: Elbow-Length Sleeves with Woven Zari Border & Heavy Floral Aari Embroidery • Blouse Cut: Princess-Cut Padded Saree Blouse • Work Style: Handcrafted Zardosi, Pearl, Cutdana (Glass Bead), and Sequins Maggam Work on Deep Plum Silk":
          "• ముందు మెడ డిజైన్: మధ్యలో స్వీట్‌హార్ట్ ఆకారపు వంపుతో స్కాలోప్ క్వీన్ ఆన్ నెక్‌లైన్ • వెనుక మెడ డిజైన్: స్వల్ప స్వీట్‌హార్ట్ పాయింట్‌తో లోతైన U-నెక్ • చేతులు: నేసిన జరీ అంచు మరియు ఘనమైన పూల ఆరి ఎంబ్రాయిడరీతో మోచేతి వరకు ఉండే స్లీవ్స్ • బ్లౌజ్ కట్: ప్రిన్సెస్ కట్ ప్యాడెడ్ చీర బ్లౌజ్ • వర్క్ శైలి: గాఢమైన ప్లమ్ సిల్క్‌పై చేతితో చేసిన జర్దోసీ, ముత్యాలు, కట్‌దానా (గాజు పూసలు), సీక్విన్స్ మగ్గం వర్క్",
        "Customer must bring the fabric. • Overall Silhouette: Floor-Length Anarkali Gown / Kali-Cut Long Frock • Front Neckline: Sweetheart Neck with Sheer Illusion Yoke & Chinese Collar (Mandarin Collar) • Front Cutout Detail: Boat-Keyhole / Front Cutout Neckline • Back Neckline: Sheer Illusion Yoke with Teardrop Keyhole Back • Sleeves: Elbow-Length Plain Sleeves with Zari/Gota Border":
          "కస్టమర్ వస్త్రాన్ని తీసుకురావాలి. • మొత్తం ఆకృతి: నేలవరకు పొడవైన అనార్కలి గౌన్ / కాళీ-కట్ లాంగ్ ఫ్రాక్ • ముందు మెడ: షీర్ ఇల్యూషన్ యోక్ మరియు చైనీస్ (మందారిన్) కాలర్‌తో స్వీట్‌హార్ట్ నెక్ • ముందు కట్ వివరాలు: బోట్-కీహోల్ / ఫ్రంట్ కట్‌అవుట్ నెక్‌లైన్ • వెనుక మెడ: టియర్‌డ్రాప్ కీహోల్ బ్యాక్‌తో షీర్ ఇల్యూషన్ యోక్ • చేతులు: జరీ / గోటా అంచుతో మోచేతి వరకు ఉండే సాదా స్లీవ్స్",
        "• Blouse: Structured square-neck blouse featuring vintage puffed sleeves accented with wide antique gold zari borders and scattered floral motifs. • Lehenga: Voluminous, floor-length flared skirt woven with gold floral buttas and anchored by a multi-tiered antique gold paisley and floral zari brocade hem. • Dupatta (Voni): Matching teal silk dupatta framed by an intricate antique gold zari border and delicate pearl edging for effortless draping. • Tailoring: Custom-stitched to your exact measurements by Parvathi Creations with customizable blouse necklines and sleeve lengths":
          "• బ్లౌజ్: వెడల్పైన పురాతన బంగారు జరీ అంచులు, చిన్న పూల మోటిఫ్‌లతో అలంకరించిన పఫ్ స్లీవ్స్ గల నిర్మిత స్క్వేర్-నెక్ బ్లౌజ్ • లెహంగా: బంగారు పూల బుట్టాలతో నేసిన నేలవరకు వచ్చే విస్తారమైన ఫ్లేర్ స్కర్ట్; పలు పొరల పురాతన బంగారు పైస్లీ మరియు పూల జరీ బ్రోకేడ్ అంచుతో పూర్తి • దుపట్టా (వోణి): అందమైన పురాతన బంగారు జరీ బోర్డర్, సున్నితమైన ముత్యాల అంచుతో కూడిన మ్యాచింగ్ టీల్ సిల్క్ దుపట్టా • కుట్టు: పార్వతి క్రియేషన్స్ మీ ఖచ్చితమైన కొలతలకు కస్టమ్‌గా కుట్టిస్తుంది; బ్లౌజ్ మెడ మరియు చేతుల పొడవును మీకు నచ్చినట్లు మార్చుకోవచ్చు",
        "• Blouse: Princess-cut blouse with a signature scalloped square neckline, vertical antique gold zari temple-border straps, pleated zari sleeves, and a deep scalloped U-back finished with custom pearl-beaded dori tassels. • Lehenga: Full, box-pleated floor-length skirt detailed with woven gold diamond buttas and a grand antique gold zari brocade border. • Dupatta (Voni): Lightweight matching silk dupatta edged with ornate antique gold zari and delicate pearl trim. Tailoring: Custom-stitched to your exact measurements; available with customizable blouse necklines, sleeve lengths, and contrast dupatta options.":
          "• బ్లౌజ్: ప్రత్యేకమైన స్కాలోప్ స్క్వేర్ నెక్‌లైన్, నిలువు పురాతన బంగారు జరీ టెంపుల్-బోర్డర్ పట్టీలు, ప్లీటెడ్ జరీ స్లీవ్స్ మరియు ముత్యాల దోరీ టాసెల్స్‌తో పూర్తి చేసిన లోతైన స్కాలోప్ U-బ్యాక్ కలిగిన ప్రిన్సెస్-కట్ బ్లౌజ్ • లెహంగా: బంగారు డైమండ్ బుట్టాలతో నేసిన డిజైన్, అద్భుతమైన పురాతన బంగారు జరీ బ్రోకేడ్ అంచుతో కూడిన బాక్స్-ప్లీటెడ్, నేలవరకు వచ్చే పూర్తి స్కర్ట్ • దుపట్టా (వోణి): అలంకారమైన పురాతన బంగారు జరీ మరియు సున్నితమైన ముత్యాల అంచుతో కూడిన తేలికపాటి మ్యాచింగ్ సిల్క్ దుపట్టా • కుట్టు: మీ ఖచ్చితమైన కొలతలకు కస్టమ్‌గా కుట్టిస్తాం; బ్లౌజ్ మెడ, చేతుల పొడవు మరియు కాంట్రాస్ట్ దుపట్టా ఎంపికలను మార్చుకోవచ్చు",
        "• Front: Bead-trimmed sweetheart neckline accented with pink silk piping and a delicate centered lotus motif. • Back: Sculpted deep cutout framed by a blooming lotus at the base, finished with gold dori bow ties and handcrafted lotus-bud pearl latkans. • Sleeves: Softly puffed elbow-length sleeves showcasing hand-embroidered lotus blooms, buds, green lily pads, and a multi-layered pearl-and-zardosi cuff border. • Custom Tailoring: Made to order in your exact measurements and customizable in other silk shades or floral colorways.":
          "• ముందు భాగం: గులాబీ సిల్క్ పైపింగ్ మరియు మధ్యలో సున్నితమైన తామర మోటిఫ్‌తో, పూసల అంచు కలిగిన స్వీట్‌హార్ట్ నెక్‌లైన్ • వెనుక భాగం: కింద వికసించిన తామర డిజైన్‌తో ఫ్రేమ్ చేసిన లోతైన కట్‌అవుట్; బంగారు దోరీ బో టైలు, చేతితో చేసిన తామర మొగ్గల ముత్యాల లట్కన్స్‌తో పూర్తి • చేతులు: చేతితో ఎంబ్రాయిడరీ చేసిన తామర పూలు, మొగ్గలు, ఆకుపచ్చ ఆకులు మరియు పలు పొరల ముత్యాలు-జర్దోసీ కఫ్ అంచుతో మృదువైన పఫ్ మోచేతి స్లీవ్స్ • కస్టమ్ కుట్టు: మీ ఖచ్చితమైన కొలతలకు ఆర్డర్‌పై తయారు చేస్తాం; ఇతర సిల్క్ రంగులు లేదా పూల రంగులలోనూ మార్చుకోవచ్చు",
        "• Front: Scalloped sweetheart neck with piping. • Back: Deep scalloped U-back with piping, dori bow, and layered fabric latkans. • Sleeves: Puffed elbow-length sleeves with antique gold zari brocade borders. • Fabric & Fit: custom-tailored to your measurements in any color combination according to the material you give.":
          "• ముందు భాగం: పైపింగ్‌తో కూడిన స్కాలోప్ స్వీట్‌హార్ట్ నెక్ • వెనుక భాగం: పైపింగ్, దోరీ బో మరియు పొరలుగా ఉండే ఫ్యాబ్రిక్ లట్కన్స్‌తో లోతైన స్కాలోప్ U-బ్యాక్ • చేతులు: పురాతన బంగారు జరీ బ్రోకేడ్ అంచులతో పఫ్ మోచేతి స్లీవ్స్ • వస్త్రం మరియు ఫిట్: మీరు ఇచ్చే వస్త్రానికి సరిపోయే ఏ రంగుల కలయికలోనైనా మీ కొలతలకు అనుగుణంగా కుట్టిస్తాం",
        "• Front: Flattering sweetheart neckline for a classic, structured fit. • Sleeves: Elbow-length sleeves finished with a traditional silver temple border. • Back: High boat-neck top opening into a bead-trimmed scalloped keyhole cutout. • Custom Order: Tailored to your exact measurements and adaptable to any silk fabric or color.":
          "• ముందు భాగం: చక్కని నిర్మాణాత్మక ఫిట్ కోసం అందమైన స్వీట్‌హార్ట్ నెక్‌లైన్ • చేతులు: సంప్రదాయ వెండి టెంపుల్ బోర్డర్‌తో పూర్తి చేసిన మోచేతి వరకు స్లీవ్స్ • వెనుక భాగం: పూసల అంచుతో కూడిన స్కాలోప్ కీహోల్ కట్‌అవుట్‌గా తెరుచుకునే హై బోట్-నెక్ పైభాగం • కస్టమ్ ఆర్డర్: మీ ఖచ్చితమైన కొలతలకు కుట్టిస్తాం; ఏ సిల్క్ వస్త్రం లేదా రంగుకైనా అనుగుణంగా మార్చుకోవచ్చు",
        "• Tailored Color Matching: Silk thread shades are matched to blend with or contrast your saree in single or dual tones. • Intricate Charm Detailing: Handcrafted with antique gold square frames, floral motifs, and pearl accents—customizable to suit your weave. • Made to Order: Available for your own sarees—share your saree details or send your piece for bespoke finishing. Note: Shown on a royal blue checked silk saree with a golden-yellow pallu, square-floral-pearl charms, and dual-tone tassels. Colors and charms can be customized to your preference":
          "• రంగుల సరిపోలిక: మీ చీరకు కలిసిపోయేలా లేదా భిన్నంగా కనిపించేలా సిల్క్ దారపు రంగులను ఒకటి లేదా రెండు టోన్లలో ఎంపిక చేస్తాం • అందమైన అలంకరణ: పురాతన బంగారు చతురస్ర ఫ్రేములు, పూల మోటిఫ్‌లు, ముత్యాల అలంకరణతో చేతితో తయారు చేస్తాం; మీ చీర నేయు విధానానికి అనుగుణంగా మార్చుకోవచ్చు • ఆర్డర్‌పై తయారీ: మీ చీరలకూ తయారు చేస్తాం; చీర వివరాలు పంపండి లేదా ప్రత్యేక ఫినిషింగ్ కోసం చీరను పంపండి • గమనిక: బంగారు-పసుపు పల్లూ, చతురస్ర పూల-ముత్యాల అలంకరణలు మరియు రెండు రంగుల టాసెల్స్‌తో కూడిన రాయల్ బ్లూ చెక్స్ సిల్క్ చీరపై చూపించాం. రంగులు, అలంకరణలను మీ అభిరుచికి అనుగుణంగా మార్చుకోవచ్చు",
        "• Tailored Color Matching: Silk thread shades are matched to seamlessly blend with or contrast your given saree. • Flexible Charm Designs: Choose from delicate silver butterflies, antique gold motifs, or pearl accents to suit your fabric. • Made to Order: Available for your own sarees—simply share your saree details or send your piece to us for custom finishing. Note: Shown here on a purple silk saree with lilac silk tassels. Final thread colors and charm styles can be customized to your preference.":
          "• రంగుల సరిపోలిక: మీరు ఇచ్చే చీరకు సహజంగా కలిసిపోయేలా లేదా కాంట్రాస్ట్‌గా కనిపించేలా సిల్క్ దారపు రంగులను ఎంపిక చేస్తాం • మీకు నచ్చిన అలంకరణ: వస్త్రానికి సరిపోయే సున్నితమైన వెండి సీతాకోకచిలుకలు, పురాతన బంగారు మోటిఫ్‌లు లేదా ముత్యాల అలంకరణను ఎంచుకోండి • ఆర్డర్‌పై తయారీ: మీ చీరలకూ అందుబాటులో ఉంది; చీర వివరాలు పంపండి లేదా కస్టమ్ ఫినిషింగ్ కోసం చీరను మాకు పంపండి • గమనిక: లైలాక్ సిల్క్ టాసెల్స్‌తో కూడిన ఊదా రంగు సిల్క్ చీరపై చూపించాం. దారపు రంగులు, అలంకరణ శైలులను మీ అభిరుచికి అనుగుణంగా మార్చుకోవచ్చు",
        "Customized according to measurements Design: Pastel yellow designer blouse with colorful floral embroidery. Neckline: Square neck with a scalloped border in the front, and a deep cut with gold dori and beaded tassels in the back. Finishing: Neat scalloped borders on the neckline, back, and sleeves. Sleeves: Elbow-length sleeves with matching floral threadwork and scalloped hems.":
          "కొలతలకు అనుగుణంగా కస్టమైజ్ చేస్తాం. డిజైన్: రంగురంగుల పూల ఎంబ్రాయిడరీతో పాస్టెల్ పసుపు రంగు డిజైనర్ బ్లౌజ్. మెడ: ముందు స్కాలోప్ అంచుతో కూడిన స్క్వేర్ నెక్; వెనుక బంగారు దోరీ మరియు పూసల టాసెల్స్‌తో లోతైన కట్. ఫినిషింగ్: మెడ, వెనుక భాగం మరియు చేతుల వద్ద చక్కని స్కాలోప్ అంచులు. చేతులు: మ్యాచింగ్ పూల దారపు పనితో, స్కాలోప్ అంచులతో మోచేతి వరకు స్లీవ్స్",
        "#Stiching only Lavender Pearl Blouse Details✨ 💜Sleeve:Sheer puff organza style with scattered floral embroidery and wide embroidered cuffs. 💜Back:Deep U-cut,pearl border,dori tie-up with fabric latkans,lower button placket.":
          "కుట్టు మాత్రమే. లావెండర్ పెర్ల్ బ్లౌజ్ వివరాలు ✨ 💜 చేతులు: అక్కడక్కడా పూల ఎంబ్రాయిడరీ, వెడల్పైన ఎంబ్రాయిడరీ కఫ్స్‌తో పారదర్శక ఆర్గన్జా పఫ్ స్లీవ్స్. 💜 వెనుక భాగం: లోతైన U-కట్, ముత్యాల అంచు, ఫ్యాబ్రిక్ లట్కన్స్‌తో దోరీ టై-అప్ మరియు కింద బటన్ల పట్టీ."
      },
      hi: {
        "• Front Neckline: Wide Round Neck / Scoop Neck with Floral Vine Border • Back Neckline: Closed-Top Round Keyhole Back (Oval / Matka Cutout) with Dori Tie-Up & Custom Latkans • Sleeves: Elbow-Length Plain Silk Sleeves with Embroidered Floral Border & Scattered Buttas • Blouse Cut: Princess-Cut Padded Silk Saree Blouse • Work Style: Delicate Resham Thread, Zardosi, & Pearl Floral Vine":
          "• आगे की नेकलाइन: फूलों की बेल वाली बॉर्डर के साथ चौड़ी गोल / स्कूप नेक • पीछे की नेकलाइन: ऊपर से बंद गोल कीहोल बैक (ओवल / मटका कटआउट), डोरी टाई-अप और कस्टम लटकन के साथ • आस्तीन: कढ़ाईदार फूलों की बॉर्डर और छोटे बुट्टों वाली कोहनी तक की सादी सिल्क आस्तीन • ब्लाउज़ कट: प्रिंसेस-कट पैडेड सिल्क साड़ी ब्लाउज़ • कढ़ाई का काम: महीन रेशम धागा, ज़रदोज़ी और मोतियों से बनी फूलों की बेल",
        "• Front Neckline: Scalloped Queen Anne Neckline with a Sweetheart Center Dip • Back Neckline: Deep U-Neck with a Subtle Sweetheart Point • Sleeves: Elbow-Length Sleeves with Woven Zari Border & Heavy Floral Aari Embroidery • Blouse Cut: Princess-Cut Padded Saree Blouse • Work Style: Handcrafted Zardosi, Pearl, Cutdana (Glass Bead), and Sequins Maggam Work on Deep Plum Silk":
          "• आगे की नेकलाइन: बीच में स्वीटहार्ट आकार की हल्की V-डिप वाली स्कैलप्ड क्वीन ऐन नेक • पीछे की नेकलाइन: हल्के स्वीटहार्ट पॉइंट के साथ गहरी U-नेक • आस्तीन: बुनी हुई ज़री बॉर्डर और भारी फूलों की आरी कढ़ाई वाली कोहनी तक की आस्तीन • ब्लाउज़ कट: प्रिंसेस-कट पैडेड साड़ी ब्लाउज़ • काम की शैली: गहरे प्लम सिल्क पर हाथ से किया गया ज़रदोज़ी, मोती, कटदाना (काँच के मोती) और सीक्विन्स मग्गम वर्क",
        "Customer must bring the fabric. • Overall Silhouette: Floor-Length Anarkali Gown / Kali-Cut Long Frock • Front Neckline: Sweetheart Neck with Sheer Illusion Yoke & Chinese Collar (Mandarin Collar) • Front Cutout Detail: Boat-Keyhole / Front Cutout Neckline • Back Neckline: Sheer Illusion Yoke with Teardrop Keyhole Back • Sleeves: Elbow-Length Plain Sleeves with Zari/Gota Border":
          "कपड़ा ग्राहक को स्वयं लाना होगा। • पूरी बनावट: फ़र्श तक लंबी अनारकली गाउन / कली-कट लंबी फ्रॉक • आगे की नेकलाइन: पारदर्शी इल्यूज़न योक और चाइनीज़ (मंदारिन) कॉलर के साथ स्वीटहार्ट नेक • सामने का कट: बोट-कीहोल / फ्रंट कटआउट नेकलाइन • पीछे की नेकलाइन: आँसू की बूँद जैसे कीहोल बैक के साथ पारदर्शी इल्यूज़न योक • आस्तीन: ज़री / गोटा बॉर्डर वाली कोहनी तक की सादी आस्तीन",
        "• Blouse: Structured square-neck blouse featuring vintage puffed sleeves accented with wide antique gold zari borders and scattered floral motifs. • Lehenga: Voluminous, floor-length flared skirt woven with gold floral buttas and anchored by a multi-tiered antique gold paisley and floral zari brocade hem. • Dupatta (Voni): Matching teal silk dupatta framed by an intricate antique gold zari border and delicate pearl edging for effortless draping. • Tailoring: Custom-stitched to your exact measurements by Parvathi Creations with customizable blouse necklines and sleeve lengths":
          "• ब्लाउज़: चौकोर नेक और पुराने अंदाज़ की पफ आस्तीन वाला ब्लाउज़, जिस पर चौड़ी एंटीक गोल्ड ज़री बॉर्डर और छोटे फूलों के मोटिफ़ हैं • लहंगा: सुनहरे फूलों के बुट्टों से बुनी गई फ़र्श तक लंबी घेरदार स्कर्ट, जिसके नीचे कई परतों वाली एंटीक गोल्ड पैस्ली और फूलों की ज़री ब्रोकैड बॉर्डर है • दुपट्टा (वोणी): बारीक एंटीक गोल्ड ज़री बॉर्डर और नाज़ुक मोती की किनारी वाला मैचिंग टील सिल्क दुपट्टा • सिलाई: पार्वती क्रिएशन्स आपकी सही नाप के अनुसार सिलाई करता है; ब्लाउज़ की नेकलाइन और आस्तीन की लंबाई बदली जा सकती है",
        "• Blouse: Princess-cut blouse with a signature scalloped square neckline, vertical antique gold zari temple-border straps, pleated zari sleeves, and a deep scalloped U-back finished with custom pearl-beaded dori tassels. • Lehenga: Full, box-pleated floor-length skirt detailed with woven gold diamond buttas and a grand antique gold zari brocade border. • Dupatta (Voni): Lightweight matching silk dupatta edged with ornate antique gold zari and delicate pearl trim. Tailoring: Custom-stitched to your exact measurements; available with customizable blouse necklines, sleeve lengths, and contrast dupatta options.":
          "• ब्लाउज़: खास स्कैलप्ड चौकोर नेकलाइन, एंटीक गोल्ड ज़री टेम्पल-बॉर्डर पट्टियों, प्लीटेड ज़री आस्तीन और मोतियों वाली डोरी लटकन से सजे गहरे स्कैलप्ड U-बैक वाला प्रिंसेस-कट ब्लाउज़ • लहंगा: बुने हुए सुनहरे डायमंड बुट्टों और भव्य एंटीक गोल्ड ज़री ब्रोकैड बॉर्डर वाली बॉक्स-प्लीटेड फ़र्श तक लंबी घेरदार स्कर्ट • दुपट्टा (वोणी): सजावटी एंटीक गोल्ड ज़री और नाज़ुक मोती की किनारी वाला हल्का मैचिंग सिल्क दुपट्टा • सिलाई: आपकी सही नाप के अनुसार कस्टम सिलाई; ब्लाउज़ नेकलाइन, आस्तीन की लंबाई और कॉन्ट्रास्ट दुपट्टे के विकल्प उपलब्ध हैं",
        "• Front: Bead-trimmed sweetheart neckline accented with pink silk piping and a delicate centered lotus motif. • Back: Sculpted deep cutout framed by a blooming lotus at the base, finished with gold dori bow ties and handcrafted lotus-bud pearl latkans. • Sleeves: Softly puffed elbow-length sleeves showcasing hand-embroidered lotus blooms, buds, green lily pads, and a multi-layered pearl-and-zardosi cuff border. • Custom Tailoring: Made to order in your exact measurements and customizable in other silk shades or floral colorways.":
          "• आगे: गुलाबी सिल्क पाइपिंग और बीच में नाज़ुक कमल मोटिफ़ वाली मोतियों से सजी स्वीटहार्ट नेकलाइन • पीछे: नीचे खिले कमल से घिरा गहरा कटआउट, सुनहरी डोरी की बो-टाई और हाथ से बनी कमल-कली मोती लटकन के साथ • आस्तीन: हाथ की कढ़ाई वाले कमल के फूल, कलियाँ, हरी पत्तियाँ और कई परतों वाली मोती-ज़रदोज़ी कफ़ बॉर्डर वाली हल्की पफ कोहनी तक की आस्तीन • कस्टम सिलाई: आपकी सही नाप पर ऑर्डर के अनुसार तैयार; दूसरे सिल्क रंगों और फूलों के रंगों में भी बदला जा सकता है",
        "• Front: Scalloped sweetheart neck with piping. • Back: Deep scalloped U-back with piping, dori bow, and layered fabric latkans. • Sleeves: Puffed elbow-length sleeves with antique gold zari brocade borders. • Fabric & Fit: custom-tailored to your measurements in any color combination according to the material you give.":
          "• आगे: पाइपिंग वाली स्कैलप्ड स्वीटहार्ट नेक • पीछे: पाइपिंग, डोरी बो और परतदार कपड़े की लटकन के साथ गहरी स्कैलप्ड U-बैक • आस्तीन: एंटीक गोल्ड ज़री ब्रोकैड बॉर्डर वाली पफ कोहनी तक की आस्तीन • कपड़ा और फिट: आपके दिए कपड़े और पसंद के रंग संयोजन के अनुसार आपकी नाप पर सिलाई",
        "• Front: Flattering sweetheart neckline for a classic, structured fit. • Sleeves: Elbow-length sleeves finished with a traditional silver temple border. • Back: High boat-neck top opening into a bead-trimmed scalloped keyhole cutout. • Custom Order: Tailored to your exact measurements and adaptable to any silk fabric or color.":
          "• आगे: सलीकेदार फिट के लिए सुंदर स्वीटहार्ट नेकलाइन • आस्तीन: पारंपरिक सिल्वर टेम्पल बॉर्डर से सजी कोहनी तक की आस्तीन • पीछे: मोतियों वाली स्कैलप्ड कीहोल कटआउट में खुलने वाली ऊँची बोट-नेक • कस्टम ऑर्डर: आपकी सही नाप के अनुसार सिलाई; किसी भी सिल्क कपड़े या रंग के अनुसार बदला जा सकता है",
        "• Tailored Color Matching: Silk thread shades are matched to blend with or contrast your saree in single or dual tones. • Intricate Charm Detailing: Handcrafted with antique gold square frames, floral motifs, and pearl accents—customizable to suit your weave. • Made to Order: Available for your own sarees—share your saree details or send your piece for bespoke finishing. Note: Shown on a royal blue checked silk saree with a golden-yellow pallu, square-floral-pearl charms, and dual-tone tassels. Colors and charms can be customized to your preference":
          "• रंगों का मेल: सिल्क धागों के रंग आपकी साड़ी से मेल खाने या अलग दिखने के लिए एक या दो टोन में चुने जाते हैं • आकर्षक सजावट: एंटीक गोल्ड चौकोर फ्रेम, फूलों के मोटिफ़ और मोतियों से हाथ से बनाया गया; आपकी साड़ी की बुनावट के अनुसार बदला जा सकता है • ऑर्डर पर तैयार: आपकी साड़ियों के लिए भी उपलब्ध; साड़ी का विवरण साझा करें या विशेष फिनिशिंग के लिए साड़ी भेजें • नोट: इसे रॉयल ब्लू चेक सिल्क साड़ी पर सुनहरे-पीले पल्लू, चौकोर फूल-मोती चार्म और दो रंगों की लटकन के साथ दिखाया गया है। रंग और चार्म आपकी पसंद के अनुसार बदले जा सकते हैं",
        "• Tailored Color Matching: Silk thread shades are matched to seamlessly blend with or contrast your given saree. • Flexible Charm Designs: Choose from delicate silver butterflies, antique gold motifs, or pearl accents to suit your fabric. • Made to Order: Available for your own sarees—simply share your saree details or send your piece to us for custom finishing. Note: Shown here on a purple silk saree with lilac silk tassels. Final thread colors and charm styles can be customized to your preference.":
          "• रंगों का मेल: सिल्क धागों के रंग आपकी दी हुई साड़ी से सहजता से मेल खाने या अलग दिखने के लिए चुने जाते हैं • अपनी पसंद की सजावट: कपड़े के अनुसार नाज़ुक चाँदी की तितलियाँ, एंटीक गोल्ड मोटिफ़ या मोतियों की सजावट चुनें • ऑर्डर पर तैयार: आपकी साड़ियों के लिए भी उपलब्ध; साड़ी का विवरण भेजें या कस्टम फिनिशिंग के लिए साड़ी हमें भेजें • नोट: इसे बैंगनी सिल्क साड़ी पर लाइलैक सिल्क लटकन के साथ दिखाया गया है। धागों के रंग और चार्म आपकी पसंद के अनुसार बदले जा सकते हैं",
        "Customized according to measurements Design: Pastel yellow designer blouse with colorful floral embroidery. Neckline: Square neck with a scalloped border in the front, and a deep cut with gold dori and beaded tassels in the back. Finishing: Neat scalloped borders on the neckline, back, and sleeves. Sleeves: Elbow-length sleeves with matching floral threadwork and scalloped hems.":
          "नाप के अनुसार कस्टम सिलाई। डिज़ाइन: रंगीन फूलों की कढ़ाई वाला पेस्टल पीला डिज़ाइनर ब्लाउज़। नेकलाइन: आगे स्कैलप बॉर्डर वाला चौकोर गला और पीछे सुनहरी डोरी व मोतियों की लटकन के साथ गहरा कट। फिनिशिंग: गले, पीछे और आस्तीन पर साफ़ स्कैलप बॉर्डर। आस्तीन: मैचिंग फूलों की धागे वाली कढ़ाई और स्कैलप किनारों के साथ कोहनी तक की आस्तीन",
        "#Stiching only Lavender Pearl Blouse Details✨ 💜Sleeve:Sheer puff organza style with scattered floral embroidery and wide embroidered cuffs. 💜Back:Deep U-cut,pearl border,dori tie-up with fabric latkans,lower button placket.":
          "केवल सिलाई। लैवेंडर पर्ल ब्लाउज़ का विवरण ✨ 💜 आस्तीन: जगह-जगह फूलों की कढ़ाई और चौड़े कढ़ाईदार कफ़ वाली पारदर्शी ऑर्गेंज़ा पफ आस्तीन। 💜 पीछे: गहरी U-कट नेकलाइन, मोती की बॉर्डर, कपड़े की लटकन वाली डोरी और नीचे बटनों की पट्टी।"
      }
    };
    if (kind === "description" && publishedDescriptionTranslations[language] && publishedDescriptionTranslations[language][normalisedOriginal]) {
      return publishedDescriptionTranslations[language][normalisedOriginal];
    }
    // Match the Anarkali title case-insensitively and tolerate extra spaces or hyphens from older records.
    if (/^collar[ -]+neck[ -]+anarkali$/i.test(normalisedOriginal)) {
      if (language === "te") return "చైనీస్ కాలర్ అనార్కలి డ్రెస్";
      if (language === "hi") return "चाइनीज़ कॉलर अनारकली ड्रेस";
    }
    if (publishedDesignTranslations[language] && publishedDesignTranslations[language][normalisedOriginal]) return publishedDesignTranslations[language][normalisedOriginal];
    const phraseMaps = {
      te: {
        "Computer Embroidery":"కంప్యూటర్ ఎంబ్రాయిడరీ", "Computer Work":"కంప్యూటర్ వర్క్", "Computerized Embroidery":"కంప్యూటర్ ఎంబ్రాయిడరీ", "Designer Lehengas":"డిజైనర్ లెహంగాలు", "Designer Wear":"డిజైనర్ దుస్తులు", "Designer Blouses":"డిజైనర్ బ్లౌజులు", "Designer Blouse":"డిజైనర్ బ్లౌజ్", "Blouse Designs":"బ్లౌజ్ డిజైన్లు", "Blouse Design":"బ్లౌజ్ డిజైన్", "Wedding Dresses":"పెళ్లి దుస్తులు", "Wedding Wear":"పెళ్లి దుస్తులు", "Bridal Wear":"వధువు దుస్తులు", "Kids Wear":"పిల్లల దుస్తులు", "Sarees & Tassels":"చీరలు మరియు టాసెల్స్", "Saree Tassels":"చీర టాసెల్స్", "Custom Designs":"కస్టమ్ డిజైన్లు", "Custom Design":"కస్టమ్ డిజైన్", "Maggam Work":"మగ్గం వర్క్", "Sarees & Tassels":"చీరలు మరియు టాసెల్స్", "Other Designs":"ఇతర డిజైన్లు", "Festival Banner":"పండుగ బ్యానర్", "Frocks":"ఫ్రాక్స్", "Frock":"ఫ్రాక్", "Lehengas":"లెహంగాలు", "Lehenga":"లెహంగా", "Sarees":"చీరలు", "Saree":"చీర", "Tassels":"టాసెల్స్", "Embroidery":"ఎంబ్రాయిడరీ", "Tailoring":"దుస్తుల కుట్టు", "Traditional":"సంప్రదాయ", "Handwork":"చేతిపని", "Hand Work":"చేతిపని", "Silk":"పట్టు", "Cotton":"కాటన్", "Party Wear":"పార్టీ వేర్", "Bridal":"పెళ్లి", "Beautiful":"అందమైన", "New Design":"కొత్త డిజైన్", "Description":"వివరణ", "Price available on enquiry":"ధర కోసం సంప్రదించండి", "Please contact us for more details about this design.":"ఈ డిజైన్ వివరాల కోసం దయచేసి మమ్మల్ని సంప్రదించండి."
      },
      hi: {
        "Computer Embroidery":"कंप्यूटर कढ़ाई", "Computer Work":"कंप्यूटर वर्क", "Computerized Embroidery":"कंप्यूटर कढ़ाई", "Designer Lehengas":"डिज़ाइनर लहंगे", "Designer Wear":"डिज़ाइनर कपड़े", "Designer Blouses":"डिज़ाइनर ब्लाउज़", "Designer Blouse":"डिज़ाइनर ब्लाउज़", "Blouse Designs":"ब्लाउज़ डिज़ाइन", "Blouse Design":"ब्लाउज़ डिज़ाइन", "Wedding Dresses":"शादी के कपड़े", "Wedding Wear":"शादी के कपड़े", "Bridal Wear":"दुल्हन के कपड़े", "Kids Wear":"बच्चों के कपड़े", "Sarees & Tassels":"साड़ी और लटकन", "Saree Tassels":"साड़ी टैसल", "Custom Designs":"कस्टम डिज़ाइन", "Custom Design":"कस्टम डिज़ाइन", "Maggam Work":"मग्गम वर्क", "Sarees & Tassels":"साड़ी और लटकन", "Other Designs":"अन्य डिज़ाइन", "Festival Banner":"त्योहार का बैनर", "Frocks":"फ्रॉक", "Frock":"फ्रॉक", "Lehengas":"लहंगे", "Lehenga":"लहंगा", "Sarees":"साड़ियाँ", "Saree":"साड़ी", "Tassels":"लटकन", "Embroidery":"कढ़ाई", "Tailoring":"सिलाई", "Traditional":"पारंपरिक", "Handwork":"हाथ का काम", "Hand Work":"हाथ का काम", "Silk":"रेशम", "Cotton":"सूती", "Party Wear":"पार्टी वियर", "Bridal":"दुल्हन", "Beautiful":"सुंदर", "New Design":"नया डिज़ाइन", "Description":"विवरण", "Price available on enquiry":"कीमत जानने के लिए संपर्क करें", "Please contact us for more details about this design.":"इस डिज़ाइन की अधिक जानकारी के लिए कृपया संपर्क करें."
      }
    };
    Object.assign(phraseMaps.te, {
      "Other":"ఇతర డిజైన్లు", "Festival Greeting":"పండుగ శుభాకాంక్షలు", "Featured Saree Design":"ప్రత్యేక చీర డిజైన్", "Every stitch tells a story":"ప్రతి కుట్టులో ఒక కథ ఉంటుంది", "Made with care":"శ్రద్ధతో తయారు చేసినది", "Made with care. Finished with love.":"శ్రద్ధతో తయారు చేసి, ప్రేమతో పూర్తి చేసినది", "Thoughtfully Made, Beautifully Yours":"మీ కోసం శ్రద్ధగా రూపొందించిన అందమైన డిజైన్లు", "Custom stitching & occasionwear":"కస్టమ్ కుట్టు మరియు ప్రత్యేక సందర్భాల దుస్తులు", "Price available on enquiry":"ధర కోసం సంప్రదించండి", "Please share details":"దయచేసి వివరాలు పంపండి", "Parvathi Creations":"పార్వతి క్రియేషన్స్", "custom blouse":"కస్టమ్ బ్లౌజ్", "blouse stitching":"బ్లౌజ్ కుట్టు", "hand embroidery":"చేతి ఎంబ్రాయిడరీ", "maggam work":"మగ్గం వర్క్", "computer embroidery":"కంప్యూటర్ ఎంబ్రాయిడరీ", "bridal wear":"పెళ్లి దుస్తులు", "wedding wear":"పెళ్లి దుస్తులు", "kids wear":"పిల్లల దుస్తులు", "designer blouse":"డిజైనర్ బ్లౌజ్", "designer wear":"డిజైనర్ దుస్తులు", "saree tassels":"చీర టాసెల్స్", "new collection":"కొత్త కలెక్షన్", "available on request":"అడిగినప్పుడు అందుబాటులో ఉంటుంది", "made to order":"ఆర్డర్‌పై తయారు చేస్తాం", "customised design":"మీ అభిరుచికి అనుగుణంగా రూపొందించిన డిజైన్", "customized design":"మీ అభిరుచికి అనుగుణంగా రూపొందించిన డిజైన్", "beautiful design":"అందమైన డిజైన్", "latest design":"తాజా డిజైన్", "traditional design":"సంప్రదాయ డిజైన్", "neck design":"మెడ డిజైన్", "sleeve design":"చేతి డిజైన్", "back design":"వెనుక భాగం డిజైన్", "front design":"ముందు భాగం డిజైన్", "work blouse":"వర్క్ బ్లౌజ్", "silk saree":"పట్టు చీర", "cotton saree":"కాటన్ చీర", "please contact us":"దయచేసి మమ్మల్ని సంప్రదించండి", "for more details":"మరిన్ని వివరాల కోసం", "price":"ధర", "description":"వివరణ", "design":"డిజైన్", "blouse":"బ్లౌజ్", "saree":"చీర", "frock":"ఫ్రాక్", "lehenga":"లెహంగా", "sleeves":"చేతులు", "neck":"మెడ", "front":"ముందు", "back":"వెనుక", "work":"పని", "handmade":"చేతితో తయారు చేసిన"
    });
    Object.assign(phraseMaps.hi, {
      "Other":"अन्य डिज़ाइन", "Festival Greeting":"त्योहार की शुभकामनाएँ", "Featured Saree Design":"खास साड़ी डिज़ाइन", "Every stitch tells a story":"हर सिलाई एक कहानी कहती है", "Made with care":"सावधानी से बनाया गया", "Made with care. Finished with love.":"सावधानी से बनाया, प्यार से पूरा किया", "Thoughtfully Made, Beautifully Yours":"आपके लिए प्यार से तैयार सुंदर डिज़ाइन", "Custom stitching & occasionwear":"कस्टम सिलाई और खास अवसरों के परिधान", "Price available on enquiry":"कीमत जानने के लिए संपर्क करें", "Please share details":"कृपया जानकारी साझा करें", "Parvathi Creations":"पार्वती क्रिएशन्स", "custom blouse":"कस्टम ब्लाउज़", "blouse stitching":"ब्लाउज़ सिलाई", "hand embroidery":"हाथ की कढ़ाई", "maggam work":"मग्गम वर्क", "computer embroidery":"कंप्यूटर कढ़ाई", "bridal wear":"दुल्हन के कपड़े", "wedding wear":"शादी के कपड़े", "kids wear":"बच्चों के कपड़े", "designer blouse":"डिज़ाइनर ब्लाउज़", "designer wear":"डिज़ाइनर परिधान", "saree tassels":"साड़ी की लटकन", "new collection":"नया कलेक्शन", "available on request":"अनुरोध पर उपलब्ध", "made to order":"ऑर्डर मिलने पर तैयार किया जाएगा", "customised design":"आपकी पसंद के अनुसार तैयार डिज़ाइन", "customized design":"आपकी पसंद के अनुसार तैयार डिज़ाइन", "beautiful design":"सुंदर डिज़ाइन", "latest design":"नया डिज़ाइन", "traditional design":"पारंपरिक डिज़ाइन", "neck design":"गले का डिज़ाइन", "sleeve design":"आस्तीन का डिज़ाइन", "back design":"पीछे का डिज़ाइन", "front design":"सामने का डिज़ाइन", "work blouse":"वर्क ब्लाउज़", "silk saree":"रेशमी साड़ी", "cotton saree":"सूती साड़ी", "please contact us":"कृपया हमसे संपर्क करें", "for more details":"अधिक जानकारी के लिए", "price":"कीमत", "description":"विवरण", "design":"डिज़ाइन", "blouse":"ब्लाउज़", "saree":"साड़ी", "frock":"फ्रॉक", "lehenga":"लहंगा", "sleeves":"आस्तीन", "neck":"गला", "front":"सामने", "back":"पीछे", "work":"काम", "handmade":"हाथ से बनाया गया"
    });
    let result = original;
    const map = phraseMaps[language] || {};
    Object.keys(map).sort((a,b) => b.length-a.length).forEach(key => {
      result = result.replace(new RegExp("\\b" + key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "gi"), map[key]);
    });
    return result;
  }
  function pcCurrentLanguage() {
    try { return localStorage.getItem("parvathiLanguage") || document.documentElement.lang || "en"; }
    catch (_) { return document.documentElement.lang || "en"; }
  }

  function pcUiText(key) {
    const labels = {
      en: {like:"♡ I Like This Design", liked:"♥ Liked", enquire:"Enquire on WhatsApp", message:"Hello Parvathi Creations! I would like to enquire about this design: ", code:"Design code: ", price:"Price: ₹", description:"Description: ", details:"Please share details."},
      te: {like:"♡ ఈ డిజైన్ నాకు నచ్చింది", liked:"♥ నచ్చింది", enquire:"వాట్సాప్‌లో వివరాలు అడగండి", message:"నమస్కారం పార్వతి క్రియేషన్స్! ఈ డిజైన్ గురించి వివరాలు కావాలి: ", code:"డిజైన్ కోడ్: ", price:"ధర: ₹", description:"వివరణ: ", details:"దయచేసి మరిన్ని వివరాలు పంపండి."},
      hi: {like:"♡ मुझे यह डिज़ाइन पसंद है", liked:"♥ पसंद आया", enquire:"WhatsApp पर पूछताछ करें", message:"नमस्ते पार्वती क्रिएशन्स! मुझे इस डिज़ाइन के बारे में जानकारी चाहिए: ", code:"डिज़ाइन कोड: ", price:"कीमत: ₹", description:"विवरण: ", details:"कृपया और जानकारी साझा करें।"}
    };
    return (labels[pcCurrentLanguage()] || labels.en)[key] || labels.en[key] || "";
  }

  function openDesignPhotoViewer(design) {
    if (!design || !design.imageUrl) return;
    const language = pcCurrentLanguage();
    const labels = {
      en: {close:"Close photo viewer", details:"View Details", previous:"Previous photo", next:"Next photo", photo:"Photo", zoom:"Double-tap to zoom"},
      te: {close:"ఫోటో వీక్షణను మూసివేయండి", details:"వివరాలు చూడండి", previous:"మునుపటి ఫోటో", next:"తదుపరి ఫోటో", photo:"ఫోటో", zoom:"జూమ్ కోసం రెండుసార్లు తాకండి"},
      hi: {close:"फ़ोटो व्यूअर बंद करें", details:"विवरण देखें", previous:"पिछली फ़ोटो", next:"अगली फ़ोटो", photo:"फ़ोटो", zoom:"ज़ूम करने के लिए दो बार टैप करें"}
    };
    const t = labels[language] || labels.en;
    const images = [...new Set([...(design.galleryImages || []), design.imageUrl].filter(url => typeof url === "string" && /^https?:\/\//i.test(url)))];
    if (!images.length) return;
    const previousFocus = document.activeElement;
    const oldOverflow = document.body.style.overflow;
    const overlay = document.createElement("div"); overlay.className = "pc-photo-viewer";
    overlay.setAttribute("role", "dialog"); overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", pcTranslateDesignText(design.name || design.categoryLabel || "Photo viewer", language, "name"));
    const top = document.createElement("div"); top.className = "pc-photo-viewer-top";
    const title = document.createElement("span"); title.className = "pc-photo-viewer-title"; title.textContent = pcTranslateDesignText(design.name || design.categoryLabel || "Parvathi Creations", language, "name");
    const close = document.createElement("button"); close.type = "button"; close.className = "pc-photo-viewer-close"; close.textContent = "×"; close.setAttribute("aria-label", t.close);
    top.append(title, close);
    const stage = document.createElement("div"); stage.className = "pc-photo-viewer-stage";
    const photo = document.createElement("img"); photo.className = "pc-photo-viewer-image"; photo.alt = title.textContent; photo.draggable = false;
    const prev = document.createElement("button"); prev.type = "button"; prev.className = "pc-photo-viewer-arrow pc-photo-viewer-prev"; prev.textContent = "‹"; prev.setAttribute("aria-label", t.previous);
    const next = document.createElement("button"); next.type = "button"; next.className = "pc-photo-viewer-arrow pc-photo-viewer-next"; next.textContent = "›"; next.setAttribute("aria-label", t.next);
    stage.append(photo); if (images.length > 1) stage.append(prev, next);
    const bottom = document.createElement("div"); bottom.className = "pc-photo-viewer-bottom";
    const count = document.createElement("span"); count.className = "pc-photo-viewer-count";
    const hint = document.createElement("span"); hint.className = "pc-photo-viewer-hint"; hint.textContent = t.zoom;
    const details = document.createElement("button"); details.type = "button"; details.className = "pc-photo-viewer-details"; details.textContent = t.details;
    bottom.append(count, hint, details); overlay.append(top, stage, bottom); document.body.append(overlay); document.body.style.overflow = "hidden";
    let active = Math.max(0, images.indexOf(design.imageUrl)); let scale = 1, startX = 0, startY = 0, lastTap = 0, pinchStart = 0, pinchScale = 1;
    function applyZoom() { photo.style.transform = `scale(${scale})`; photo.classList.toggle("is-zoomed", scale > 1.02); }
    function show(index) {
      active = (index + images.length) % images.length; scale = 1; applyZoom();
      setImageWithRecovery(photo, [images[active], ...images.filter((_, i) => i !== active)]);
      count.textContent = `${t.photo} ${active + 1} / ${images.length}`;
      prev.disabled = next.disabled = images.length < 2;
    }
    function dismiss() { document.removeEventListener("keydown", onKey); document.body.style.overflow = oldOverflow; overlay.remove(); if (previousFocus && previousFocus.isConnected) previousFocus.focus(); }
    function onKey(event) {
      if (event.key === "Escape") { event.preventDefault(); dismiss(); }
      else if (event.key === "ArrowLeft" && images.length > 1) show(active - 1);
      else if (event.key === "ArrowRight" && images.length > 1) show(active + 1);
      else if (event.key === "Tab") { event.preventDefault(); (document.activeElement === close ? details : close).focus(); }
    }
    close.addEventListener("click", dismiss);
    prev.addEventListener("click", () => show(active - 1)); next.addEventListener("click", () => show(active + 1));
    details.addEventListener("click", () => { dismiss(); openDesignDetails(design); });
    photo.addEventListener("click", () => { const now = Date.now(); scale = now - lastTap < 320 ? (scale > 1 ? 1 : 2.25) : (scale > 1 ? 1 : scale); lastTap = now; applyZoom(); });
    stage.addEventListener("touchstart", event => {
      if (event.touches.length === 2) { pinchStart = Math.hypot(event.touches[0].clientX-event.touches[1].clientX,event.touches[0].clientY-event.touches[1].clientY); pinchScale = scale; }
      else if (event.touches.length === 1) { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }
    }, {passive:true});
    stage.addEventListener("touchmove", event => {
      if (event.touches.length === 2 && pinchStart) { event.preventDefault(); const distance = Math.hypot(event.touches[0].clientX-event.touches[1].clientX,event.touches[0].clientY-event.touches[1].clientY); scale = Math.min(4, Math.max(1, pinchScale * distance / pinchStart)); applyZoom(); }
    }, {passive:false});
    stage.addEventListener("touchend", event => {
      if (event.changedTouches.length && event.touches.length === 0 && scale <= 1.02 && images.length > 1) {
        const dx = event.changedTouches[0].clientX - startX, dy = event.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.2) show(active + (dx < 0 ? 1 : -1));
      }
      if (!event.touches.length) pinchStart = 0;
    }, {passive:true});
    stage.addEventListener("wheel", event => { event.preventDefault(); scale = Math.min(4, Math.max(1, scale + (event.deltaY < 0 ? .2 : -.2))); applyZoom(); }, {passive:false});
    document.addEventListener("keydown", onKey); show(active); close.focus();
  }

  function openDesignDetails(design) {
    if (!design || !design.imageUrl) return;
    const language = pcCurrentLanguage();
    const labels = {
      en: {close:"Close design details", description:"Description", code:"Design code", price:"Price", enquire:"Enquire on WhatsApp", noDescription:"Please contact us for more details about this design."},
      te: {close:"డిజైన్ వివరాలను మూసివేయండి", description:"వివరణ", code:"డిజైన్ కోడ్", price:"ధర", enquire:"వాట్సాప్‌లో వివరాలు అడగండి", noDescription:"ఈ డిజైన్ గురించి మరిన్ని వివరాల కోసం మమ్మల్ని సంప్రదించండి."},
      hi: {close:"डिज़ाइन विवरण बंद करें", description:"विवरण", code:"डिज़ाइन कोड", price:"कीमत", enquire:"WhatsApp पर पूछताछ करें", noDescription:"इस डिज़ाइन की अधिक जानकारी के लिए हमसे संपर्क करें."}
    };
    const t = labels[language] || labels.en;
    const overlay = document.createElement("div");
    overlay.className = "design-details-overlay";
    overlay.setAttribute("role", "presentation");
    const dialog = document.createElement("section");
    dialog.className = "design-details-dialog";
    dialog.setAttribute("role", "dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("aria-label", pcTranslateDesignText(design.name || design.categoryLabel || "Design details", language, "name"));
    const close = document.createElement("button");
    close.type = "button"; close.className = "design-details-close"; close.textContent = "×";
    close.setAttribute("aria-label", t.close);
    const media = document.createElement("div"); media.className = "design-details-media";
    const photo = document.createElement("img"); photo.className = "design-details-photo"; photo.alt = pcTranslateDesignText(design.name || design.categoryLabel || "Boutique design", language, "name");
    const images = [...new Set([...(design.galleryImages || []), design.imageUrl].filter(url => typeof url === "string" && /^https?:\/\//i.test(url)))];
    let active = 0;
    const thumbnails = document.createElement("div"); thumbnails.className = "design-details-thumbnails";
    function showPhoto(index) {
      active = (index + images.length) % images.length;
      setImageWithRecovery(photo, [images[active], ...images.filter((_, i) => i !== active)]);
      [...thumbnails.children].forEach((button, i) => {
        button.classList.toggle("is-active", i === active);
        button.setAttribute("aria-pressed", String(i === active));
      });
    }
    images.forEach((url, index) => {
      const button = document.createElement("button"); button.type = "button"; button.className = "design-details-thumbnail";
      button.setAttribute("aria-label", (language === "te" ? "ఫోటో " : language === "hi" ? "तस्वीर " : "Photo ") + (index + 1));
      const thumb = document.createElement("img"); thumb.src = url; thumb.alt = ""; thumb.loading = "lazy"; thumb.decoding = "async";
      button.append(thumb); button.addEventListener("click", () => showPhoto(index)); thumbnails.append(button);
    });
    media.append(photo); if (images.length > 1) media.append(thumbnails);
    const info = document.createElement("div"); info.className = "design-details-info";
    const category = document.createElement("p"); category.className = "design-details-category"; category.textContent = pcTranslateDesignText(design.categoryLabel || "Parvathi Creations", language, "category");
    const title = document.createElement("h2"); title.textContent = pcTranslateDesignText(design.name || design.categoryLabel || "Parvathi Creations Design", language, "name");
    info.append(category, title);
    if (design.price) { const price = document.createElement("p"); price.className = "design-details-price"; price.textContent = t.price + (String(design.price).includes("₹") ? " " : " ₹") + String(design.price).replace(/^₹\s*/, ""); info.append(price); }
    if (design.code) { const code = document.createElement("p"); code.className = "design-details-code"; code.textContent = t.code + ": " + design.code; info.append(code); }
    const descriptionHeading = document.createElement("h3"); descriptionHeading.textContent = t.description;
    const description = document.createElement("p"); description.className = "design-details-description"; description.textContent = design.description || t.noDescription;
    info.append(descriptionHeading, description);
    const enquire = document.createElement("button"); enquire.type = "button"; enquire.className = "design-action design-enquire design-details-enquire"; enquire.textContent = t.enquire;
    enquire.addEventListener("click", () => openWhatsApp(design)); info.append(enquire);
    dialog.append(close, media, info); overlay.append(dialog); document.body.append(overlay);
    const previousFocus = document.activeElement;
    function dismiss() { document.removeEventListener("keydown", onKeyDown); overlay.remove(); if (previousFocus && previousFocus.isConnected) previousFocus.focus(); }
    function onKeyDown(event) {
      if (event.key === "Escape") { event.preventDefault(); dismiss(); }
      if (event.key === "Tab") {
        const focusable = [...dialog.querySelectorAll('button:not([disabled]),a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')];
        if (!focusable.length) return;
        const first = focusable[0], last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      }
    }
    close.addEventListener("click", dismiss);
    overlay.addEventListener("click", event => { if (event.target === overlay) dismiss(); });
    document.addEventListener("keydown", onKeyDown);
    showPhoto(0); close.focus();
    Promise.all([pcTranslateDesignTextAsync(design.name || design.categoryLabel, language, "name"), pcTranslateDesignTextAsync(design.categoryLabel, language, "category"), design.description ? pcTranslateDesignTextAsync(design.description, language, "description") : Promise.resolve("")]).then(([translatedName, translatedCategory, translatedDescription]) => {
      if (!overlay.isConnected || pcCurrentLanguage() !== language) return;
      title.textContent = translatedName || title.textContent; category.textContent = translatedCategory || category.textContent;
      if (translatedDescription) description.textContent = translatedDescription;
      dialog.setAttribute("aria-label", translatedName || title.textContent);
    }).catch(() => {});
  }

  /* Automatic translation for new and edited gallery content. Results are cached per
     language and source text, so future admin uploads need no manual translation. */
  const PC_TRANSLATION_CACHE_KEY = "pcAutoTranslationCacheV2";
  const pcTranslationPending = new Map();
  function pcReadTranslationCache() {
    try { const value = JSON.parse(localStorage.getItem(PC_TRANSLATION_CACHE_KEY) || "{}"); return value && typeof value === "object" ? value : {}; }
    catch (_) { return {}; }
  }
  async function pcTranslateDesignTextAsync(value, language, kind) {
    const original = typeof value === "string" ? value.trim() : "";
    if (!original) return original;
    // English is the source language for most records. Translate only text that
    // visibly contains Telugu/Devanagari script when English is selected.
    const containsIndicScript = /[\u0C00-\u0C7F\u0900-\u097F]/.test(original);
    if (language === "en" && !containsIndicScript) return original;
    const known = pcTranslateDesignText(original, language, kind);
    // A phrase match may translate only one word in a longer title or description.
    // Always try the full-text translator first; use the local phrase map only as fallback.
    const cache = pcReadTranslationCache();
    const key = language + "|" + original;
    if (cache[key]) return cache[key];
    if (pcTranslationPending.has(key)) return pcTranslationPending.get(key);
    const task = (async () => {
      try {
        const sourceLanguage = /[\u0C00-\u0C7F]/.test(original) ? "te" : /[\u0900-\u097F]/.test(original) ? "hi" : "en";
        const endpoint = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=" + sourceLanguage + "&tl=" + encodeURIComponent(language) + "&dt=t&q=" + encodeURIComponent(original);
        const controller = new AbortController();
        const timer = window.setTimeout(() => controller.abort(), 15000);
        let response;
        try { response = await fetch(endpoint, { method: "GET", mode: "cors", signal: controller.signal, cache: "no-store" }); }
        finally { window.clearTimeout(timer); }
        if (!response.ok) throw new Error("Translation service returned " + response.status);
        const payload = await response.json();
        const translated = Array.isArray(payload) && Array.isArray(payload[0])
          ? payload[0].map(part => Array.isArray(part) ? part[0] : "").join("").trim() : "";
        if (!translated) throw new Error("Translation service returned empty text");
        cache[key] = translated;
        const keys = Object.keys(cache);
        if (keys.length > 350) keys.slice(0, keys.length - 350).forEach(oldKey => delete cache[oldKey]);
        try { localStorage.setItem(PC_TRANSLATION_CACHE_KEY, JSON.stringify(cache)); } catch (_) {}
        return translated;
      } catch (error) {
        if (window.__PC_TRANSLATION_DEBUG__) console.warn("Automatic gallery translation failed; showing saved text instead.", error);
        return known || original;
      } finally { pcTranslationPending.delete(key); }
    })();
    pcTranslationPending.set(key, task);
    return task;
  }

  function buildCard(design) {
    const card = document.createElement("article");
    card.className = "collection-card uploaded-design";
    card.dataset.category = design.categoryKey;
    card.dataset.designId = design.id;

    const media = document.createElement("div");
    media.className = "card-media";
    const imageButton = document.createElement("button");
    imageButton.type = "button";
    imageButton.className = "design-image-trigger";
    imageButton.setAttribute("aria-label", (pcCurrentLanguage() === "te" ? "డిజైన్ వివరాలు చూడండి: " : pcCurrentLanguage() === "hi" ? "डिज़ाइन विवरण देखें: " : "View details for ") + pcTranslateDesignText(design.name || design.categoryLabel, pcCurrentLanguage(), "name"));
    imageButton.addEventListener("click", () => {
      rememberRecentDesign(design.id);
      trackInterest("view", design);
      openDesignPhotoViewer(design);
    });
    const img = document.createElement("img");
    img.alt = pcTranslateDesignText(design.name || design.categoryLabel, pcCurrentLanguage(), "name") + (pcCurrentLanguage() === "te" ? " డిజైన్" : pcCurrentLanguage() === "hi" ? " डिज़ाइन" : " design");
    img.loading = "lazy";
    img.decoding = "async";
    setImageWithRecovery(img, design.galleryImages && design.galleryImages.length ? design.galleryImages : [design.imageUrl], () => {
      const fallback = document.createElement("div");
      fallback.className = "card-fallback";
      fallback.textContent = TEXT.photoUnavailable;
      imageButton.replaceWith(fallback);
    });
    imageButton.append(img);
    media.append(imageButton);
    card.append(media);

    if (design.featured) {
      const badge = document.createElement("span");
      badge.className = "card-number";
      badge.textContent = TEXT.featured;
      card.append(badge);
    }

    const label = document.createElement("div");
    label.className = "card-label";
    const textWrap = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = pcTranslateDesignText(design.name || design.categoryLabel, pcCurrentLanguage(), "name");
    const sub = document.createElement("p");
    sub.className = "card-category";
    sub.textContent = pcTranslateDesignText(design.categoryLabel, pcCurrentLanguage(), "category");
    textWrap.append(heading, sub);
    label.append(textWrap);
    card.append(label);
    /* Render saved text immediately, then translate uploaded design names/categories
       in the background. This changes only the page, never the Supabase records. */
    const cardLanguage = pcCurrentLanguage();
    Promise.all([
      pcTranslateDesignTextAsync(design.name || design.categoryLabel, cardLanguage, "name"),
      pcTranslateDesignTextAsync(design.categoryLabel, cardLanguage, "category")
    ]).then(([translatedName, translatedCategory]) => {
      if (!card.isConnected || pcCurrentLanguage() !== cardLanguage) return;
      if (translatedName) {
        heading.textContent = translatedName;
        img.alt = translatedName + (cardLanguage === "te" ? " డిజైన్" : cardLanguage === "hi" ? " डिज़ाइन" : " design");
        imageButton.setAttribute("aria-label", (cardLanguage === "te" ? "డిజైన్ వివరాలు చూడండి: " : cardLanguage === "hi" ? "डिज़ाइन विवरण देखें: " : "View details for ") + translatedName);
      }
      if (translatedCategory) sub.textContent = translatedCategory;
    }).catch(() => {});

    const actions = document.createElement("div");
    actions.className = "design-actions";
    const like = document.createElement("button");
    like.type = "button";
    like.className = "design-action design-like";
    const renderLike = () => {
      const liked = readLikedDesigns().includes(design.id);
      like.classList.toggle("is-liked", liked);
      like.setAttribute("aria-pressed", String(liked));
      like.textContent = liked ? pcUiText("liked") : pcUiText("like");
    };
    renderLike();
    like.addEventListener("click", () => {
      const liked = readLikedDesigns();
      const index = liked.indexOf(design.id);
      if (index >= 0) { liked.splice(index, 1); trackInterest("unlike", design); }
      else { liked.push(design.id); trackInterest("like", design); }
      writeLikedDesigns(liked);
      renderLike();
      if (state.view === "saved") render();
    });
    const enquire = document.createElement("button");
    enquire.type = "button";
    enquire.className = "design-action design-enquire";
    enquire.textContent = pcUiText("enquire");
    enquire.addEventListener("click", () => openWhatsApp(design));
    actions.append(like, enquire);
    card.append(actions);
    return card;
  }

  function setStatus(kind, title, help, buttonLabel, onClick) {
    el.status.replaceChildren();
    el.status.hidden = !kind;
    el.status.className = "gallery-status" + (kind ? " is-" + kind : "");
    if (!kind) return;
    const strong = document.createElement("strong");
    strong.textContent = title;
    el.status.append(strong);
    if (help) { const p = document.createElement("p"); p.textContent = help; el.status.append(p); }
    if (buttonLabel) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "design-action status-action"; b.textContent = buttonLabel;
      b.addEventListener("click", onClick);
      el.status.append(b);
    }
  }

  function syncControls() {
    el.filters.querySelectorAll("button[data-filter]").forEach(b => {
      const active = b.dataset.filter === state.category;
      b.classList.toggle("active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    el.featured.setAttribute("aria-pressed", String(state.featuredOnly));
    el.featured.classList.toggle("active", state.featuredOnly);
  }

  function clearFilters() {
    state.category = "all"; state.query = ""; state.sort = "newest"; state.featuredOnly = false;
    el.search.value = ""; el.sort.value = "newest";
    render();
  }

  function finishSkeletonHandoff() {
    const skeletons = [...el.grid.querySelectorAll(".collection-skeleton")];
    if (skeletonHandoffTimer) window.clearTimeout(skeletonHandoffTimer);
    if (!skeletons.length) { el.grid.classList.remove("is-refreshing"); return; }
    window.requestAnimationFrame(() => {
      skeletons.forEach(node => node.classList.add("is-leaving"));
      skeletonHandoffTimer = window.setTimeout(() => {
        skeletons.forEach(node => node.remove());
        el.grid.classList.remove("is-refreshing");
        skeletonHandoffTimer = null;
      }, 320);
    });
  }

  function render() {
    syncControls();
    // Keep placeholders in place until the replacement cards have rendered.
    if (state.status === "loading") {
      const hasCards = !!el.grid.querySelector(".collection-card");
      if (hasCards) {
        // Keep both the last successful cards and their loading placeholders visible.
        el.grid.classList.add("is-refreshing");
      } else {
        el.grid.querySelectorAll(".collection-card").forEach(node => node.remove());
        el.grid.classList.remove("is-refreshing");
      }
    } else {
      el.grid.querySelectorAll(".collection-card").forEach(node => node.remove());
      el.grid.classList.toggle("is-refreshing", !!el.grid.querySelector(".collection-skeleton"));
    }
    if (el.saved && el.recent) {
      const lang = pcCurrentLanguage();
      const labels = {en:{saved:"♡ Saved designs",recent:"◷ Recently viewed",savedOn:"♥ Showing saved designs",recentOn:"◷ Showing recently viewed"},te:{saved:"♡ సేవ్ చేసిన డిజైన్లు",recent:"◷ ఇటీవల చూసినవి",savedOn:"♥ సేవ్ చేసిన డిజైన్లు",recentOn:"◷ ఇటీవల చూసినవి"},hi:{saved:"♡ सेव किए डिज़ाइन",recent:"◷ हाल ही में देखे",savedOn:"♥ सेव किए डिज़ाइन",recentOn:"◷ हाल ही में देखे"}};
      const t = labels[lang] || labels.en;
      el.saved.textContent = state.view === "saved" ? t.savedOn : t.saved;
      el.recent.textContent = state.view === "recent" ? t.recentOn : t.recent;
      el.saved.setAttribute("aria-pressed", String(state.view === "saved"));
      el.recent.setAttribute("aria-pressed", String(state.view === "recent"));
      el.saved.classList.toggle("active", state.view === "saved");
      el.recent.classList.toggle("active", state.view === "recent");
    }
    el.grid.setAttribute("aria-busy", String(state.status === "loading"));
    if (state.status === "loading") {
      setStatus("loading", TEXT.loading);
      // Render a cached catalogue immediately when available. Never leave returning
      // customers staring at placeholders while the fresh Supabase request runs.
      const cachedList = state.designs.length ? visibleDesigns() : [];
      el.grid.querySelectorAll(".collection-card").forEach(node => node.remove());
      if (cachedList.length) {
        const cachedCards = document.createDocumentFragment();
        cachedList.forEach(design => cachedCards.append(buildCard(design)));
        const firstSkeleton = el.grid.querySelector(".collection-skeleton");
        el.grid.insertBefore(cachedCards, firstSkeleton || null);
        el.count.textContent = TEXT.showing(cachedList.length, state.designs.length);
      } else {
        el.count.textContent = "";
      }
      const skeletons = document.createDocumentFragment();
      const targetSkeletonCount = cachedList.length ? 3 : 6;
      const existingSkeletons = [...el.grid.querySelectorAll(".collection-skeleton")];
      existingSkeletons.slice(targetSkeletonCount).forEach(node => node.remove());
      const existingSkeletonCount = Math.min(existingSkeletons.length, targetSkeletonCount);
      const skeletonCount = Math.max(0, targetSkeletonCount - existingSkeletonCount);
      if (cachedList.length) el.grid.classList.add("is-refreshing");
      for (let i = 0; i < skeletonCount; i++) {
        const card = document.createElement("div");
        card.className = "collection-skeleton";
        card.setAttribute("aria-hidden", "true");
        card.innerHTML = '<span class="skeleton-photo"></span><span class="skeleton-line skeleton-title"></span><span class="skeleton-line skeleton-caption"></span>';
        skeletons.append(card);
      }
      el.grid.append(skeletons);
      return;
    }
    if (state.status === "error") { setStatus("error", TEXT.errorTitle, TEXT.errorHelp, TEXT.retry, loadDesigns); el.count.textContent = ""; finishSkeletonHandoff(); return; }
    if (!state.designs.length) { setStatus("empty", TEXT.emptyTitle, TEXT.emptyHelp); el.count.textContent = ""; finishSkeletonHandoff(); return; }
    if (state.offlineFallback) {
      setStatus("error", TEXT.errorTitle, TEXT.errorHelp + (pcCurrentLanguage() === "te" ? " ఆన్‌లైన్ గ్యాలరీ మళ్లీ కనెక్ట్ అయ్యే వరకు నమూనా ఫోటో చూపిస్తున్నాం." : pcCurrentLanguage() === "hi" ? " ऑनलाइन गैलरी दोबारा जुड़ने तक एक नमूना फ़ोटो दिखाई जा रही है।" : " Showing a local sample photo until the online gallery reconnects."), TEXT.retry, loadDesigns);
    } else {
      setStatus(null);
    }
    const list = visibleDesigns();
    el.count.textContent = TEXT.showing(list.length, state.designs.length);
    if (!list.length && state.view === "saved") {
      const lang = pcCurrentLanguage();
      setStatus("empty", lang === "te" ? "ఇంకా సేవ్ చేసిన డిజైన్లు లేవు." : lang === "hi" ? "अभी कोई डिज़ाइन सेव नहीं है।" : "No saved designs yet.",
        lang === "te" ? "మీకు నచ్చిన డిజైన్‌లోని హృదయ గుర్తును నొక్కితే ఇక్కడ కనిపిస్తుంది." : lang === "hi" ? "किसी डिज़ाइन पर दिल के निशान को दबाएँ, वह यहाँ दिखाई देगा।" : "Tap the heart on any design to save it here.",
        lang === "te" ? "అన్ని డిజైన్లు చూడండి" : lang === "hi" ? "सभी डिज़ाइन देखें" : "Browse all designs", () => { state.view = "all"; render(); });
      finishSkeletonHandoff();
      return;
    }
    if (!list.length && state.view === "recent") {
      const lang = pcCurrentLanguage();
      setStatus("empty", lang === "te" ? "ఇటీవల చూసిన డిజైన్లు ఇంకా లేవు." : lang === "hi" ? "अभी हाल ही में देखे गए डिज़ाइन नहीं हैं।" : "No recently viewed designs yet.",
        lang === "te" ? "ఏదైనా డిజైన్‌ను తెరిస్తే అది ఇక్కడ కనిపిస్తుంది." : lang === "hi" ? "किसी डिज़ाइन को खोलें, वह यहाँ दिखाई देगा।" : "Open a design to see it listed here.",
        lang === "te" ? "అన్ని డిజైన్లు చూడండి" : lang === "hi" ? "सभी डिज़ाइन देखें" : "Browse all designs", () => { state.view = "all"; render(); });
      finishSkeletonHandoff();
      return;
    }
    if (!list.length) { setStatus("empty", TEXT.noMatchTitle, TEXT.noMatchHelp, TEXT.clearFilters, clearFilters); el.grid.querySelectorAll(".collection-skeleton").forEach(node => node.remove()); el.grid.classList.remove("is-refreshing"); return; }
    setStatus(null);
    const frag = document.createDocumentFragment();
    list.forEach(d => frag.append(buildCard(d)));
    const firstSkeleton = el.grid.querySelector(".collection-skeleton");
    el.grid.insertBefore(frag, firstSkeleton || null);
    finishSkeletonHandoff();
  }


  document.addEventListener("parvathi-language-changed", function () {
    const heroKicker = document.querySelector(".hero-slide-kicker");
    if (heroKicker) {
      const isFestival = /FESTIVAL GREETINGS|పండుగ శుభాకాంక్షలు|त्योहार की शुभकामनाएँ/.test(heroKicker.textContent);
      heroKicker.textContent = isFestival
        ? (pcCurrentLanguage() === "te" ? "పండుగ శుభాకాంక్షలు" : pcCurrentLanguage() === "hi" ? "त्योहार की शुभकामनाएँ" : "FESTIVAL GREETINGS")
        : (pcCurrentLanguage() === "te" ? "శ్రద్ధతో రూపొందించాం" : pcCurrentLanguage() === "hi" ? "सावधानी से बनाया गया" : "MADE WITH CARE");
    }
    applyGalleryLanguage(document.documentElement.lang || "en");
    const lang = pcCurrentLanguage();
    if (el.saved && el.recent) {
      const labels = {
        en: {saved:"♡ Saved designs", recent:"◷ Recently viewed", savedOn:"♥ Showing saved designs", recentOn:"◷ Showing recently viewed"},
        te: {saved:"♡ సేవ్ చేసిన డిజైన్లు", recent:"◷ ఇటీవల చూసినవి", savedOn:"♥ సేవ్ చేసిన డిజైన్లు", recentOn:"◷ ఇటీవల చూసినవి"},
        hi: {saved:"♡ सेव किए डिज़ाइन", recent:"◷ हाल ही में देखे", savedOn:"♥ सेव किए डिज़ाइन", recentOn:"◷ हाल ही में देखे"}
      };
      const t = labels[lang] || labels.en;
      el.saved.textContent = state.view === "saved" ? t.savedOn : t.saved;
      el.recent.textContent = state.view === "recent" ? t.recentOn : t.recent;
    }
    if (state.status !== "loading" && el.grid) render();
    // Re-render even an empty hero list so its local fallback copy follows the selected language.
    initHeroSlider(heroSlides);
  });

  // Apply the active language once this listener is registered, not only after the next manual switch.
  document.dispatchEvent(new Event("parvathi-language-changed"));

  /* ---------- Homepage hero slider: only real Supabase design uploads ---------- */
  function initHeroSlider(designs) {
    const root = document.getElementById("heroSlider");
    const image = document.getElementById("heroSlideImage");
    const name = document.getElementById("heroSlideName");
    const category = document.getElementById("heroSlideCategory");
    const dots = document.getElementById("heroSlideDots");
    const count = document.getElementById("heroSlideCount");
    if (!root || !image || !dots) return;
    if (heroSlideTimer) { window.clearInterval(heroSlideTimer); heroSlideTimer = null; }
    heroSlides = Array.isArray(designs) ? designs : [];
    const availableSlides = heroSlides.filter(d => d && !d.hidden && /^https?:\/\//i.test(d.imageUrl || ""));
    /* Prefer designs marked Featured in Admin, but fall back to all visible uploaded designs so the hero never disappears just because none are featured. */
    const featuredSlides = availableSlides.filter(d => d.featured);
    const slides = featuredSlides.length ? featuredSlides : availableSlides;
    if (!slides.length) {
      /* Keep the hero visible during an empty gallery or temporary Supabase outage. */
      root.hidden = false;
      root.classList.add("is-single");
      image.src = "sareejpg.jpg";
      image.alt = "Parvathi Creations boutique design";
      const fallbackLanguage = pcCurrentLanguage();
      if (name) name.textContent = fallbackLanguage === "te" ? "మీ కోసం శ్రద్ధగా రూపొందించిన డిజైన్లు" : fallbackLanguage === "hi" ? "आपके लिए प्यार से तैयार डिज़ाइन" : "Thoughtfully Made, Beautifully Yours";
      if (category) category.textContent = fallbackLanguage === "te" ? "కస్టమ్ కుట్టు మరియు ప్రత్యేక దుస్తులు" : fallbackLanguage === "hi" ? "कस्टम सिलाई और खास परिधान" : "Custom stitching & occasionwear";
      image.alt = fallbackLanguage === "te" ? "పార్వతి క్రియేషన్స్ బుటిక్ డిజైన్" : fallbackLanguage === "hi" ? "पार्वती क्रिएशन्स बुटीक डिज़ाइन" : "Parvathi Creations boutique design";
      const fallbackKicker = root.querySelector(".hero-slide-kicker");
      if (fallbackKicker) fallbackKicker.textContent = fallbackLanguage === "te" ? "శ్రద్ధతో రూపొందించాం" : fallbackLanguage === "hi" ? "सावधानी से बनाया गया" : "MADE WITH CARE";
      if (dots) dots.replaceChildren();
      if (count) count.textContent = "";
      // Keep the fallback kicker translated; do not overwrite the localized label.
      const kicker = root.querySelector(".hero-slide-kicker");
      if (kicker) kicker.textContent = fallbackLanguage === "te" ? "శ్రద్ధతో రూపొందించాం" : fallbackLanguage === "hi" ? "सावधानी से बनाया गया" : "MADE WITH CARE";
      [document.getElementById("heroSlidePrev"), document.getElementById("heroSlideNext")].forEach(button => {
        if (button) button.hidden = true;
      });
      return;
    }
    root.hidden = false;
    heroSlideIndex = Math.min(heroSlideIndex, slides.length - 1);
    dots.replaceChildren();
    slides.forEach((design, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "hero-slide-dot";
      dot.setAttribute("aria-label", (pcCurrentLanguage() === "te" ? "డిజైన్ చూడండి " : pcCurrentLanguage() === "hi" ? "डिज़ाइन देखें " : "Show design ") + (index + 1) + ": " + pcTranslateDesignText(design.name || design.categoryLabel || "Boutique design", pcCurrentLanguage(), "name"));
      dot.addEventListener("click", () => { heroSlideIndex = index; showSlide(); restartTimer(); });
      dots.append(dot);
    });
    function showSlide() {
      const design = slides[heroSlideIndex];
      // Restart the entrance animation for each manual or automatic slide change.
      root.classList.remove("is-transitioning");
      void root.offsetWidth;
      root.classList.add("is-transitioning");
      const kicker = root.querySelector(".hero-slide-kicker");
      const activeLanguage = pcCurrentLanguage();
      if (kicker) kicker.textContent = design.isFestivalBanner
        ? (activeLanguage === "te" ? "పండుగ శుభాకాంక్షలు" : activeLanguage === "hi" ? "त्योहार की शुभकामनाएँ" : "FESTIVAL GREETINGS")
        : (activeLanguage === "te" ? "శ్రద్ధతో రూపొందించాం" : activeLanguage === "hi" ? "सावधानी से बनाया गया" : "MADE WITH CARE");
      image.alt = [pcTranslateDesignText(design.name, activeLanguage, "name"), pcTranslateDesignText(design.categoryLabel, activeLanguage, "category"), activeLanguage === "te" ? "పార్వతి క్రియేషన్స్ డిజైన్" : activeLanguage === "hi" ? "पार्वती क्रिएशन्स डिज़ाइन" : "Parvathi Creations design"].filter(Boolean).join(" — ");
      setImageWithRecovery(image, [design.imageUrl, ...(design.galleryImages || [])], () => {
        image.onerror = null;
        image.src = "sareejpg.jpg";
      });
      name.textContent = pcTranslateDesignText(design.name || design.categoryLabel || "A design made with care", activeLanguage, "name");
      category.textContent = pcTranslateDesignText(design.categoryLabel || "Parvathi Creations", activeLanguage, "category");
      /* Keep the hero synchronous; no remote translation requests on page load. */
      count.textContent = String(heroSlideIndex + 1).padStart(2, "0") + " / " + String(slides.length).padStart(2, "0");
      Array.from(dots.children).forEach((dot, index) => {
        dot.classList.toggle("active", index === heroSlideIndex);
        if (index === heroSlideIndex) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
      const multiple = slides.length > 1;
      root.classList.toggle("is-single", !multiple);
    }
    function move(step) { heroSlideIndex = (heroSlideIndex + step + slides.length) % slides.length; showSlide(); }
    const prev = document.getElementById("heroSlidePrev");
    const next = document.getElementById("heroSlideNext");
    if (prev) prev.onclick = () => { move(-1); restartTimer(); };
    if (next) next.onclick = () => { move(1); restartTimer(); };
    function restartTimer() {
      if (heroSlideTimer) window.clearInterval(heroSlideTimer);
      heroSlideTimer = null;
      if (slides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        heroSlideTimer = window.setInterval(() => move(1), 5500);
      }
    }
    // Assign handlers instead of stacking listeners each time the language or data refreshes.
    root.onmouseenter = () => { if (heroSlideTimer) window.clearInterval(heroSlideTimer); heroSlideTimer = null; };
    root.onmouseleave = restartTimer;
    root.onfocusin = () => { if (heroSlideTimer) window.clearInterval(heroSlideTimer); heroSlideTimer = null; };
    root.onfocusout = restartTimer;

    // Support natural horizontal swipes on phones without interfering with vertical scrolling.
    if (!root.dataset.pcSwipeBound) {
      let swipeStart = null;
      root.addEventListener("pointerdown", event => {
        if (event.pointerType === "mouse") return;
        swipeStart = { x: event.clientX, y: event.clientY };
      }, { passive: true });
      root.addEventListener("pointerup", event => {
        if (!swipeStart) return;
        const dx = event.clientX - swipeStart.x;
        const dy = event.clientY - swipeStart.y;
        swipeStart = null;
        if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25) {
          move(dx < 0 ? 1 : -1);
          restartTimer();
        }
      }, { passive: true });
      root.addEventListener("pointercancel", () => { swipeStart = null; }, { passive: true });
      root.dataset.pcSwipeBound = "true";
    }
    showSlide();
    restartTimer();
  }

  /* ---------- Loading from Supabase ---------- */
  const PC_GALLERY_CACHE_KEY = "pcGalleryCacheV1";

  function readGalleryCache() {
    try {
      const saved = JSON.parse(localStorage.getItem(PC_GALLERY_CACHE_KEY) || "null");
      return Array.isArray(saved) ? saved : null;
    } catch (_) { return null; }
  }

  async function loadDesigns() {
    if (loading) return;
    loading = true;

    // Show the last successful catalogue immediately while the live request runs.
    const cachedRows = readGalleryCache();
    if (cachedRows && cachedRows.length) {
      const cached = cachedRows.map(toDesign);
      state.designs = cached.filter(d => !d.hidden && d.imageUrl && !d.isFestivalBanner);
      state.offlineFallback = false;
      initHeroSlider(cached.filter(d => !d.hidden && d.imageUrl));
      // Keep cached cards on screen, but show a small skeleton handoff while fresh data is fetched.
      state.status = "loading";
      render();
    } else {
      state.status = "loading";
      render();
    }

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 10000);
    try {
      if (!window.supabase || typeof window.supabase.createClient !== "function") throw new Error("Supabase library not available");
      const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
      const { data, error } = await client.from("designs")
        .select("id,created_at,category,name,description,image_url,featured,hidden,design_code,price,image_urls")
        .order("created_at", { ascending: false })
        .limit(100)
        .abortSignal(controller.signal);
      if (error) throw error;
      const rows = Array.isArray(data) ? data : [];
      try { localStorage.setItem(PC_GALLERY_CACHE_KEY, JSON.stringify(rows)); } catch (_) {}
      const all = rows.map(toDesign);
      const noImage = all.filter(d => !d.hidden && !d.imageUrl).map(d => d.id);
      const odd = all.filter(d => !d.hidden && d.imageUrl && d.categoryKey === cats.UNCATEGORIZED).map(d => d.id + " (" + JSON.stringify(d.categoryRaw) + ")");
      if (noImage.length) console.warn("Parvathi Creations: designs skipped (no valid image URL), ids:", noImage.join(", "));
      if (odd.length) console.warn("Parvathi Creations: designs with an unrecognised category are shown only under All Designs, ids:", odd.join(", "));
      state.designs = all.filter(d => !d.hidden && d.imageUrl && !d.isFestivalBanner);
      state.offlineFallback = false;
      initHeroSlider(all.filter(d => !d.hidden && d.imageUrl));
      state.status = "ready";
    } catch (error) {
      console.error("Parvathi Creations: could not refresh designs.", error);
      if (state.designs.length) {
        // Keep cached designs visible; do not replace a usable gallery with a blank error.
        state.offlineFallback = true;
        state.status = "ready";
      } else {
        const fallbackCategory = cats.keyFor("Sarees & Tassels");
        const fallbackLabel = cats.labelFor(fallbackCategory);
        state.designs = [{
          id: "local-featured-saree", name: "Featured Saree Design",
          categoryRaw: "Sarees & Tassels", categoryKey: fallbackCategory, categoryLabel: fallbackLabel,
          description: "Explore Parvathi Creations. Contact us on WhatsApp for current designs.",
          code: "", price: "", imageUrl: "sareejpg.jpg", galleryImages: ["sareejpg.jpg"],
          featured: true, hidden: false, created: 0, numericId: 0, isFestivalBanner: false
        }];
        state.offlineFallback = true;
        initHeroSlider([]);
        state.status = "ready";
      }
    } finally {
      window.clearTimeout(timeoutId);
      loading = false;
      render();
    }
  }


  /* ---------- Controls ---------- */
  function initGalleryControls() {
    el.grid = document.querySelector(".collection-grid");
    el.filters = document.querySelector(".gallery-filters");
    el.status = document.getElementById("galleryStatus");
    el.search = document.getElementById("gallerySearch");
    el.sort = document.getElementById("gallerySort");
    el.featured = document.getElementById("galleryFeatured");
    el.count = document.getElementById("galleryCount");
    el.saved = document.getElementById("gallerySaved");
    el.recent = document.getElementById("galleryRecent");
    if (!el.grid || !el.filters || !el.status || !el.search || !el.sort || !el.featured || !el.count || !el.saved || !el.recent) return false;

    const makeButton = (key, label) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "filter-btn"; b.dataset.filter = key; b.textContent = label;
      b.setAttribute("aria-pressed", "false");
      return b;
    };
    el.filters.replaceChildren(makeButton("all", TEXT.all), ...cats.list.map(c => makeButton(c.key, c.label)));
    el.filters.addEventListener("click", event => {
      const button = event.target.closest("button[data-filter]");
      if (!button || !el.filters.contains(button)) return;
      const key = button.dataset.filter;
      if (key !== "all" && !cats.isKnownKey(key)) return;
      state.category = key;
      render();
    });

    let timer = null;
    el.search.placeholder = TEXT.searchPlaceholder;
    el.search.setAttribute("aria-label", TEXT.searchLabel);
    el.search.addEventListener("input", () => {
      clearTimeout(timer);
      timer = setTimeout(() => { state.query = el.search.value; render(); }, 120);
    });
    el.sort.setAttribute("aria-label", TEXT.sortLabel);
    el.sort.replaceChildren(
      new Option(TEXT.sortNewest, "newest"), new Option(TEXT.sortOldest, "oldest"), new Option(TEXT.sortName, "name"));
    el.sort.addEventListener("change", () => { state.sort = el.sort.value; render(); });
    el.featured.textContent = TEXT.featuredOnly;
    el.featured.addEventListener("click", () => { state.featuredOnly = !state.featuredOnly; render(); });
    el.saved.addEventListener("click", () => { state.view = state.view === "saved" ? "all" : "saved"; render(); });
    el.recent.addEventListener("click", () => { state.view = state.view === "recent" ? "all" : "recent"; render(); });
    return true;
  }

  /* ---------- Page behaviour (unchanged from the previous version) ---------- */
  function initSmoothScrolling() {
    document.addEventListener("click", event => {
      const link = event.target.closest("a[href^='#']");
      if (!link) return;
      const href = link.getAttribute("href");
      if (!href || href === "#") {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const target = document.getElementById(href.slice(1));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      if (window.history && window.history.replaceState) window.history.replaceState(null, "", href);
    });
  }

  function initNavigationState() {
    const sections = [...document.querySelectorAll("main section[id]")];
    const links = [...document.querySelectorAll(".main-nav a[href^='#']")];
    if (!sections.length || !links.length) return;
    function update() {
      let current = sections[0].id;
      const threshold = window.scrollY + Math.min(180, window.innerHeight * 0.25);
      sections.forEach(section => { if (section.offsetTop <= threshold) current = section.id; });
      links.forEach(link => {
        const active = link.getAttribute("href") === "#" + current;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries, instance) => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("active"); instance.unobserve(entry.target); }
      }), { threshold: 0.08 });
      items.forEach(item => observer.observe(item));
    } else items.forEach(item => item.classList.add("active"));
  }

  function init() {
    initSmoothScrolling();
    initNavigationState();
    initReveal();
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
    if (initGalleryControls()) loadDesigns();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init, { once: true });
  else init();


})();
