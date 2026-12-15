/**
 * English dictionary: every text of the interface and the pages.
 * es.ts has exactly the same shape (type Dictionary). Placeholders in braces ({count}, {title})
 * are filled with fmt(). "[PENDIENTE CONFIRMAR CON LALO]" marks statements waiting for confirmation.
 * Values sent to the CRM (occasions, pieces, sizes) are not here: they stay in English in the code.
 */

export const en = {
  meta: {
    siteTitle: "Lalo Stylings | Fine Jewelry Handcrafted in Los Angeles",
    siteDescription: "Fine jewelry and custom engagement rings, handcrafted by master jewelers in Los Angeles.",
    home: {
      title: "Lalo Stylings | Fine Jewelry Handcrafted in Los Angeles",
      description:
        "Engagement rings, wedding bands and one-of-a-kind fine jewelry, handcrafted by master jewelers in Los Angeles. Shop the latest arrivals or design your own piece.",
    },
    giftGuides: {
      title: "Gift Guides",
      description: "Gift guides from Lalo Stylings: fine jewelry handcrafted in Los Angeles, chosen for every season.",
    },
    giftGuide: {
      description: "{title}: fine jewelry gifts by Lalo Stylings, handcrafted in Los Angeles.",
    },
    collections: {
      title: "Shop All Fine Jewelry",
      description: "Shop every Lalo Stylings piece: rings with diamonds and colored gemstones, handcrafted one by one in Los Angeles.",
    },
    collection: {
      title: "{title} | Fine Jewelry",
      description: "Shop {title} by Lalo Stylings: {count} fine jewelry {pieces} handcrafted in Los Angeles.",
    },
    product: {
      fallbackKind: "Fine Jewelry",
      title: "{title} | {kind}",
      titleWithMetal: "{title} | {kind} in {metal}",
      fallbackDescription: "{title}, {kind} handcrafted in Los Angeles by Lalo Stylings.",
    },
    about: {
      title: "About Us and FAQs",
      description:
        "Lalo Stylings crafts one-of-a-kind fine jewelry with intention in Los Angeles. Read our story and answers about payment, made-to-order timing, diamonds, packaging and privacy.",
    },
    contact: {
      title: "Contact",
      description:
        "Contact Lalo Stylings, fine jewelry handcrafted in Los Angeles. Call (213) 431-3250, email hello@lalostylings.com or visit our Downtown LA studio.",
    },
    legals: {
      title: "Legal & Policies: Shipping, Returns, Repairs and Privacy",
      description: "Lalo Stylings terms of use, privacy, shipping and rates, repairs, and returns and exchanges policies.",
    },
    customJewelry: {
      title: "Custom Fine Jewelry Handcrafted in Los Angeles | Lalo Stylings",
      description:
        "Custom engagement rings, bespoke designs and heirloom redesigns, handcrafted by master jewelers in our Los Angeles studio. Free consultation, no obligation. 31 years of craftsmanship.",
    },
    cart: { title: "Your Cart" },
    search: { title: "Search", titleWithQuery: "Search results for “{query}”" },
    social: { title: "Newest Pieces", description: "The newest fine jewelry pieces by Lalo Stylings, handcrafted in Los Angeles." },
    thankYou: {
      title: "Thank You",
      description: "We received your request. One of our master jewelers will contact you within 24 hours.",
    },
    notFound: { title: "Page not found" },
    wishlist: { title: "Your Wishlist" },
  },

  common: {
    skipToContent: "Skip to content",
    home: "Home",
    shop: "Shop",
    shopAll: "Shop All",
    shopAllJewelry: "Shop All Jewelry",
    bookConsultation: "Book a Consultation",
    designYourOwn: "Design Your Own",
    shopNewArrivals: "Shop Latest Arrivals",
    goHome: "Go to the homepage",
    close: "Close",
    previousSlide: "Previous slide",
    nextSlide: "Next slide",
    slideOf: "{n} of {total}",
    piece: "piece",
    pieces: "pieces",
    priceFrom: "From {price}",
    soldOut: "Sold out",
    logoAlt: "Lalo Stylings",
    designedBy: "Designed by SCNDAL",
    productAlt: "{title}, {kind} by Lalo Stylings",
    productAltDetail: "{title}, {kind} by Lalo Stylings, {detail}",
    productView: "view {n}",
    fineJewelry: "fine jewelry",
  },

  nav: {
    main: "Main",
    newArrivals: "Latest Arrivals",
    fineJewelry: "Fine Jewelry",
    giftGuides: "Gift Guides",
    everyday: "Everyday Jewelry",
    engagement: "Engagement",
    ourBrand: "Our Brand",
    clientCare: "Client Care",
    statementRings: "Statement Rings",
    weddingBands: "Wedding Bands",
    traditional: "Traditional",
    customJewelry: "Custom Jewelry",
    about: "About",
    contact: "Contact",
    shopByStyle: "Shop by Style",
    collections: "Collections",
  },

  header: {
    announcement: "Complimentary design consultation",
    announcementMore: "Handcrafted in Los Angeles",
    dismissAnnouncement: "Dismiss announcement",
    homeLink: "Lalo Stylings, home",
    search: "Search",
    studio: "Visit our Los Angeles studio",
    studioTooltip: "Our studio",
    call: "Call us at {phone}",
    bag: "Bag",
    openMenu: "Open menu",
    menu: "Menu",
    justArrived: "Just arrived",
    language: "Language",
    languageCurrent: "Language: {language}",
    currency: "Currency",
    currencyCurrent: "Currency: {currency}",
    languages: { en: "English", es: "Español" },
    preferences: "Language and currency",
    preferencesCurrent: "Language and currency: {language}, {currency}",
  },

  card: {
    metals: "{count} Metals",
    metal: "Metal",
    moreMetals: "More metals: {count}",
    viewAll: "View All",
    metalNames: { yellow: "Yellow Gold", white: "White Gold", rose: "Rose Gold", platinum: "Platinum" },
  },

  menu: {
    open: "Menu",
    label: "Menu",
    close: "Close",
    back: "Back",
    pieces: "Pieces",
    wishlist: "Wishlist",
    blocks: { shop: "Shop", giftGuides: "Gift Guides", customJewelry: "Custom Jewelry" },
    /** Mega menu under "Fine Jewelry" (header) and its accordion in the side menu. */
    fineJewelry: { collections: "Collections", shopBy: "Shop by", christmasGifts: "Christmas Gifts", discover: "Discover" },
  },

  wishlist: {
    title: "Your Wishlist",
    headerLabel: "Wishlist, {count} pieces",
    headerLabelOne: "Wishlist, 1 piece",
    add: "Add to wishlist",
    remove: "Remove from wishlist",
    saved: "Saved to your wishlist",
    view: "View",
    loading: "Loading your wishlist…",
    empty: "Your wishlist is empty",
    emptyText: "Save the pieces you love with the heart and find them here anytime.",
    share: "Share wishlist",
    shareCopied: "Link copied",
    sharedTitle: "A Shared Wishlist",
    sharedText: "Someone shared these pieces with you.",
    saveShared: "Save to my wishlist",
    savedShared: "Saved to your wishlist",
    addToCart: "Add to Cart",
    adding: "Adding…",
    chooseOptions: "Choose Options",
    error: "We could not load your wishlist right now. Please try again.",
  },

  search: {
    open: "Search",
    dialogLabel: "Search the store",
    inputLabel: "Search pieces",
    placeholder: "Search rings, gemstones, collections…",
    clear: "Clear search",
    popular: "Popular searches",
    popularTerms: ["Engagement Rings", "Emerald", "Sapphire", "Diamond", "Yellow Gold", "Statement Rings"],
    featured: "Featured pieces",
    suggestions: "Suggestions",
    products: "Pieces",
    collections: "Collections",
    viewAll: "View all results",
    loading: "Searching…",
    resultsCount: "{count} results for “{query}”",
    resultsCountOne: "1 result for “{query}”",
    noResults: "We could not find pieces for “{query}”.",
    noResultsHint: "Try another word, or explore one of our popular searches.",
    designIt: "Can't find it? We can design it for you.",
    shortcut: "Press / to search",
    error: "Search is not available right now. Please try again.",
    pageTitle: "Search",
    pageIntro: "Search rings, gemstones and collections.",
    submit: "Search",
  },

  cart: {
    title: "Your Cart",
    label: "Cart",
    buttonLabel: "Cart, {count} items",
    buttonLabelOne: "Cart, 1 item",
    loading: "Loading your cart…",
    empty: "Your cart is empty",
    emptyText: "Discover pieces handcrafted one by one in our Los Angeles studio.",
    quantityOf: "Quantity of {title}",
    decrease: "Decrease quantity",
    increase: "Increase quantity",
    remove: "Remove",
    subtotal: "Subtotal",
    taxesNote: "Shipping and taxes calculated at checkout.",
    checkout: "Checkout",
    errors: {
      unavailable: "The cart is not available right now.",
      generic: "Something went wrong. Please try again.",
      chooseOption: "Please choose an option.",
      expired: "Your cart has expired. Please add the piece again.",
    },
  },

  listing: {
    shopAllTitle: "Shop All Jewelry",
    comingSoon: "Our pieces will be available here shortly.",
    filters: "Filters",
    filterCount: "Filters ({count})",
    filterBy: "Filter by",
    facetCount: "{facet} ({count})",
    resultCount: "{count} {pieces}",
    clearFilters: "Clear filters",
    sortBy: "Sort by",
    sort: { featured: "Featured", relevance: "Relevance", newest: "Newest", "price-asc": "Price: Low to High", "price-desc": "Price: High to Low" },
    facets: { type: "Piece Type", metal: "Metal", gem: "Gemstone", shape: "Center Shape", price: "Price" },
    priceMin: "Min ({currency})",
    priceMax: "Max ({currency})",
    priceApply: "Apply",
    priceRange: "{min} to {max}",
    priceFrom: "from {min}",
    priceUpTo: "up to {max}",
    noMatches: "No pieces match these filters.",
    showing: "Showing {shown} of {total}",
    loadMore: "Load more",
    showResults: "Show {count} {pieces}",
    breadcrumb: "Breadcrumb",
    activeFilters: "Active filters",
    removeFilter: "Remove filter: {value}",
    clearAll: "Clear all",
    discover: "Discover",
    familyTitle: "The {name} Collection",
  },

  giftGuides: {
    title: "Gift Guides",
    intro: "Pieces chosen for every season, handcrafted in our Los Angeles studio.",
  },

  concierge: {
    title: "Client Care",
    consultation: { title: "Book a Consultation", text: "Meet with our designers to create your piece.", link: "Book a Consultation" },
    contact: {
      title: "Contact Us",
      text: "Our team is here to help with questions, orders and custom designs.",
      hours: "Monday to Friday, {opens} to {closes} (PT)",
      message: "Send us a message",
    },
    studio: { title: "Visit the Studio", appointment: "Visits by appointment only.", newTab: "(opens in a new tab)" },
    orders: { title: "Orders & Returns", shipping: "Shipping", returns: "Returns & Exchanges", repairs: "Repairs" },
  },

  product: {
    stoneDetails: "Stone Details",
    description: "Description",
    promise: "Our promise",
    trust: {
      usa: "Proudly Made in the USA",
      certificate: "Certificate of Authenticity",
      handcrafted: "Handcrafted by artisans in Los Angeles",
    },
    moreFrom: "More from {collection}",
    youMayAlsoLike: "You May Also Like",
    installments: "or {count} interest-free payments of {price} with Shop Pay",
    chooseOption: "Please choose a {option}.",
    soldOutOption: "This piece is sold out in this option.",
    adding: "Adding…",
    soldOutButton: "Sold Out",
    addToCart: "Add to Cart",
    optionSoldOut: "(sold out)",
    ringSizeLabel: "Ring Size",
    readyToShip: "Ready to ship",
    otherSizesMadeToOrder: "Other sizes are made to order.",
    chooseRingSize: "Please choose your ring size.",
    photos: "Product photos",
    zoom: "Zoom photo",
    zoomed: "Zoomed product photo",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    ringSize: {
      link: "Can’t find your ring size? Contact our team, we can custom-make it just for you.",
      title: "Let's Find Your Perfect Fit",
      text: "We love creating custom pieces! Because specialty sizes require a custom quote, please tell us what you’re looking for, and a member of our team will be in touch with a price and timeline.",
      success: "Thank you. A member of our team will be in touch soon.",
      name: "Your Name",
      size: "Your Ring Size",
      other: "Other...",
      customSize: "Enter your ring size",
    },
  },

  forms: {
    name: "Name",
    nameRequired: "Name *",
    email: "Email",
    emailRequired: "Email *",
    phone: "Phone",
    phoneOptional: "Phone (optional)",
    message: "Message",
    sending: "Sending…",
    send: "Send",
    honeypot: "Website",
    errors: {
      email: "Please enter a valid email.",
      name: "Please enter your name.",
      phone: "Please enter a valid phone number.",
      piece: "Please choose an option.",
      message: "Please write your message.",
      generic: "Something went wrong sending your request. Please try again.",
    },
    subscribe: {
      placeholder: "Enter your email",
      submit: "Subscribe",
      submitting: "Subscribing…",
      success: "Thank you for subscribing.",
    },
    contact: {
      submit: "Send Message",
      success: "Thank you for reaching out. A member of our team will get back to you soon.",
    },
    consultation: {
      open: "Schedule a Consultation",
      title: "DESIGN YOUR OWN JEWELRY PIECE IN LOS ANGELES",
      text: "From engagement rings to one-of-a-kind designs, our master jewelers make your vision a reality. Tell us your idea, and our expert jewelers will guide you through every detail, from the first sketch to the final masterpiece. Whether it’s a custom engagement ring or a unique gift, we create timeless pieces that tell your story.",
      success: "Thank you. One of our jewelers will contact you within 24 hours.",
      piece: "What piece are you interested in?",
      pieces: {
        "Engagement Ring": "Engagement Ring",
        "Wedding Band": "Wedding Band",
        Bracelets: "Bracelets",
        Necklace: "Necklace",
        Other: "Other",
      },
      submit: "Contact Us",
    },
  },

  footer: {
    services: {
      consultation: { title: "Complimentary Consultation", text: "Meet with our designers to bring your idea to life." },
      handcrafted: { title: "Handcrafted in Los Angeles", text: "Every piece is made by hand in our downtown studio." },
      visitStudio: { title: "Visit the Studio" },
      clientCare: { title: "Client Care", text: "Our team is ready to answer any questions you may have." },
    },
    servicesLabel: "Our services",
    newsletter: "Newsletter",
    newsletterText: "Subscribe for new collections and studio news.",
    discover: "Discover",
    clientCare: "Client Care",
    shopByCollection: "Shop by Collection",
    shopByCategory: "Shop by Category",
    faqs: "FAQs",
    shipping: "Shipping",
    returns: "Returns & Exchanges",
    repairs: "Repairs",
    wishlist: "Wishlist",
    social: "Social media",
    socialLink: "Lalo Stylings on {network}",
    newTab: "(opens in a new tab)",
    legal: "Legal",
    privacyPolicy: "Privacy Policy",
    terms: "Terms of Use",
    rights: "Lalo Stylings. All rights reserved.",
  },

  home: {
    hero: {
      title: "One Story. One Jewel. Uniquely Yours.",
      scroll: "Scroll",
      // While the Christmas gift guide is active: replaces the title and adds a line.
      holiday: {
        title: "The Holiday Edit",
        line: "Gifts with a story of their own. This season, give a piece they will keep for a lifetime.",
        cta: "Shop Christmas Gifts",
      },
    },
    newArrivals: "Latest Arrivals",
    storiesTitle: "Turning Stories into Timeless Symbols",
    tiles: {
      weddingBandsAlt: "Stacked diamond wedding bands on a white rose",
      statementRingsAlt: "Hands wearing several statement rings with colored gemstones",
      fallbackAlt: "Asscher-cut diamond ring with a halo, on ivory fabric",
      collectionAlt: "{title} collection by Lalo Stylings",
    },
    discoverTitle: "Discover Our World",
    stories: {
      heartsCrossing: {
        text: "Every love story begins where two paths intersect. Hearts Crossing celebrates that meeting point, where two journeys become one shared destiny.",
      },
      explore: "Explore the Collection",
    },
    experience: {
      title: "The Experience",
      subtitle: "Because every detail matters when it’s made for you.",
      benefits: {
        shipping: { title: "Insured Shipping", text: "We ship every piece insured across the United States." },
        returns: { title: "Hassle-Free Returns", text: "We offer warranty and easy returns for your peace of mind." },
        certificate: { title: "Certified Authenticity", text: "Each piece is verified and comes with its certificate of authenticity." },
        handcrafted: { title: "Handcrafted in the USA", text: "Every jewel is made one by one, by skilled artisans in the U.S." },
      },
    },
    crafted: {
      title: "A Crafted Journey",
      text: "When you stumble upon a new love story, it’s where the magic begins. As you listen to the enchanting details, from how they first met to the loving embraces, each precious moment becomes a part of their distinctive journey. We aim to craft a piece, their wedding ring, that is truly one-of-a-kind and irreplaceable. It should reflect their past and future, serving as a constant reminder of their eternal vow to love each other through thick and thin, in good times and bad.",
      imageAlt: "A hand wearing Lalo Stylings rings with a blue sapphire",
      cta: "About Us",
    },
    customCta: {
      title: "FROM OUR COLLECTIONS TO YOUR OWN CREATIONS.",
      text: "Discover exclusive designs or bring your vision to life with custom jewelry.",
      explore: "Explore",
    },
  },

  about: {
    bannerAlt: "A jeweler setting a precious stone",
    heading: "About Lalo Stylings",
    statement:
      "We craft one-of-a-kind pieces with intention. Each is created to tell stories, mark meaningful moments and reflect the soul of the wearer. Our jewelry is a form of art where emotion, design, and fine materials come together in perfect harmony. We recently launched “Ristic”, a collection inspired by the raw beauty of nature: a tribute to all things organic, majestic and everlasting. Here at Lalo Stylings it’s more than just jewelry: we create timeless symbols that speak from the heart.",
    imageBannerAlt: "Two Ristic rings with gemstones on a wooden surface",
    faqTitle: "FREQUENTLY ASKED QUESTIONS",
    // Each answer is a list of paragraphs; each paragraph is a list of lines.
    faq: [
      {
        title: "ORDER & PAYMENT PROCESSING",
        items: [
          {
            question: "What forms of payment do you accept?",
            answer: [
              [
                "LALO Stylings accepts a wide range of major credit cards, including Visa, MasterCard, American Express, and Discover. For added convenience, customers also have the option to utilize alternative payment portals such as Shop Pay or PayPal.",
              ],
            ],
          },
          {
            question: "Why was my order canceled without notice?",
            answer: [
              [
                "LALO Stylings' platform is equipped to identify orders that may appear fraudulent. If an order is canceled within 48 hours without prior notification, it is typically due to potential fraudulent activity. Furthermore, LALO Stylings reserves the right to cancel an order in cases of pricing or listing errors, and customers will be notified of such cancellations via email.",
              ],
            ],
          },
        ],
      },
      {
        title: "PRODUCT & PACKAGING",
        items: [
          {
            question: "How long does it take for your jewelry to be made? When can I expect my order?",
            answer: [
              [
                "All pieces from LALO Stylings are meticulously handcrafted in their studio located in Los Angeles, California. The creation of jewelry may take up to 1 week to complete, with an additional transit time of up to 1 week. Certain select styles might require up to 2 weeks for completion, and this will be clearly indicated on the respective product page. [PENDIENTE CONFIRMAR CON LALO] Should a customer require their order by a specific date, they are encouraged to note this date in the comments section during checkout or to send an email to hello@lalostylings.com, or call (213) 431-3250, to inquire about expedited shipping options. LALO Stylings is committed to doing its utmost to accommodate such requests.",
              ],
            ],
          },
          {
            question: "Can I request a custom size if I don't see it as an option?",
            answer: [
              [
                "If a specific ring size or necklace length is not readily available as an option on lalostylings.com, customers are invited to reach out and submit a request. The LALO Stylings team will exert its best efforts to accommodate such requests and will confirm the feasibility of the customization. It is important to note that fees may be associated with custom sizing or resizing services. Items featured within the sale collection are sold as-is and cannot be modified or resized.",
              ],
            ],
          },
          {
            question: 'What does "made to order" mean?',
            answer: [
              [
                'The term "made to order" signifies that each piece of jewelry is crafted specifically for the individual customer. As all jewelry is handcrafted, these pieces can require up to 2-3 weeks for completion. [PENDIENTE CONFIRMAR CON LALO] Importantly, "made to order" does not imply that these pieces are final sale; customers retain the right to submit a return request if they are not satisfied with their purchase. However, specific exclusions apply: items with special sizing, sale items, custom engraving, and personalized letter pieces are considered final sale.',
              ],
            ],
          },
          {
            question: "Are the pictures online to scale?",
            answer: [
              [
                "The pictures displayed on lalostylings.com are not necessarily to scale, though LALO Stylings endeavors to represent them as closely as possible to their actual size. For precise understanding, detailed dimensions for each piece are included in the descriptions on the respective product pages. Additionally, the brand strives to incorporate lifestyle shots of the pieces, allowing customers to view them worn on a model. For any specific questions regarding the size of a particular piece, customers are encouraged to contact LALO Stylings via email at hello@lalostylings.com or by calling (213) 431-3250.",
              ],
            ],
          },
          {
            question: "What quality are the diamonds you use in your pieces?",
            answer: [
              [
                'Generally, the diamonds incorporated into LALO Stylings\' pieces range from G-H in color and VS-SI1 in clarity. This specification does not encompass styles found in the "One of a Kind" collection, which feature unique diamonds. For precise details regarding any specific piece, customers should refer to the information provided on the individual product pages.',
              ],
            ],
          },
          {
            question: "I lost one of my earrings. What can I do?",
            answer: [
              [
                "Should a customer lose one of their earrings, they can reach out via email to hello@lalostylings.com or by calling (213) 431-3250 to inquire about a replacement. If a replacement earring can be crafted, the LALO Stylings team will communicate the subsequent steps and the total cost associated with the replacement. Given that pieces are handcrafted, certain styles may exhibit slight variations in size. In some instances, LALO Stylings may request that the customer send the remaining mate to them to ensure a proper match for the new set. It is important to note that LALO Stylings does not cover any shipping fees associated with the replacement service.",
              ],
            ],
          },
          {
            question: "Can I trade in or customize my old LALO Stylings jewelry?",
            answer: [
              [
                "At this time, LALO Stylings does not operate a trade-in program and is unable to rework or customize existing LALO Stylings pieces.",
              ],
            ],
          },
          {
            question: "Can you use my personal gemstones in a LALO Stylings design?",
            answer: [
              [
                "No, LALO Stylings cannot incorporate personal diamonds or any other gemstones provided by customers into their existing designs.",
              ],
            ],
          },
          {
            question: "How is your jewelry packaged?",
            answer: [
              [
                "LALO Stylings offers customers two distinct packaging options at checkout: Premium Branded Packaging or Eco-Conscious Basic Packaging. The Premium Branded Packaging includes a LALO Stylings suede jewelry pouch nestled inside a LALO Stylings branded box, enveloped in tissue paper. If an order contains multiple items and the customer does not specify that each item requires its own box, more than one piece may be placed in a single box at the discretion of LALO Stylings, depending on the size of the items. To specify how items should be shipped, customers should enter their requests in the comments section during checkout or communicate them via email to hello@lalostylings.com or by calling (213) 431-3250. The Eco-Conscious Basic Packaging, a minimalist alternative, ensures jewelry arrives securely inside a LALO Stylings pouch with tissue for protection. This option is designed to help reduce waste, and all paper components are fully recyclable.",
              ],
            ],
          },
        ],
      },
      {
        title: "PRIVACY",
        items: [
          {
            question: "What is your privacy policy?",
            answer: [
              [
                'LALO Stylings is committed to not selling, sharing, or trading any information provided by customers with a third party. Any information collected is utilized solely to enhance the shopping experience and to inform customers via email about promotions and upcoming sales. Should customers prefer not to receive these emails, they have the option to opt out by adjusting their Email Notifications status. This can be done by logging into their account on lalostylings.com, navigating to "MY ACCOUNT," clicking on "Subscribe or unsubscribe from newsletters" (located under Email Notifications), unchecking the relevant box, and then clicking "UPDATE". [PENDIENTE CONFIRMAR CON LALO]',
              ],
            ],
          },
          {
            question: "Is my transaction safe?",
            answer: [
              [
                "All order information transmitted to lalostylings.com is encrypted. LALO Stylings safeguards online transactions by employing Secure Sockets Layer (SSL) technology.",
              ],
            ],
          },
        ],
      },
    ],
  },

  contact: {
    eyebrow: "Client Care",
    title: "Contact Us",
    intro: "Questions about a piece, an order or a custom design? Write to us and a member of our team will get back to you.",
  },

  legals: {
    title: "Legal & Policies",
    // Tab ids are used in links (/legals#shipping) and must not change. Each paragraph is a list of lines; **text** is bold.
    tabs: [
      {
        id: "terms",
        title: "TERMS AND CONDITIONS OF USE",
        paragraphs: [
          ["**LALO STYLINGS – TERMS AND CONDITIONS OF USE**"],
          [
            "These General Terms and Conditions of Use (“Terms”) are entered into by and between you and Lalo Stylings, a California corporation (“Company”). In consideration of your use of and access to this Internet site and the Company’s services, and the promises and obligations herein, and intending to be legally bound, you and Company hereby agree as follows:",
          ],
          [
            "Your access to and use of the Company Services is subject to these Terms, as well as any modifications made by the Company and all applicable laws and regulations. BY USING THE COMPANY SERVICES, YOU AGREE TO AND WILL BE DEEMED TO BE BOUND BY THESE TERMS AND OTHER APPLICABLE POLICIES. If you do not agree, please do not use the Company Services.",
          ],
          [
            "The Company Services may provide information about our luxury jewelry collections, services, and the opportunity to purchase or inquire further. These Terms do not override the specific terms and conditions of a product or service purchase, unless explicitly stated. In case of any conflict between these Terms and specific terms of a service or product, the specific terms shall prevail.",
          ],
          [
            "1. Changes in Terms",
            "Lalo Stylings reserves the right to revise these Terms or to impose new terms and conditions at any time without prior notice. Changes may be communicated by any means, including posting on our website. Your continued use of the Company Services after such notice will constitute your acceptance of the revised Terms.",
          ],
          [
            "2. Termination",
            "These Terms remain effective until terminated by the Company. Lalo Stylings may terminate access at any time without notice. Upon termination, you are no longer authorized to use the Company Services, and any provisions related to intellectual property, liability, and indemnification shall survive.",
          ],
          [
            "3. Compliance with Laws",
            "You agree to comply with all applicable laws and regulations. Use of the Company Services is only permitted for individuals over the age of 18.",
          ],
          [
            "4. Content",
            "All content including images, text, graphics, and other materials on the Company Services (“Content”) is the property of Lalo Stylings or licensed to the Company. Content may only be used for personal, non-commercial purposes. Reproduction, modification, or distribution of any Content without written permission is strictly prohibited.",
          ],
          [
            "NOTICE AND PROCEDURE FOR MAKING CLAIMS OF INTELLECTUAL PROPERTY INFRINGEMENT:",
            "If you believe your intellectual property has been infringed, send the following to our Copyright Agent:",
            "– Physical or electronic signature of the rights holder or their representative",
            "– Description of the alleged infringing material",
            "– Contact information (address, phone, email)",
            "– Statement of good faith belief",
            "– Statement under penalty of perjury confirming accuracy",
          ],
          ["Email: legal@lalostylings.com", "Address: 610 S. Broadway, Suite 320, Los Angeles, CA 90014", "Attn: Copyright Agent"],
          [
            "5. Linked Third Party Sites",
            "Links to external sites are provided for convenience. Lalo Stylings does not endorse or control linked websites and is not responsible for their content, policies, or availability.",
          ],
          [
            "6. Prices; Orders",
            "All prices are listed in U.S. dollars. Shipping, taxes, and handling fees apply. Orders are subject to verification and acceptance. The Company may reject or cancel orders at its discretion and may limit order quantities.",
          ],
          [
            "7. Disclaimer and Limitation of Liability – Website and Content",
            "THE COMPANY SERVICES AND ALL CONTENT ARE PROVIDED “AS IS.” WE MAKE NO WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE. LALO STYLINGS SHALL NOT BE LIABLE FOR ANY DAMAGES RESULTING FROM THE USE OR INABILITY TO USE THE COMPANY SERVICES.",
          ],
          [
            "8. Returns and Product Disclaimer",
            "We want you to love your jewelry. If not fully satisfied, you may return or exchange your item within 10 business days of delivery, in original condition. Returns after 10 days may be eligible for store credit only. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "To return: Email us at hello@lalostylings.com for authorization. No returns will be accepted without prior approval. Pack securely using original packaging and ship via insured courier. Return shipping is at customer’s expense.",
          ],
          ["Exceptions: Personalized items and special orders are non-returnable."],
          [
            "LALO STYLINGS DISCLAIMS ALL WARRANTIES, EXPRESS OR IMPLIED, REGARDING PRODUCTS OR SERVICES, INCLUDING MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE. OUR LIABILITY SHALL NOT EXCEED THE PRICE PAID FOR THE PRODUCT OR SERVICE.",
          ],
          [
            "9. Indemnification",
            "You agree to indemnify and hold harmless Lalo Stylings and its affiliates, employees, and agents against any claims, losses, or liabilities arising from your use of the Company Services or breach of these Terms.",
          ],
          [
            "10. Submissions",
            "Unless otherwise stated, any communication or material sent to the Company will be considered non-confidential. Lalo Stylings may use submissions for marketing or promotional purposes without compensation to you.",
          ],
          [
            "11. Miscellaneous",
            "These Terms constitute the full agreement between you and the Company. If any provision is deemed unenforceable, it shall be severed, and the remaining provisions shall remain in effect.",
          ],
          [
            "The Company shall not be liable for delays or nonperformance due to forces beyond its control, including acts of God, war, or Internet outages.",
          ],
          [
            "These Terms are governed by the laws of the State of California. Exclusive jurisdiction for any disputes shall be in the courts located in Los Angeles County, California.",
          ],
          ["Thank you for choosing Lalo Stylings."],
          ["Contact Us:", "Email: hello@lalostylings.com", "Phone: (213) 431-3250"],
        ],
      },
      {
        id: "privacy",
        title: "PRIVACY POLICY",
        paragraphs: [
          [
            "LALO Stylings is committed to not selling, sharing, or trading any information provided by customers with a third party. Any information collected is utilized solely to enhance the shopping experience and to inform customers via email about promotions and upcoming sales. Should customers prefer not to receive these emails, they have the option to opt out by adjusting their Email Notifications status.",
          ],
          [
            "All order information transmitted to lalostylings.com is encrypted. LALO Stylings safeguards online transactions by employing Secure Sockets Layer (SSL) technology.",
          ],
          ["Contact Us:", "Email: hello@lalostylings.com", "Phone: (213) 431-3250"],
          ["This page summarizes our privacy commitments. A complete privacy policy is being prepared. [PENDIENTE CONFIRMAR CON LALO]"],
        ],
      },
      {
        id: "shipping",
        title: "SHIPPING & RATES",
        paragraphs: [
          ["SHIPPING & RATES"],
          [
            "All Lalo Stylings pieces are carefully handcrafted in our Los Angeles studio. All products are made to order and may take up to 2 weeks to ship. Some select styles may take up to 3 weeks, and this will be noted on the product page. If your order includes multiple items, they will ship together once all pieces are ready. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "You can view the estimated shipping timeframe for each item on its product page and again during checkout. If you need your order urgently and would like to request expedited shipping, please contact us at hello@lalostylings.com before placing your order.",
          ],
          ["Please note: All timeframes exclude the following 2025 Lalo Stylings holiday closures: [PENDIENTE CONFIRMAR CON LALO]"],
          [
            "– May 26 (Memorial Day)",
            "– June 19 (Juneteenth)",
            "– July 4 (Independence Day)",
            "– September 1 (Labor Day)",
            "– November 27-28 (Thanksgiving)",
            "– December 24-25 (Christmas)",
          ],
          ["DOMESTIC SHIPMENTS"],
          [
            "Domestic orders (excluding Puerto Rico, Guam, and other U.S. territories*) ship via FedEx or UPS Express. Orders under $300 are subject to a flat-rate shipping fee of $10. Orders valued over $300 (pre-tax and after discounts) qualify for free shipping. You will receive a confirmation email with tracking information once your package has been accepted by the carrier. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "*For orders to Puerto Rico, Guam, and other U.S. territories, a $45 shipping fee applies to orders under $500. Orders of $500 or more ship free via DHL Express or UPS.",
          ],
          ["**For shipping addresses within Los Angeles, a ground service may be used to ensure a 1-day transit time."],
          ["SIGNATURE POLICY"],
          [
            "We recommend requiring a signature for delivery. Orders over $300 will automatically require a signature. For orders under $300, you may choose to require a signature at no additional cost. If you waive the signature requirement, Lalo Stylings is not liable for lost or stolen packages once they have left our studio. If a package is lost, we will initiate a claim with the carrier. Please note: Claims can take up to 8 weeks to resolve, and must be initiated within 45 days of receiving tracking information.",
          ],
          ["P.O. BOXES"],
          ["We are currently unable to deliver to P.O. Boxes."],
          ["APO/FPO/DPO ADDRESSES"],
          ["Unfortunately, we are unable to ship to APO/FPO/DPO addresses due to carrier restrictions."],
          ["REROUTING A PACKAGE"],
          [
            "If you need to change the delivery address after the order has shipped, please contact us immediately. Rerouting fees charged by FedEx or UPS will be the responsibility of the customer.",
          ],
          ["RETURNED PACKAGES"],
          [
            "If a package is returned to Lalo Stylings due to delivery failure, the customer is responsible for any reshipping fees. If the item is not wanted and is not a final sale item, a refund will be issued minus the original shipping fee and a $17 “return to sender” charge from the carrier.",
          ],
          ["OVERNIGHT SHIPPING"],
          [
            "Do not purchase overnight shipping without prior confirmation from our team. To request overnight service, please contact us at hello@lalostylings.com to confirm availability.",
          ],
        ],
      },
      {
        id: "repairs",
        title: "REPAIRS",
        paragraphs: [
          [
            "Each piece of our jewelry is handmade and subject to an intensive quality control process before it is sent to you. If you feel your piece has arrived damaged or defective, please submit your repair request to hello@lalostylings.com A Lalo Stylings team member will contact you within 1-2 business days with a repair authorization number.",
          ],
          [
            "Please inspect your order immediately upon receipt. Any issue with damaged or defective jewelry must be submitted within 5 business days of receipt. Once approved, we will be happy to correct any issues and return the item(s) to you.",
          ],
        ],
      },
      {
        id: "returns",
        title: "RETURNS & EXCHANGES",
        paragraphs: [
          ["**RETURNS & EXCHANGES**"],
          [
            "Please submit your return or exchange request via e-mail to hello@lalostylings.com A Lalo Stylings team member will respond within 1-2 business days. Please include your original order number and contact information (name, email, phone number).",
          ],
          ["**IMPORTANT INFORMATION**"],
          [
            "No returns or exchanges will be accepted without prior return authorization. Lalo Stylings does NOT cover return shipping for returns and exchanges.",
          ],
          [
            "For Lalo Stylings styles purchased from another retailer, please contact the retailer directly. These pieces are not eligible for return or exchange through our website.",
          ],
          [
            "FINAL SALE ITEMS – Customized & personalized styles, items denoted sale, and special orders cannot be returned or exchanged. This includes special sizing, custom engraving and personalized letter pieces, as well as special collections. If additional products are not returnable, it will be noted in the description on the item’s page.",
          ],
          ["**RETURN POLICY**"],
          [
            "We are not responsible for lost or stolen items or damage due to wear and tear. If you believe your item may be defective, please view our policy here. A return request must be submitted within 10 business days from the delivery date of your order, and the piece must be returned in new, unworn, and salable condition. Return requests received after this 10-day period are eligible for store credit only up to 30 days after the delivery date. Your return must be approved by a team member before being sent back. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Lalo Stylings does not cover return shipping. Upon request, a return label can be provided, and the shipping fees will be deducted from the return amount. Whether a label is provided or you use your own, the return must be en route within 7 days from approval. Any return sent past this window will be subject to a 15% restocking fee. Once your return has arrived in our studio, please allow up to 3 business days for your return to be received in & processed. Once your return is processed, the original form of payment will be credited for the merchandise amount only. Original shipping charges cannot be refunded. Funds may take up to 10 business days to return to your account.",
          ],
          [
            "Lalo Stylings reserves the right to limit returns and exchanges if a customer exhibits any activity that is considered fraudulent or abusive of our return policy.",
          ],
          ["**EXCHANGE POLICY**"],
          [
            "Lalo Stylings will accept items for exchange up to 30 days after the delivery date. The original item must be returned in new, unworn, and salable condition in order to process the exchange. Lalo Stylings does not cover return shipping. [PENDIENTE CONFIRMAR CON LALO]",
          ],
          [
            "Once your original order return is processed, you will be emailed a digital gift card in the amount of the original purchase price of the piece(s). The gift card does not expire and can be used towards any item(s) on lalostylings.com until there is no remaining balance.",
          ],
          ["**GIFT RETURN POLICY**"],
          [
            "Eligible items received as gifts and originally purchased on lalostylings.com can be returned and are processed as exchanges. This excludes all items denoted in the final sale section above. Once your gift return is processed, you will be emailed a digital gift card in the amount of the original purchase price of the piece(s). The gift card does not expire and can be used towards any item(s) on lalostylings.com until there is no remaining balance. Lalo Stylings does not cover return shipping.",
          ],
          ["**CANCELLATION POLICY**"],
          [
            "Lalo Stylings will only accept order cancellations within 48 hours of when the order was placed. If you need to cancel an order, please email us ASAP at hello@lalostylings.com to process your cancellation. Order cancellations requested after 48 hours may be subject to a 15% restocking fee if we have already begun work on the piece(s).",
          ],
        ],
      },
    ],
  },

  customJewelry: {
    nav: {
      label: "Sections",
      whatWeCreate: "What We Create",
      process: "The Process",
      whyUs: "Why Us",
      ourWork: "Our Work",
      shop: "Shop",
    },
    startMyDesign: "Start My Design",
    hero: {
      eyebrow: "Since 1995 · Free Consultation",
      title: "CUSTOM FINE JEWELRY HANDCRAFTED IN LOS ANGELES",
      text: "Your vision is the beginning of a masterpiece. Guided by our master artisans, we’ll transform your idea, from a simple sketch to a timeless piece that is yours alone. Let’s create the one jewel that tells your story.",
      cta: "Start My Design · Free Consultation",
    },
    trust: {
      label: "Why clients trust us",
      items: [
        { value: "31", label: "Years of craftsmanship" },
        { value: "GIA", label: "Certified diamonds" },
        { value: "2 to 4 weeks", label: "Average delivery [PENDIENTE CONFIRMAR CON LALO]" },
        { value: "Free Consultation", label: "" },
      ],
    },
    create: {
      eyebrow: "What We Create",
      title: "WHAT CAN WE CREATE TOGETHER?",
      intro: "Custom engagement rings, bespoke designs, fine gifts, and heirloom upgrades, all crafted by hand in our Los Angeles studio.",
      items: [
        {
          title: "Bespoke Jewelry Design",
          text: "Start from a blank page. We guide you through 3D modeling and stone selection until the design on screen is the one in your head.",
          alt: "A bespoke chain-link bracelet mixing polished gold and diamond-pavé links with a central round diamond, presented in a green velvet box",
        },
        {
          title: "Engagement & Wedding Rings",
          text: "The piece she’ll wear every day for the rest of her life. GIA-certified diamonds and ethically sourced gemstones, set by hand.",
          alt: "A hand wearing a custom princess-cut diamond engagement ring with a pavé band and matching diamond wedding band",
        },
        {
          title: "Re-Create an Heirloom",
          text: "That ring in the drawer nobody wears. We reset the stones and transform old gold into something she’ll actually put on.",
          alt: "A Lalo Stylings jeweler modeling a ring in 3D CAD software and sketching it by hand while re-creating a piece",
        },
        {
          title: "Bracelets & Fine Gifts",
          text: "Personalized bracelets and necklaces for the milestones that deserve more than a gift card.",
          alt: "A diamond tennis bracelet in gold worn on the wrist, catching the sunlight",
        },
      ],
    },
    story: {
      eyebrow: "Our Story",
      title: "THREE DECADES AT THE BENCH",
      paragraphs: [
        "Our founder didn’t start in a factory. He started in a small traditional workshop, learning an art that takes decades to master, and can’t be automated.",
        "Thirty-one years later, every piece that leaves our studio is still cast, set, and polished by hand. We’re not just jewelers. We’re artisans, storytellers, and keepers of a craft passed down through generations.",
        "When you choose Lalo Stylings, you’re not buying a beautiful object. You’re commissioning one.",
      ],
      alt: "Master jeweler wearing a loupe, handcrafting a custom gold ring at the bench in the Lalo Stylings Los Angeles workshop",
    },
    process: {
      eyebrow: "The Process",
      title: "HOW IT WORKS",
      intro: "Four steps. No surprises, no commitment until you approve the design.",
      steps: [
        {
          title: "Share Your Vision",
          text: "A sketch, a photo, or just a feeling. Bring us what you have. Your first consultation is free, with no obligation to go further.",
        },
        {
          title: "Perfect the Design",
          text: "We turn your idea into a photorealistic 3D model and refine it together: the stone, the setting, the metal, as many times as you need. Nothing is crafted, and you’re not committed, until you approve it.",
        },
        {
          title: "We Craft Your Piece",
          text: "Once you approve, your piece is cast, set, and polished by hand in our LA workshop, with updates as it comes to life.",
        },
        {
          title: "Your Masterpiece Arrives",
          text: "Delivered ready for the moment: packaged, insured, and cared for long after you take it home. Most pieces are ready within two to four weeks of approving the design. [PENDIENTE CONFIRMAR CON LALO]",
        },
      ],
    },
    whyUs: {
      eyebrow: "Why We’re Different",
      title: "WHY OUR RINGS AREN’T LIKE THE ONES IN THE MALL",
      intro:
        "Most engagement rings pass through four hands before they reach you: designer, manufacturer, distributor, retailer. Each one adds a margin. We’re the workshop. You’re talking directly to the people cutting, setting, and polishing your ring.",
      storeTitle: "A TRADITIONAL JEWELRY STORE",
      store: [
        "Pick from what’s in the case",
        "Mass-produced, cast in batches",
        "Retail markup on every stone",
        "Salesperson, not a jeweler",
        "Identical to thousands of others",
      ],
      us: [
        "Designed around your idea from zero",
        "Hand-crafted, one at a time",
        "Direct from the workshop, no middlemen",
        "You speak with the master jeweler",
        "Yours alone. Literally one in the world",
      ],
    },
    stories: {
      eyebrow: "Client Stories",
      title: "THE RINGS BEHIND THE STORIES",
      intro: "Every piece we make starts with someone trying to say something they couldn’t put into words.",
      items: [
        {
          title: "Alejandro & Andrea, a blue diamond that appeared only once",
          text: "Alejandro and Andrea didn't want a ring that existed anywhere else. Over several sessions we searched until we found it: a rare blue diamond, deep and luminous, the kind of stone that surfaces once and never again. Their wedding bands were built around it.",
          alt: "A hand wearing a custom oval teal sapphire solitaire ring in a gold band",
        },
        {
          title: "Mariana & Diego, an emerald that crossed three generations",
          text: "Diego came to the studio with an art deco brooch that belonged to Mariana's grandmother. The original setting was beyond saving, but at its center sat a Colombian emerald with a green so alive it stopped us. We freed the stone and rebuilt around it: a modern, minimal setting that let the emerald carry the whole piece, and that looked like Mariana.",
          alt: "A couple holding hands, the bride-to-be wearing a custom diamond halo engagement ring, in black and white",
        },
        {
          title: "Lucía & Tomás, beauty in the imperfect",
          text: "They didn't want the classic polished bands. They wanted something raw, organic, a piece that felt like it already had a history on day one. We worked in white gold but skipped the rhodium plating, leaving the metal's warm natural tone exposed, then scattered black diamonds across the surface with no pattern at all.",
          alt: "A lakeside marriage proposal, a man on one knee presenting the engagement ring box",
        },
      ],
    },
    gallery: {
      eyebrow: "Our Work",
      title: "CREATIONS THAT TELL A STORY",
      intro:
        "We believe custom jewelry should be as unique as the person who wears it. Each handcrafted piece in this gallery is a testament to that belief, a story of love, celebration, or personal expression, brought to life through master craftsmanship in our Los Angeles studio. This is more than jewelry; it’s a legacy in the making.",
      alts: [
        "Handcrafted diamond engagement rings custom made in our Los Angeles studio, styled on white carnations",
        "Handcrafted white gold diamond engagement rings and wedding bands, custom made in our Los Angeles studio",
        "Handcrafted yellow gold ring with green gemstones, custom made in our Los Angeles studio",
        "Handcrafted toi et moi ring with a pear-cut diamond and emerald-cut green gemstone, custom made in our Los Angeles studio",
        "Handcrafted gold drop earrings with blue, green and pink gemstones, custom made in our Los Angeles studio",
        "Handcrafted gold sapphire rings and a textured diamond band, custom made in our Los Angeles studio",
        "Handcrafted gold necklace set with an array of multicolored gemstones, custom made in our Los Angeles studio",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "BEFORE YOU ASK",
      items: [
        {
          q: "How much does a custom ring cost?",
          a: "It depends entirely on the stone and the design, which is why we don't publish prices. It would be like quoting a suit without taking measurements. What we can tell you is this: because we're the workshop, you're not paying a retail markup. The same budget that buys a ring at a traditional jeweler buys a noticeably better stone here. Tell us your range and we'll show you exactly what's possible within it, no obligation.",
        },
        {
          q: "How long does it take?",
          a: "Most pieces are ready within two to four weeks from the moment you approve the design. [PENDIENTE CONFIRMAR CON LALO] If you have a date in mind, a proposal or an anniversary, tell us early and we'll work to that timeline.",
        },
        {
          q: "What if I don’t like the design?",
          a: "You never get to that point. Before anything is made, you see a photorealistic 3D model of your piece, and we adjust it as many times as needed: the stone, the setting, the metal, the proportions. Nothing is crafted, and you're not committed, until you approve that design.",
        },
        {
          q: "I don’t know anything about diamonds. Is that a problem?",
          a: "Not at all. Most of our clients arrive exactly the same way, and that's what the consultation is for. We'll walk you through cut, clarity and color in plain language, and more importantly, which of those things you actually see with the naked eye and which ones only raise the price. You'll make the decision knowing exactly what you're buying.",
        },
        {
          q: "Can you work with a stone or a ring I already have?",
          a: "Yes, and it's some of our favorite work. We can reuse stones from an inherited piece, melt down old gold, or build something entirely new around an element that already means something to you. Some of the pieces we're proudest of started out sitting in a drawer.",
        },
        {
          q: "Do I have to come to the studio?",
          a: "You don't. We can run the whole process over video and messages, and we ship insured across the United States. That said, if you're in Los Angeles, you're welcome to visit the workshop. Seeing where and how your piece is made changes the experience entirely.",
        },
      ],
    },
    finalCta: {
      title: "FROM OUR COLLECTIONS TO YOUR OWN CREATIONS.",
      text: "Discover exclusive designs or bring your vision to life with custom jewelry.",
      cta: "Book a Free Consultation",
    },
    footer: {
      tagline: "Handcrafted fine jewelry, made to order in Downtown Los Angeles.",
      studio: "STUDIO",
      follow: "FOLLOW",
      explore: "EXPLORE",
      shop: "Shop",
      giftGuides: "Gift Guides",
      about: "About",
      bottom: "© 2026 Lalo Stylings · Privacy Policy · Designed by SCNDAL",
    },
  },

  quote: {
    dialogLabel: "Start My Design",
    doneTitle: "Your Project Is On Its Way",
    doneText:
      "Thank you. One of our master jewelers is already reading through your idea. You’ll hear back from us within 24 hours with first thoughts on your piece, and answers to anything you’re still wondering about. No obligation, no pressure. Just the beginning of something made only for you.",
    doneNote: "Keep an eye on your inbox, and check your spam folder just in case.",
    step: "Step {n} of {total}",
    occasionTitle: "What brings you here?",
    occasionText: "Tell us what inspired your piece.",
    occasions: {
      Engagement: { label: "Engagement", hint: "Proposal ring" },
      Wedding: { label: "Wedding", hint: "Bands and rings" },
      Anniversary: { label: "Anniversary", hint: "A love milestone" },
      Birthday: { label: "Birthday", hint: "A meaningful gift" },
      Quinceañera: { label: "Quinceañera", hint: "Her big moment" },
      Graduation: { label: "Graduation", hint: "A lasting achievement" },
      "Just for me": { label: "Just for me", hint: "Personal collection" },
      "Corporate gifts": { label: "Corporate gifts", hint: "Your logo" },
      Other: { label: "Other", hint: "Tell us more" },
    },
    pieceTitle: "What are you looking for?",
    pieces: {
      Ring: "Ring",
      "Engagement ring": "Engagement ring",
      "Wedding band": "Wedding band",
      Bracelet: "Bracelet",
      "Necklace or pendant": "Necklace or pendant",
      Earrings: "Earrings",
      "Not sure yet": "Not sure yet",
    },
    visionTitle: "Tell us about your vision",
    visionPlaceholder: "Describe your idea: the occasion, the style, any details that inspire you...",
    contactTitle: "Where can we reach you?",
    contactText: "One of our master jewelers will get back to you within 24 hours. Free consultation, no obligation.",
    back: "← Back",
    continue: "Continue →",
    submit: "Send My Project",
  },

  thankYou: {
    navLabel: "Custom jewelry",
    nav: { whatWeCreate: "What We Create", process: "The Process", story: "Our Story", creations: "Our Creations" },
    startProject: "START YOUR PROJECT",
    title: "YOUR VISION IS IN GOOD HANDS",
    text: "We've received your request and can't wait to bring your story to life.",
    returnHome: "RETURN TO HOMEPAGE",
    nextTitle: "What Happens Next?",
    steps: [
      {
        title: "1. We Review Your Request",
        text: "Our team carefully reviews every detail you shared to match you with the right artisan.",
        alt: "A jeweler reviewing a custom ring design",
      },
      {
        title: "2. An Expert Reaches Out",
        text: "Within 24 hours, one of our master jewelers will contact you directly to schedule your complimentary consultation.",
        alt: "A master jeweler on a call with a client",
      },
      {
        title: "3. We Start Creating Together",
        text: "From your first sketch to the final piece, your vision becomes a masterpiece.",
        alt: "A custom ring being handcrafted at the bench",
      },
    ],
  },

  social: {
    title: "NEWEST PIECES",
    follow: "Follow us",
    website: "Website",
  },

  notFound: {
    title: "Page not found",
    text: "The page you are looking for has moved or no longer exists.",
  },


  welcome: {
    dialogLabel: "Welcome offer",
    eyebrow: "WELCOME TO LALO STYLINGS",
    title: "A Gift From Us, To You",
    text: "Join our list and enjoy 10% off your first order. Be the first to discover new pieces and private events.",
    emailLabel: "Email",
    placeholder: "Enter your email",
    submit: "Unlock 10% Off",
    submitting: "Unlocking…",
    legal:
      "By subscribing, you agree to receive marketing emails from Lalo Stylings. Unsubscribe anytime. One use per customer. Excludes custom jewelry.",
    noThanks: "No thanks",
    successTitle: "Welcome to the family",
    codeLabel: "Your code",
    copy: "Copy code",
    copied: "Copied",
    sent: "We've also sent it to your email.",
    startShopping: "Start Shopping",
    email: {
      subject: "Your 10% welcome gift from Lalo Stylings",
      preheader: "Your code for 10% off your first order is inside.",
      title: "A Gift From Us, To You",
      text: "Thank you for joining Lalo Stylings. Enjoy 10% off your first order with this code:",
      cta: "Shop Now",
      terms: "One use per customer. Excludes custom jewelry.",
      studio: "Our studio",
    },
  },
  error: {
    title: "We’ll be right back",
    text: "This page could not load right now. Please try again in a moment, or call us at (213) 431-3250.",
    retry: "Try again",
  },
};

export type Dictionary = typeof en;
