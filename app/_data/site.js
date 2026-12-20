// ============================================================================
// Central content for the whole site. Everything the business owner may want
// to edit (phone numbers, menu prices, services, gallery images) lives here so
// it can be changed in ONE place without touching the page layouts.
// ============================================================================

export const site = {
  name: "Shri Shubh Events & Catering", // primary brand (independent catering & events)
  brandSub: "Kusum Devi Marriage Garden", // venue shown under the brand
  venue: "Kusum Devi Marriage Garden", // a separate, independently-run venue we also offer
  tagline: "Where Celebrations Become Memories",
  shortIntro:
    "Premium vegetarian catering and complete event planning for weddings, receptions and celebrations — brought to any marriage garden or venue you choose. We also host at our own Kusum Devi Marriage Garden.",
  phonePrimary: "+91 9039183364",
  phoneSecondary: "+91 9685274963",
  whatsapp: "9039183364", // digits only, for the wa.me link
  address: "Behind Jail Road, Royal City, Vidisha",
  mapQuery: "Kusum Devi Marriage Garden",
  hours: "Open daily · 24 hours",
  established: "Serving families since 2009",
};

// A few reliable, elegant photos used across the site. Replace the URLs with
// the garden's own photos (drop them in /public/images and use "/images/x.jpg").
export const images = {
  // Indian wedding & celebration photos (Unsplash — free to use).
  heroA:
    "https://images.unsplash.com/photo-1587271407850-8d438ca9fdf2?auto=format&fit=crop&w=1600&q=80", // grand lit reception hall
  heroB:
    "https://images.unsplash.com/photo-1587271315307-eaebc181c749?auto=format&fit=crop&w=1600&q=80", // bride in red & gold
  mandap:
    "https://images.unsplash.com/photo-1587271636175-90d58cdad458?auto=format&fit=crop&w=1200&q=80", // floral wedding mandap
  reception:
    "https://images.unsplash.com/photo-1601482441062-b9f13131f33a?auto=format&fit=crop&w=1200&q=80", // illuminated reception stage
  lights:
    "https://images.unsplash.com/photo-1513625047154-f390b1b0df20?auto=format&fit=crop&w=1200&q=80", // fairy-light evening
  garden:
    "https://images.unsplash.com/photo-1610425303802-f09737e52e28?auto=format&fit=crop&w=1200&q=80", // open garden dining setup
  foodSpread:
    "https://images.unsplash.com/photo-1588644525273-f37b60d78512?auto=format&fit=crop&w=1200&q=80", // Indian catering spread
  thali:
    "https://images.unsplash.com/photo-1589778655375-3e622a9fc91c?auto=format&fit=crop&w=1200&q=80", // festive Indian thali
  sweets:
    "https://images.unsplash.com/photo-1649140041688-0f75446e707e?auto=format&fit=crop&w=1200&q=80", // Indian sweets & snacks
  flowers:
    "https://images.unsplash.com/photo-1589463349208-95817c91f971?auto=format&fit=crop&w=1200&q=80", // marigold floral décor
  table:
    "https://images.unsplash.com/photo-1565556250026-9ba22083e3e0?auto=format&fit=crop&w=1200&q=80", // guest dining tables
  stage:
    "https://images.unsplash.com/photo-1591203281954-23fa2ff8ef18?auto=format&fit=crop&w=1200&q=80", // grand decorated stage
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/decorations", label: "Decorations" },
  { href: "/menu", label: "Menu & Pricing" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
  { href: "/about", label: "About Us" },
];

// ---------------------------------------------------------------------------
// Occasions we host
// ---------------------------------------------------------------------------
export const occasions = [
  {
    icon: "rings",
    title: "Weddings",
    text: "Grand mandaps, royal stage décor and flawless catering for your big day.",
  },
  {
    icon: "goblet",
    title: "Receptions",
    text: "Elegant evening setups with designer lighting and live food counters.",
  },
  {
    icon: "cake",
    title: "Birthday Parties",
    text: "Playful, colourful themes and a menu kids and elders both adore.",
  },
  {
    icon: "heart",
    title: "Anniversaries",
    text: "Intimate, romantic settings to celebrate a lifetime together.",
  },
  {
    icon: "cap",
    title: "Farewell & Reunions",
    text: "Memorable gatherings with vibrant décor and crowd-favourite cuisine.",
  },
  {
    icon: "diya",
    title: "Ceremonies & Poojas",
    text: "Traditional arrangements with sattvic catering and serene ambience.",
  },
];

// ---------------------------------------------------------------------------
// Services / what the package includes
// ---------------------------------------------------------------------------
export const services = [
  {
    icon: "leaf",
    title: "Our Venue (Optional)",
    text: "Need a setting? Our own Kusum Devi Marriage Garden offers spacious, well-kept lawns and halls — or we'll happily cater at any venue you prefer.",
    points: [
      "Open lawn & covered hall",
      "Hosts 100 to 1000+ guests",
      "Ample parking & backup power",
      "Or bring us to your venue",
    ],
  },
  {
    icon: "palette",
    title: "Theme Decoration",
    text: "From royal Rajwada themes to floral fantasies — our designers craft a setting that matches your dream.",
    points: [
      "Custom stage & mandap",
      "Fresh & artificial florals",
      "Entry & pathway décor",
      "Photo-booth corners",
    ],
  },
  {
    icon: "sparkle",
    title: "Designer Lighting",
    text: "Warm chandeliers, fairy lights and façade illumination that turn the venue magical after sundown.",
    points: [
      "Ambient mood lighting",
      "Façade & tree lighting",
      "Stage spotlights",
      "Energy-efficient setups",
    ],
  },
  {
    icon: "cloche",
    title: "Premium Catering",
    text: "Shri Shubh Catering serves multi-cuisine vegetarian feasts cooked fresh by expert chefs with live counters.",
    points: [
      "Veg & Jain menus",
      "Live food counters",
      "Trained serving staff",
      "Hygienic preparation",
    ],
  },
  {
    icon: "chair",
    title: "Seating & Setup",
    text: "Comfortable guest seating, dining arrangements and tasteful furniture to suit the occasion.",
    points: [
      "Banquet & round seating",
      "Dining tables & buffet",
      "Sofa lounges",
      "Clean washrooms",
    ],
  },
  {
    icon: "shield",
    title: "Complete Hosting",
    text: "One trusted team manages garden, décor, lighting and food — so your family relaxes and enjoys.",
    points: [
      "Single point of contact",
      "On-time execution",
      "Dedicated event manager",
      "Stress-free planning",
    ],
  },
];

// ---------------------------------------------------------------------------
// Decoration themes
// ---------------------------------------------------------------------------
export const decorThemes = [
  {
    name: "Royal Rajwada",
    img: images.stage,
    desc: "Regal maroon & gold stage with traditional motifs.",
    slug: "royal-rajwada",
  },
  {
    name: "Floral Paradise",
    img: images.flowers,
    desc: "Cascading fresh flowers in blush and ivory.",
    slug: "floral-paradise",
  },
  {
    name: "Grand Mandap",
    img: images.mandap,
    desc: "Ornate wedding mandap for sacred ceremonies.",
    slug: "grand-mandap",
  },
  {
    name: "Fairy-Light Evening",
    img: images.lights,
    desc: "Thousands of warm lights for a dreamy reception.",
    slug: "fairy-light-evening",
  },
  {
    name: "Garden Elegance",
    img: images.garden,
    desc: "Open-lawn setups framed by greenery.",
    slug: "garden-elegance",
  },
  {
    name: "Reception Luxe",
    img: images.reception,
    desc: "Chic, modern evening décor with soft glow.",
    slug: "reception-luxe",
  },
];

// ---------------------------------------------------------------------------
// Royal Rajwada — dedicated theme showcase page (/decorations/royal-rajwada)
// Authentic Rajasthani royal (Rajwada) style wedding imagery.
// ---------------------------------------------------------------------------
const u = (id, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const rajwada = {
  hero: u("1729237261091-bae8eba0c60c", 1600), // ornate palace banquet hall
  intro: "/images/rajwada-intro.png", // grand red & gold palace entrance (owner photo)
  tagline: "The Grandeur of Rajasthani Royalty",
  intro1:
    "Inspired by the majestic palaces of Rajasthan — the havelis of Udaipur, the forts of Jaipur and Jodhpur — the Royal Rajwada theme turns your celebration into a scene straight from a maharaja's darbar. Every corner breathes opulence: regal jewel tones, hand-carved jharokhas, golden thrones, cascading marigolds and the warm glow of a thousand lamps.",
  intro2:
    "This is not just a decoration — it is a complete royal experience. From the moment your guests arrive at the palace gate to the last bite of ghewar, we recreate the romance, the music and the grandeur of Rajputana. Below is everything that goes into a Rajwada celebration, explained in full.",

  // Signature Rajwada colour palette
  palette: [
    { name: "Royal Maroon", hex: "#6a1b2d" },
    { name: "Regal Gold", hex: "#c8a24c" },
    { name: "Rajputana Red", hex: "#9e1b32" },
    { name: "Peacock Blue", hex: "#1f5f7a" },
    { name: "Emerald Green", hex: "#1f6b4f" },
    { name: "Marigold Orange", hex: "#e8820c" },
  ],

  // Detailed walkthrough sections (rendered as alternating image + text)
  sections: [
    {
      eyebrow: "Step 1 · The Welcome",
      title: "The Grand Entrance — Swagat Dwar",
      img: "/images/rajwada-entrance.png", // grand illuminated swagat dwar (owner photo)
      text: "The journey into royalty begins at the gate. We build a majestic palace-style entrance (swagat dwar) with cusped Rajputana arches, carved frames and curtains of fresh marigold. The pathway is lined with rose petals, brass urlis and flickering diyas.",
      points: [
        "Palace-style welcome gate with cusped arches & carved jharokhas",
        "Fresh marigold & genda-phool curtains",
        "Dhol, nagada & shehnai players at the entry",
        "Safa (turban) & tilak welcome for every guest",
        "Rose-petal walkway lined with brass urlis & diyas",
        "Optional camel, horse or palki for a royal arrival",
      ],
    },
    {
      eyebrow: "Step 2 · The Centrepiece",
      title: "The Jharokha Stage & Royal Backdrop",
      img: "/images/rajwada-stage.png", // ornate jharokha stage with floral canopy (owner photo)
      text: "The stage is the heart of a Rajwada setting. We craft a grand darbar backdrop with carved jharokha frames, palace pillars and flowing drapes in rich jewel tones, finished with brass and gold accents, mirror-work and gota-patti detailing.",
      points: [
        "Hand-carved jharokha frames & Bollywood-style pillars",
        "Jewel-tone drapes with gold borders",
        "Mirror work, gota-patti & jaali detailing",
        "Peacock feathers, birdcages & brass accents",
        "Jewel-tone floral arrangements & candles",
        "Fully customised to your wedding colours",
      ],
    },
    {
      eyebrow: "Step 3 · The Grand Arrival",
      title: "A Royal Baraat Fit for a King",
      img: u("1645856052472-95fe99103c11"), // groom on horse
      text: "The groom arrives like a true Rajput — on a beautifully decorated horse (ghodi), led by a band of dhol and nagada, with guests dancing in colourful safas. We arrange the ghodi, the royal welcome and the lighting for a show-stopping entry.",
      points: [
        "Decorated ghodi (horse) — camel or vintage car optional",
        "Live band, dhol, nagada & brass band",
        "Safa & kalgi for the groom and guests",
        "Phoolon ki chaadar & sehra for the groom",
        "Fireworks, phooljhadi & petal showers",
      ],
    },
    {
      eyebrow: "Step 4 · The Royal Feast",
      title: "Rajasthani Royal Cuisine",
      img: u("1560117531-2304cfbbe9f6"), // brass-pot food counter
      text: "A Rajwada feast is a celebration in itself. Our pure-vegetarian royal kitchen serves authentic Rajasthani delicacies in gleaming brass handis and silver thalis — the flavours of a maharaja's banquet, cooked fresh for your guests.",
      points: [
        "Dal Baati Churma & Churma Ladoo",
        "Gatte ki Sabzi, Ker Sangri & Panchmel Dal",
        "Bajre ki Roti, Missi Roti & Bati",
        "Pyaaz Kachori, Mirchi Vada & Dal Pakwan",
        "Ghewar, Malpua, Rabri & Moong Dal Halwa",
        "Served in brass handis, kulhads & silver thalis",
      ],
    },
    {
      eyebrow: "Step 5 · The Experience",
      title: "Royal Food, Chaat & Salad Counters",
      img: "/images/rajwada-food-counter.jpg", // royal live food counter with attendant (owner photo)
      text: "Styled like a royal kitchen, our live counters turn dining into an experience. From a kulhad welcome-drink bar to an artfully carved salad station and a live sweet counter, every stall is a feast for the eyes as much as the palate.",
      points: [
        "Kulhad welcome-drink bar — Jaljeera, Chaas, Thandai, Aam Panna",
        "Live chaat counter — Gol Gappe, Tikki, Dahi Bhalla",
        "Royal salad & vegetable-carving display station",
        "Mirchi vada, kachori & tandoor live counters",
        "Live ghewar, jalebi & malpua sweet counter",
        "Paan & mukhwas corner to end the feast",
      ],
    },
  ],

  // Folk entertainment (feature cards — the soul of Rajasthan)
  folk: [
    {
      icon: "puppet",
      title: "Kathputli Puppet Show",
      text: "Traditional Rajasthani string-puppet shows that delight guests of all ages.",
    },
    {
      icon: "dancer",
      title: "Kalbeliya Dancers",
      text: "The mesmerising 'snake dance' of Rajasthan in swirling black-and-mirror ghagras.",
    },
    {
      icon: "music",
      title: "Langa–Manganiyar Music",
      text: "Soulful folk musicians on sarangi, dholak and khartal fill the air with Rajputana melodies.",
    },
    {
      icon: "flame",
      title: "Chari & Fire Dance",
      text: "Dramatic folk performances with brass pots and fire — a royal spectacle after dark.",
    },
  ],

  // Signature décor details / props grid
  details: [
    { icon: "diamond", title: "Mirror & Gota-Patti Work" },
    { icon: "feather", title: "Peacock Feather Accents" },
    { icon: "vase", title: "Antique Brass Urlis & Lamps" },
    { icon: "arch", title: "Carved Jharokha Frames" },
    { icon: "flower", title: "Marigold & Genda Strings" },
    { icon: "lantern", title: "Hanging Birdcage Lanterns" },
    { icon: "diya", title: "Diyas & Floating Candles" },
    { icon: "gift", title: "Mojari & Bangle Favours" },
  ],

  includes: [
    "Grand palace welcome gate (swagat dwar)",
    "Jharokha-style stage with carved backdrop",
    "Temple-style mandap with floral canopy",
    "Decorated ghodi & royal baraat setup",
    "Rajasthani lounge & themed guest seating",
    "Pure-veg Rajasthani royal menu",
    "Live kulhad drink, chaat, salad & sweet counters",
    "Marigold, rose & drape floral décor",
    "Mirror-work, gota-patti & brass props",
    "Chandeliers, birdcage lights & diya pathways",
    "Safa & tilak welcome for guests",
    "Traditional favours (mojari, bangles)",
  ],

  gallery: [
    { img: u("1756190564669-215843660e93"), label: "Palatial Entrance" },
    { img: u("1605553426886-c0a99033fda0"), label: "Royal Darbar Stage" },
    { img: u("1645856052472-95fe99103c11"), label: "Royal Baraat" },
    { img: u("1708606811579-23b18fc48007"), label: "Ornate Mandap" },
    { img: u("1587271636175-90d58cdad458"), label: "Floral Mandap" },
    { img: u("1697155406121-9f327348c43a"), label: "Rajasthani Delicacies" },
    { img: u("1527354810718-570e0711dbfb"), label: "Live Food Counters" },
    { img: u("1729603370274-1dc63049e616"), label: "Royal Sweets" },
    { img: u("1722952934708-749c22eb2e58"), label: "Regal Ambience" },
    { img: u("1587271407850-8d438ca9fdf2"), label: "Grand Banquet Hall" },
    { img: u("1665960213508-48f07086d49c"), label: "The Royal Couple" },
  ],
};

// ---------------------------------------------------------------------------
// Décor themes — each with its own dedicated showcase page.
// Keyed by slug; rendered by /decorations/[slug]/page.js.
// (Royal Rajwada has its own richer, hand-built page.)
// ---------------------------------------------------------------------------
export const themes = {
  "floral-paradise": {
    name: "Floral Paradise",
    eyebrow: "Floral Theme",
    tagline: "A Dream Draped in Fresh Flowers",
    hero: u("1526047932273-341f2a7631f9", 1600),
    intro: "/images/floral-intro.png", // grand floral venue with marigold walkway (owner photo)
    intro1:
      "Floral Paradise is romance in full bloom. Blush roses, ivory orchids, soft hydrangeas and cascading foliage turn your celebration into an enchanted garden. Every surface — the stage, the mandap, the walkways and the tables — is dressed in fresh flowers, in the palette of your dreams.",
    intro2:
      "Delicate, dreamy and endlessly elegant, this theme is perfect for couples who love soft pastels and timeless beauty. Below is everything that goes into a Floral Paradise setting, explained in full.",
    palette: [
      { name: "Blush Pink", hex: "#e7b4b8" },
      { name: "Ivory White", hex: "#f6efe6" },
      { name: "Soft Peach", hex: "#f0c9a8" },
      { name: "Sage Green", hex: "#9bae8f" },
      { name: "Champagne Gold", hex: "#d8bd87" },
      { name: "Dusty Rose", hex: "#c98a8a" },
    ],
    sections: [
      {
        eyebrow: "The Welcome",
        title: "The Grand Entrance",
        img: "/images/floral-entrance.png", // floral arch entrance walkway (owner photo)
        text: "Guests walk in beneath arches of fresh flowers and trailing greenery. Petal-lined pathways, floral pillars and a fragrant welcome set the tone for a garden fairytale.",
        points: [
          "Fresh-flower entry arch & floral pillars",
          "Petal-strewn walkway with greenery borders",
          "Floral photo corner for grand entrances",
          "Fragrant rose & jasmine accents throughout",
        ],
      },
      {
        eyebrow: "The Centrepiece",
        title: "The Stage & Backdrop",
        img: "/images/floral-stage.png", // floral stage with cream backdrop (owner photo)
        text: "The stage is wrapped in a lush wall of fresh roses, orchids and baby's breath, with cascading floral vines and a soft draped canopy. A flower-laden backdrop frames the couple like a living bouquet.",
        points: [
          "Fresh flower wall in blush, ivory & peach",
          "Cascading floral vines & hanging installations",
          "Soft draped canopy with fairy-light accents",
          "Floral seating & petal-strewn stage floor",
          "Fully matched to your chosen colour palette",
        ],
      },
      {
        eyebrow: "The Sacred Vows",
        title: "The Sacred Mandap",
        img: "/images/floral-mandap.png", // floral marigold mandap (owner photo)
        text: "A four-pillar mandap wrapped in fresh roses, orchids and cascading blooms creates a dreamy, blossom-filled canopy for your pheras — pure romance around the sacred fire.",
        points: [
          "Four-pillar mandap in blush & ivory florals",
          "Cascading floral canopy & hanging blooms",
          "Petal-strewn floor around the sacred fire",
          "Soft draped backdrop with greenery accents",
        ],
      },
      {
        eyebrow: "The Comfort",
        title: "Seating, Lounges & Dining",
        img: "/images/floral-seating.png", // floral dining tables & lounge seating (owner photo)
        text: "Dining tables bloom with elegant floral centrepieces, candle rings and runners of fresh petals, while cosy lounge corners are framed with greenery — soft, romantic and perfectly coordinated down to the smallest bud.",
        points: [
          "Fresh floral centrepieces & candle rings",
          "Petal runners & coordinated linen",
          "Lounge seating framed with greenery",
          "Delicate glassware & soft candlelight",
        ],
      },
      {
        eyebrow: "The Feast",
        title: "The Catering & Counters",
        img: "/images/floral-catering.png", // floral-styled drink & food counter (owner photo)
        text: "Our pure-vegetarian kitchen complements the soft theme with beautifully plated multi-cuisine delicacies, live counters and a dessert table styled with fresh flowers.",
        points: [
          "Multi-cuisine pure-veg menu, freshly prepared",
          "Floral-styled dessert & welcome-drink tables",
          "Live chaat, pasta & sweet counters",
          "Elegant plating to match the pastel palette",
        ],
      },
    ],
    details: [
      { icon: "flower", title: "Fresh Rose & Orchid Walls" },
      { icon: "arch", title: "Floral Entry Arches" },
      { icon: "leaf", title: "Cascading Greenery" },
      { icon: "diya", title: "Soft Candlelight" },
      { icon: "camera", title: "Floral Photo Corners" },
      { icon: "gift", title: "Floral Guest Favours" },
    ],
    gallery: [
      { img: images.flowers, label: "Flower Wall" },
      { img: u("1519225421980-715cb0215aed"), label: "Blooming Entrance" },
      { img: images.table, label: "Table Florals" },
    ],
    includes: [
      "Fresh-flower stage & backdrop wall",
      "Floral entry arch & petal walkways",
      "Floral mandap or ceremony setup",
      "Table centrepieces & candle rings",
      "Lounge & photo-corner florals",
      "Soft draping & fairy-light accents",
      "Pure-veg multi-cuisine catering",
      "Floral-styled dessert & drink counters",
    ],
    ctaTitle: "Bloom Your Celebration to Life",
    ctaText:
      "Visit us to see fresh-flower samples and colour palettes in person — and let's design your Floral Paradise together.",
  },

  "grand-mandap": {
    name: "Grand Mandap",
    eyebrow: "Ceremony Theme",
    tagline: "A Sacred Setting for Your Vows",
    hero: u("1587271636175-90d58cdad458", 1600),
    intro: images.mandap,
    intro1:
      "The mandap is the sacred heart of a Hindu wedding — and our Grand Mandap theme makes it unforgettable. Carved pillars, a flower-laden canopy and a serene, blessed centre create the perfect frame for your pheras, surrounded by family and the warmth of tradition.",
    intro2:
      "Rooted in ritual yet breathtakingly beautiful, this theme honours every sacred moment. Below is everything that goes into a Grand Mandap setting, explained in full.",
    palette: [
      { name: "Marigold Gold", hex: "#e8a23c" },
      { name: "Sacred Red", hex: "#b2242f" },
      { name: "Turmeric Yellow", hex: "#e2b645" },
      { name: "Temple Maroon", hex: "#6a1b2d" },
      { name: "Leaf Green", hex: "#3f7a4e" },
      { name: "Ivory", hex: "#f6efe6" },
    ],
    sections: [
      {
        eyebrow: "The Welcome",
        title: "The Grand Entrance",
        img: u("1519225421980-715cb0215aed"),
        text: "A flower-draped toran gate welcomes guests into the ceremony, with floral aisle markers and a petal-strewn pathway leading them gracefully toward the mandap.",
        points: [
          "Fresh-flower toran welcome gate",
          "Floral aisle markers & petal pathway",
          "Marigold & genda-phool accents",
          "Shaded, comfortable guest approach",
        ],
      },
      {
        eyebrow: "The Centrepiece",
        title: "The Stage & Backdrop",
        img: images.stage,
        text: "Behind the sacred mandap, a richly draped ceremony stage with floral and brass temple-style accents, carved jaali and diya niches completes the setting — beautiful from every angle and in every photograph.",
        points: [
          "Draped ceremony backdrop in sacred reds & golds",
          "Floral & brass temple-style accents",
          "Carved jaali & diya niches",
          "Raised, elegant ceremony stage",
          "Coordinated to your ceremony colours",
        ],
      },
      {
        eyebrow: "The Sacred Vows",
        title: "The Sacred Mandap",
        img: images.mandap,
        text: "The crowning centrepiece — a majestic four-pillar mandap with hand-carved detailing and a canopy of fresh marigold, rose and jasmine, framing the holy fire with grace and grandeur.",
        points: [
          "Majestic four-pillar carved mandap",
          "Marigold, rose & jasmine garland canopy",
          "Draped ceiling with hanging floral strings",
          "Petal-strewn floor & sacred agni setup",
          "Comfortable seating for the pandit & family",
        ],
      },
      {
        eyebrow: "The Comfort",
        title: "Seating, Lounges & Dining",
        img: images.stage,
        text: "Family and guests are seated in elegantly arranged, cushioned chairs with clear sightlines to the rituals, while comfortable lounges and the pandit's seating keep everyone at ease through the ceremony.",
        points: [
          "Cushioned family & guest ceremony seating",
          "Comfortable seating for the pandit & elders",
          "Clear sightlines to the sacred fire",
          "Shaded, graceful ceremony arrangement",
        ],
      },
      {
        eyebrow: "The Feast",
        title: "The Catering & Counters",
        img: images.thali,
        text: "After the rituals, our pure-vegetarian kitchen serves a satvik-friendly feast — authentic Indian thalis, festive sweets and live counters prepared fresh for every guest.",
        points: [
          "Authentic pure-veg Indian thali menu",
          "Satvik & no-onion-no-garlic options on request",
          "Festive sweets & live chaat counters",
          "Freshly cooked and warmly served",
        ],
      },
    ],
    details: [
      { icon: "arch", title: "Carved Mandap Pillars" },
      { icon: "flower", title: "Marigold Garland Canopy" },
      { icon: "bell", title: "Temple-Style Accents" },
      { icon: "diya", title: "Diya & Agni Setup" },
      { icon: "door", title: "Floral Toran Gate" },
      { icon: "chair", title: "Family Ceremony Seating" },
    ],
    gallery: [
      { img: images.mandap, label: "The Mandap" },
      { img: images.stage, label: "Ceremony Backdrop" },
      { img: images.thali, label: "Festive Thali" },
    ],
    includes: [
      "Carved four-pillar mandap structure",
      "Marigold, rose & jasmine floral canopy",
      "Draped ceremony backdrop & stage",
      "Floral toran welcome gate",
      "Cushioned family & guest seating",
      "Sacred agni & pandit arrangements",
      "Diya, brass & temple-style props",
      "Pure-veg traditional catering",
    ],
    ctaTitle: "Honour Your Vows in Grandeur",
    ctaText:
      "Visit us to plan your ceremony mandap in detail — structure, florals, seating and menu, designed around your rituals.",
  },

  "fairy-light-evening": {
    name: "Fairy-Light Evening",
    eyebrow: "Evening Theme",
    tagline: "A Thousand Lights, One Magical Night",
    hero: u("1513625047154-f390b1b0df20", 1600),
    intro: images.lights,
    intro1:
      "As the sun sets, Fairy-Light Evening transforms your venue into a canopy of twinkling stars. Thousands of warm fairy lights, glowing lanterns and candle-lit pathways wrap the celebration in a soft, dreamy glow — perfect for receptions and sangeet nights.",
    intro2:
      "Romantic, modern and utterly magical, this theme turns the night into the showstopper. Below is everything that goes into a Fairy-Light Evening, explained in full.",
    palette: [
      { name: "Warm Amber", hex: "#e3a857" },
      { name: "Candle Gold", hex: "#d8bd87" },
      { name: "Midnight Blue", hex: "#243b55" },
      { name: "Soft Ivory", hex: "#f6efe6" },
      { name: "Rose Glow", hex: "#d79aa0" },
      { name: "Deep Maroon", hex: "#6a1b2d" },
    ],
    sections: [
      {
        eyebrow: "The Welcome",
        title: "The Grand Entrance",
        img: u("1464366400600-7168b8af9bc3"),
        text: "Guests arrive along pathways lined with lanterns and floating candles, passing beneath a glowing entry arch of fairy lights — a warm, magical welcome into the evening.",
        points: [
          "Lantern & floating-candle pathways",
          "Glowing fairy-light entry arch",
          "Illuminated photo & selfie spots",
          "Warm, intimate welcome lighting",
        ],
      },
      {
        eyebrow: "The Centrepiece",
        title: "The Stage & Backdrop",
        img: images.reception,
        text: "The stage glows with backlit panels, cascading curtain lights and candle clusters beneath a canopy of twinkling fairy lights, giving the couple a radiant, photograph-perfect centrepiece for the evening.",
        points: [
          "Backlit stage with curtain-light cascades",
          "Dense fairy-light canopy overhead",
          "Candle clusters & glowing centrepieces",
          "Soft uplighting in your accent colour",
          "Shimmering backdrop for the couple",
        ],
      },
      {
        eyebrow: "The Sacred Vows",
        title: "The Sacred Mandap",
        img: images.mandap,
        text: "For couples marrying under the stars, we frame the mandap in a canopy of warm fairy lights and hanging lanterns, with soft drapes and candle clusters casting a magical glow over your vows.",
        points: [
          "Fairy-light canopy over the mandap",
          "Hanging lanterns & candle clusters",
          "Soft draped pillars in a warm glow",
          "Gently illuminated sacred fire setup",
        ],
      },
      {
        eyebrow: "The Comfort",
        title: "Seating, Lounges & Dining",
        img: images.lights,
        text: "Cosy lounges and dining tables glow softly under fairy-lit canopies and hanging lanterns, with layered drapes creating intimate, inviting corners for guests to mingle and dine.",
        points: [
          "Cosy lounge corners under light canopies",
          "Softly lit dining tables & centrepieces",
          "Hanging lanterns & glowing orbs",
          "Warm, intimate ambient lighting",
        ],
      },
      {
        eyebrow: "The Feast",
        title: "The Catering & Counters",
        img: images.foodSpread,
        text: "Live food counters glow under warm lights, serving our pure-vegetarian multi-cuisine spread, a dessert bar and welcome drinks — a feast as warm as the ambience.",
        points: [
          "Warmly lit live food & dessert counters",
          "Pure-veg multi-cuisine evening menu",
          "Welcome-drink & mocktail bar",
          "Live chaat, pasta & sweet stations",
        ],
      },
    ],
    details: [
      { icon: "bulb", title: "Fairy-Light Canopies" },
      { icon: "lantern", title: "Hanging Lanterns" },
      { icon: "diya", title: "Floating Candles" },
      { icon: "chandelier", title: "Backlit Stage Panels" },
      { icon: "camera", title: "Illuminated Photo Spots" },
      { icon: "sparkle", title: "Warm Ambient Uplighting" },
    ],
    gallery: [
      { img: images.lights, label: "Light Canopy" },
      { img: images.reception, label: "Glowing Stage" },
      { img: u("1464366400600-7168b8af9bc3"), label: "Candle Pathways" },
    ],
    includes: [
      "Full fairy-light ceiling canopy",
      "Backlit, illuminated reception stage",
      "Fairy-lit mandap for the ceremony",
      "Lantern & floating-candle pathways",
      "Cosy fairy-lit lounge corners",
      "Warm ambient & accent uplighting",
      "Illuminated photo & selfie spots",
      "Glowing live food & dessert counters",
      "Pure-veg multi-cuisine catering",
    ],
    ctaTitle: "Light Up Your Special Evening",
    ctaText:
      "Visit us after dark to see the fairy-light setups in person — and let's design your magical evening together.",
  },

  "garden-elegance": {
    name: "Garden Elegance",
    eyebrow: "Open-Air Theme",
    tagline: "Celebrate Under the Open Sky",
    hero: u("1610425303802-f09737e52e28", 1600),
    intro: images.garden,
    intro1:
      "Garden Elegance embraces the beauty of the outdoors. Set on our lush open lawns, this theme frames your celebration with natural greenery, elegant drapes and soft daytime or sunset lighting — fresh, breezy and effortlessly graceful.",
    intro2:
      "Perfect for day weddings, mehndi functions and relaxed receptions, it brings nature and luxury together. Below is everything that goes into a Garden Elegance setting, explained in full.",
    palette: [
      { name: "Fresh Green", hex: "#3f7a4e" },
      { name: "Ivory White", hex: "#f6efe6" },
      { name: "Sunset Peach", hex: "#f0c9a8" },
      { name: "Soft Yellow", hex: "#e8d58a" },
      { name: "Blush Pink", hex: "#e7b4b8" },
      { name: "Champagne Gold", hex: "#d8bd87" },
    ],
    sections: [
      {
        eyebrow: "The Welcome",
        title: "The Grand Entrance",
        img: images.garden,
        text: "Guests are welcomed onto lush open lawns framed by natural greenery, potted palms and flowering borders, with an elegant garden archway and shade drapes setting a breezy, graceful tone.",
        points: [
          "Garden archway framed by greenery & palms",
          "Flowering borders along the approach",
          "Elegant canopies & shade drapes",
          "Natural, airy and photograph-perfect",
        ],
      },
      {
        eyebrow: "The Centrepiece",
        title: "The Stage & Backdrop",
        img: images.stage,
        text: "A garden-style stage with a floral arch, greenery backdrop and soft drapes gives the couple a fresh, elegant setting that blends beautifully with the natural surroundings.",
        points: [
          "Garden stage with floral & greenery arch",
          "Soft draped backdrop in pastel tones",
          "Natural wood & cane accents",
          "Coordinated to your colour palette",
        ],
      },
      {
        eyebrow: "The Sacred Vows",
        title: "The Sacred Mandap",
        img: images.mandap,
        text: "Set on the open lawn, a garden mandap of natural wood, fresh greenery and flowers frames your ceremony beneath the open sky — earthy, elegant and wonderfully serene.",
        points: [
          "Natural wood & cane mandap frame",
          "Fresh greenery & floral canopy",
          "Open-air setting beneath the sky",
          "Petal-strewn floor & sacred agni setup",
        ],
      },
      {
        eyebrow: "The Comfort",
        title: "Seating, Lounges & Dining",
        img: images.table,
        text: "Guests dine under the open sky at elegantly styled tables, with cosy lounge corners and greenery centrepieces creating a relaxed, garden-party atmosphere.",
        points: [
          "Open-air styled dining tables",
          "Greenery & floral centrepieces",
          "Cosy cane & cushion lounge corners",
          "Shaded seating for guest comfort",
        ],
      },
      {
        eyebrow: "The Feast",
        title: "The Catering & Counters",
        img: images.foodSpread,
        text: "Our pure-vegetarian kitchen serves a fresh, multi-cuisine spread with live counters and refreshing welcome drinks — perfectly suited to a bright, open-air celebration.",
        points: [
          "Pure-veg multi-cuisine garden menu",
          "Refreshing welcome drinks & mocktails",
          "Live chaat, salad & sweet counters",
          "Fresh, light and beautifully plated",
        ],
      },
    ],
    details: [
      { icon: "leaf", title: "Natural Greenery & Palms" },
      { icon: "flower", title: "Floral Arch & Borders" },
      { icon: "arch", title: "Garden Canopies" },
      { icon: "chair", title: "Al-Fresco Lounges" },
      { icon: "bulb", title: "Soft Sunset Lighting" },
      { icon: "camera", title: "Garden Photo Corners" },
    ],
    gallery: [
      { img: images.garden, label: "Open-Lawn Setup" },
      { img: images.stage, label: "Garden Stage" },
      { img: images.table, label: "Al-Fresco Dining" },
    ],
    includes: [
      "Open-lawn décor with natural greenery",
      "Garden stage with floral arch",
      "Natural-wood garden mandap for the ceremony",
      "Elegant canopies & shade drapes",
      "Al-fresco styled dining tables",
      "Cane & cushion lounge corners",
      "Soft daytime & sunset lighting",
      "Garden photo & selfie corners",
      "Pure-veg multi-cuisine catering",
    ],
    ctaTitle: "Celebrate Amid Nature's Beauty",
    ctaText:
      "Visit our lawns to see the garden setups in person — and let's plan your open-air celebration together.",
  },

  "reception-luxe": {
    name: "Reception Luxe",
    eyebrow: "Modern Theme",
    tagline: "Chic, Modern & Effortlessly Glamorous",
    hero: u("1601482441062-b9f13131f33a", 1600),
    intro: images.reception,
    intro1:
      "Reception Luxe is for couples who love clean lines, modern glamour and a soft, sophisticated glow. Think sleek stages, metallic and pastel accents, statement florals and mood lighting — a contemporary celebration with understated elegance.",
    intro2:
      "Stylish, polished and photograph-perfect, this theme is made for grand receptions and cocktail-style evenings. Below is everything that goes into a Reception Luxe setting, explained in full.",
    palette: [
      { name: "Champagne Gold", hex: "#d8bd87" },
      { name: "Blush Nude", hex: "#e7c6bd" },
      { name: "Pearl White", hex: "#f6efe6" },
      { name: "Smoky Mauve", hex: "#9c8a97" },
      { name: "Deep Wine", hex: "#6a1b2d" },
      { name: "Rose Gold", hex: "#c98a7a" },
    ],
    sections: [
      {
        eyebrow: "The Welcome",
        title: "The Grand Entrance",
        img: u("1519167758481-83f550bb49b3"),
        text: "Guests arrive to a stylish entrance with a shimmering backdrop, elegant signage and a statement floral or neon accent — a red-carpet-style welcome that sets a sophisticated, celebratory tone.",
        points: [
          "Shimmering entrance backdrop & signage",
          "Statement floral or neon accents",
          "Elegant welcome & photo moment",
          "Red-carpet-style guest arrival",
        ],
      },
      {
        eyebrow: "The Centrepiece",
        title: "The Stage & Backdrop",
        img: images.reception,
        text: "A modern stage with clean geometric panels, metallic accents and a statement floral installation gives the couple a chic, glamorous focal point that photographs beautifully.",
        points: [
          "Modern geometric stage & backdrop",
          "Metallic, mirror & acrylic accents",
          "Statement floral & foliage installation",
          "Plush designer couple seating",
          "Soft mood lighting in accent tones",
        ],
      },
      {
        eyebrow: "The Sacred Vows",
        title: "The Sacred Mandap",
        img: images.mandap,
        text: "Even a modern celebration honours tradition — a sleek, contemporary mandap with clean lines, metallic accents and statement florals gives your ceremony a stylish, elegant frame.",
        points: [
          "Modern mandap with clean geometric frame",
          "Metallic & acrylic accents with statement florals",
          "Minimal draping in your chosen palette",
          "Elegant, well-lit sacred fire setup",
        ],
      },
      {
        eyebrow: "The Comfort",
        title: "Seating, Lounges & Dining",
        img: images.lights,
        text: "Chic lounge seating, low tables and layered mood lighting create an intimate, upscale atmosphere — perfect for mingling, cocktails and dancing the night away.",
        points: [
          "Designer lounge & cocktail seating",
          "Layered mood & accent lighting",
          "Sleek bar & welcome-drink counter",
          "Dance-floor lighting & effects",
        ],
      },
      {
        eyebrow: "The Feast",
        title: "The Catering & Counters",
        img: images.foodSpread,
        text: "Our pure-vegetarian kitchen serves a contemporary multi-cuisine spread with stylish live counters, a mocktail bar and an elegant dessert display — modern dining at its finest.",
        points: [
          "Contemporary pure-veg multi-cuisine menu",
          "Stylish live counters & mocktail bar",
          "Elegant plated starters & desserts",
          "Chic dessert & welcome-drink display",
        ],
      },
    ],
    details: [
      { icon: "sparkle", title: "Metallic & Mirror Accents" },
      { icon: "flower", title: "Statement Florals" },
      { icon: "chandelier", title: "Designer Mood Lighting" },
      { icon: "chair", title: "Luxe Lounge Seating" },
      { icon: "goblet", title: "Mocktail & Drink Bar" },
      { icon: "camera", title: "Shimmering Photo Walls" },
    ],
    gallery: [
      { img: images.reception, label: "Statement Stage" },
      { img: images.lights, label: "Mood Lighting" },
      { img: images.foodSpread, label: "Modern Counters" },
    ],
    includes: [
      "Modern geometric reception stage",
      "Metallic, mirror & acrylic accents",
      "Statement floral installations",
      "Modern, contemporary ceremony mandap",
      "Glamorous entrance & signage",
      "Designer lounge & cocktail seating",
      "Layered mood & dance-floor lighting",
      "Stylish live counters & mocktail bar",
      "Pure-veg multi-cuisine catering",
    ],
    ctaTitle: "Host a Reception to Remember",
    ctaText:
      "Visit us to see the modern setups and lighting in person — and let's design your Reception Luxe together.",
  },
};

// ---------------------------------------------------------------------------
// Menu & pricing  (per-plate, veg) — owner can edit numbers freely
// ---------------------------------------------------------------------------
export const menuPackages = [
  {
    name: "Silver Package",
    price: "₹450",
    per: "per plate",
    popular: false,
    includes: [
      "2 Welcome Starters",
      "2 Sabzi + Dal",
      "Rice & Jeera Rice",
      "Roti / Puri (unlimited)",
      "Raita & Salad",
      "1 Sweet + Ice Cream",
      "Papad & Pickle",
    ],
  },
  {
    name: "Gold Package",
    price: "₹650",
    per: "per plate",
    popular: true,
    includes: [
      "1 Welcome Drink",
      "4 Assorted Starters",
      "1 Live Chaat Counter",
      "3 Sabzi + Dal Makhani",
      "Pulao, Rice & Roti/Naan",
      "Pasta / Noodles Counter",
      "2 Sweets + Ice Cream",
      "Raita, Salad, Papad",
    ],
  },
  {
    name: "Platinum Package",
    price: "₹950",
    per: "per plate",
    popular: false,
    includes: [
      "2 Welcome Drinks",
      "6 Premium Starters",
      "2 Live Counters (Chaat + South Indian)",
      "4 Sabzi + Paneer Specials + Dal",
      "Dum Biryani, Pulao, Rice",
      "Assorted Breads",
      "Continental / Tandoor Counter",
      "3 Sweets + 2 Ice Creams + Pan",
    ],
  },
];

// Subzi corner, grouped by type (shown as its own section on the Menu page).
export const menuSubzi = [
  {
    title: "Paneer Vegetables",
    items: [
      "Matar Paneer",
      "Shahi Paneer",
      "Butter Paneer Masala",
      "Cheese Butter Paneer Masala",
      "Kadhai Paneer",
      "Lachha Paneer",
      "Palak Paneer",
      "Paneer Pasanda",
      "Paneer Achari",
      "Paneer Bhurji",
      "Chilli Paneer",
      "Chole Paneer",
      "Paneer Dalbara",
      "Paneer Kaju",
      "Paneer Hareali",
    ],
  },
  {
    title: "Aloo & Potato Vegetables",
    items: [
      "Aloo Tomato",
      "Aloo Chole",
      "Dum Aloo",
      "Aloo Bhate",
      "Aloo Patta Gobhi",
      "Aloo Gobhi Methi",
      "Aloo Methi",
      "Aloo Bhindi",
      "Aloo Shimla Mirch",
      "Aloo Matar",
    ],
  },
  {
    title: "Other Vegetables",
    items: [
      "Methi Matar Malai",
      "Methi Aloo Palak",
      "Stuffed Tomato",
      "Bharwa Baingan",
      "Bharwa Bhindi",
      "Bhindi Masala",
      "All Seasonal Vegetables",
    ],
  },
  {
    title: "Raita & Dal",
    items: [
      "Raita",
      "Dal",
      "Dal Makhani",
      "Dal Fry",
    ],
  },
];

// Chaat, snacks, breakfast, breads, specials & beverages — our live corners.
export const menuCorners = [
  {
    title: "Chatpata & Snacks Corner",
    items: [
      "Khasta Phulka Aloo Chaat",
      "Aloo Tikki",
      "Dahi Vade",
      "Dahi Bhalle",
      "Mangodi",
      "Disambar",
      "Dosa",
      "Sambhar",
      "Coconut Chutney",
      "Noodles",
      "Gudiya Ke Baal (Cotton Candy)",
      "Baraf Ka Gola",
      "Kulfi",
      "Pizza",
      "French Fries",
      "Maggi",
      "Pasta",
      "Fruit Chaat",
      "Corn Chaat",
      "Peanut Chaat",
    ],
  },
  {
    title: "Nashta (Breakfast Corner)",
    items: [
      "Samosa",
      "Kachori",
      "Poha",
      "Upma",
      "Aloo Vada",
      "Dhokla",
      "Sandwich",
      "Bhajiya",
      "Jalebi",
    ],
  },
  {
    title: "Roti & Indian Breads Corner",
    items: [
      "Roti",
      "Sada Roti",
      "Tandoori Roti",
      "Puri",
      "Sada Puri",
      "Namkeen Puri",
      "Dahi Paratha",
      "Missi Roti",
      "Makke Ki Roti",
      "Papad",
    ],
  },
  {
    title: "Chole & Punjabi Special",
    items: [
      "Chole Bhature",
      "Chole Kulche",
      "Punjabi Dhaba Special",
    ],
  },
  {
    title: "Speciality Corner — Dal Baati & Traditional Specials",
    items: [
      "Dal Baati",
      "Dal Bafle",
      "Kadhi",
      "Bharta",
      "Laddu",
      "Gud (Jaggery)",
      "Ghee",
    ],
  },
  {
    title: "Beverages & Drinks",
    items: [
      "Keri Panna (Raw Mango Panna)",
      "Tea",
      "Coffee",
    ],
  },
];

// Full sweets menu, grouped by type (shown as its own section on the Menu page).
export const menuSweets = [
  {
    title: "Halwa",
    items: [
      "Halwa",
      "Pista Halwa",
      "Anjeer Halwa",
      "Suji Halwa",
      "Atta Halwa",
    ],
  },
  {
    title: "Laddus",
    items: [
      "Atta Besan Ke Laddu",
      "Boondi Ke Laddu",
      "Motichoor Ke Laddu",
    ],
  },
  {
    title: "Barfi",
    items: [
      "Besan Barfi",
      "Nariyal Barfi",
      "Mawa Barfi",
      "Panchmeva Barfi",
      "Anjeer Barfi",
    ],
  },
  {
    title: "Milk-Based Sweets",
    items: [
      "Gajar Rabdi",
      "Rabdi",
      "Doodh Pak",
      "Rasmalai",
      "Rasgulla",
      "Cham Cham",
      "Rajbhog",
      "Peda",
      "Gulab Jamun",
      "Custard",
    ],
  },
  {
    title: "Traditional Indian Sweets",
    items: [
      "Mysore Pak",
      "Mohanthal",
      "Badam Pak",
      "Boondi",
      "Balushahi",
    ],
  },
  {
    title: "Other Sweets & Desserts",
    items: [
      "Shahi Tukda",
      "Malpua",
      "Ghevar",
      "Kheer",
      "Moong Lauki",
    ],
  },
];

// ---------------------------------------------------------------------------
// Testimonials
// ---------------------------------------------------------------------------
export const testimonials = [
  {
    name: "Sharma Family",
    event: "Daughter's Wedding",
    quote:
      "From the mandap to the food, everything was beyond beautiful. Our guests still talk about the décor and the catering. Truly a premium experience.",
  },
  {
    name: "Anita & Rajesh",
    event: "25th Anniversary",
    quote:
      "The garden was decorated like a dream and the live counters were a huge hit. The team handled everything so we could simply enjoy our evening.",
  },
  {
    name: "Verma Family",
    event: "Birthday Celebration",
    quote:
      "Lovely lighting, warm staff and delicious food. The kids loved the theme and the elders loved the hospitality. Highly recommended.",
  },
];

// ---------------------------------------------------------------------------
// Gallery grid images
// ---------------------------------------------------------------------------
export const gallery = [
  { img: images.heroA, label: "Wedding Setup" },
  { img: images.mandap, label: "Sacred Mandap" },
  { img: images.lights, label: "Evening Lighting" },
  { img: images.foodSpread, label: "Catering Spread" },
  { img: images.flowers, label: "Floral Décor" },
  { img: images.reception, label: "Reception Night" },
  { img: images.thali, label: "Festive Thali" },
  { img: images.garden, label: "Open Garden" },
  { img: images.sweets, label: "Sweets & Desserts" },
  { img: images.stage, label: "Grand Stage" },
  { img: images.table, label: "Guest Seating" },
  { img: images.heroB, label: "Celebration Moments" },
];

export const stats = [
  { num: "15+", label: "Years of Service" },
  { num: "1200+", label: "Events Hosted" },
  { num: "1000+", label: "Guest Capacity" },
  { num: "100%", label: "Pure Veg Kitchen" },
];
