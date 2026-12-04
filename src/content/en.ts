/**
 * English copy for the Jawa Ginger Chews one-page site.
 *
 * Conventions
 * - `null` = information we do not have yet. Render the sibling `placeholder`
 *   string as a clearly marked placeholder (see `common.placeholder.template`).
 * - `{name}` tokens are templates; replace them at render time.
 * - Contact facts (address, email, WhatsApp number, social URLs, legal company
 *   name) live in `src/config/site.ts`. This file only holds their labels.
 */
export const en = {
  meta: {
    title: "Jawa Ginger Chews | Premium Soft Ginger Candy",
    description:
      "Jawa Ginger Chews is a premium ginger candy inspired by Java's spice heritage. Soft, chewy and warming. Partner with us to distribute it in your market.",
    ogTitle: "Jawa Ginger Chews | The Authentic Taste of Java Ginger",
    ogDescription:
      "A premium soft ginger chew with an Indonesian spice identity. Discover the product and explore partnership opportunities for your market.",
    keywords: [
      "Jawa Ginger Chews",
      "ginger candy",
      "ginger chewy candy",
      "soft ginger chews",
      "premium ginger candy",
      "Indonesian ginger candy",
      "ginger candy supplier",
      "ginger candy distributor",
      "ginger candy manufacturer",
    ],
  },

  nav: {
    items: {
      home: "Home",
      about: "About Us",
      product: "Our Product",
      story: "Our Story",
      contact: "Contact",
    },
    cta: "Become Our Partner",
    a11y: {
      mainNav: "Main navigation",
      chapterNav: "Chapter navigation",
      logo: "Jawa Ginger Chews, back to top",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skipToContent: "Skip to content",
      goToSection: "Go to {section}",
    },
  },

  hero: {
    headline: "Discover the Authentic Taste of Java Ginger.",
    subheadline:
      "Experience the warmth of authentic ginger in every delightful chew. Introducing Jawa Ginger Chews, a modern expression of tropical ginger goodness.",
    primaryCta: "Explore Our Product",
    secondaryCta: "Become Our Partner",
    imageAlt:
      "A box of Jawa Ginger Chews beside a woven basket of individually wrapped chews, fresh ginger root and a hand reaching for one",
    scrollHint: "Scroll to explore",
  },

  marquee: {
    ariaLabel: "Product claims",
    items: ["Premium Quality", "No Added Preservatives", "Gluten Free", "Non GMO"],
  },

  about: {
    intro: {
      headline: "Rooted in Nature, Crafted for Every Moment.",
      description:
        "Jawa Ginger Chews brings the distinctive character of ginger into a delightful chewy candy experience. Inspired by the richness of tropical ingredients, our product celebrates the unique identity of ginger in a modern and enjoyable form.",
    },
    company: {
      title: "About Our Company",
      namePlaceholder: "Official company name",
      overview: null as string | null,
      overviewPlaceholder: "Company overview",
    },
    vision: {
      title: "Our Vision",
      text: null as string | null,
      placeholder: "Company vision statement",
    },
    mission: {
      title: "Our Mission",
      items: null as string[] | null,
      placeholder: "Company mission points",
    },
    values: {
      title: "Our Values",
      items: [
        {
          id: "authentic",
          title: "Authentic Character",
          text: "Warm, bright and unmistakably ginger. We keep that character at the heart of every chew.",
        },
        {
          id: "traditionModern",
          title: "Traditional Meets Modern",
          text: "Inspired by Java's tropical spice heritage, presented in a soft, chewy form made for today.",
        },
        {
          id: "premiumTrust",
          title: "Premium You Can Trust",
          text: "We hold every detail to a premium standard and keep our claims clear and honest.",
        },
        {
          id: "globalAmbition",
          title: "Global Ambition",
          text: "Our ambition is to match the expectations of international markets and earn a place on shelves around the world.",
        },
      ],
    },
    quality: {
      title: "Our Commitment to Quality",
      text: "Our quality promises are printed right on the pack, and we stand behind every one.",
      claims: ["Premium Quality", "No Added Preservatives", "Gluten Free", "Non GMO"],
    },
  },

  product: {
    highlight: {
      headline: "Meet Jawa Ginger Chews",
      name: "Jawa Ginger Chews",
      category: "Soft Ginger Candy",
      description:
        "Soft, chewy ginger candy with a warmth that lingers. Ready to enjoy anywhere and share with anyone.",
      packSize: "12 Packs × 45g",
      netWeight: "Net Weight: 540g",
      cta: "Discover Our Product",
      imageAlt: "The five Jawa Ginger Chews flavour boxes on stones, surrounded by ginger, honey, citrus, mint, mango and coffee beans",
    },
    overview: {
      title: "Product Overview",
      text: "Jawa Ginger Chews is a premium ginger candy with a soft, chewy texture and a warm ginger character. No added preservatives, gluten free and non GMO.",
    },
    packaging: {
      title: "Product Packaging",
      text: "Each box holds 12 packs of 45g, for a total net weight of 540g. A format made for store shelves, gifting and moments of sharing.",
    },
    info: {
      title: "Product Information",
      rows: [
        { label: "Product Name", value: "Jawa Ginger Chews" },
        { label: "Category", value: "Ginger Candy" },
        { label: "Packaging", value: "12 Packs" },
        { label: "Weight per Pack", value: "45g" },
        { label: "Total Net Weight", value: "540g" },
      ],
    },
    cta: {
      headline: "Looking to Stock Jawa Ginger Chews?",
      text: "Share a few details about your business and our team will be in touch.",
      label: "Become Our Partner",
    },
  },

  features: {
    headline: "Quality You Can Recognize",
    lead: "Four promises, printed on every pack.",
    items: [
      {
        id: "premiumQuality",
        title: "Premium Quality",
        text: "A premium standard you can taste in every soft, warming chew.",
      },
      {
        id: "noAddedPreservatives",
        title: "No Added Preservatives",
        text: "Ginger warmth without added preservatives, a promise printed on every pack.",
      },
      {
        id: "glutenFree",
        title: "Gluten Free",
        text: "Soft ginger chews that are gluten free and easy to share at any table.",
      },
      {
        id: "nonGmo",
        title: "Non GMO",
        text: "Non GMO, true to the honest character behind every pack.",
      },
    ],
  },

  gallery: {
    title: "Our Flavours",
    hint: "Select a flavour to see the pack in full.",
    viewCta: "View",
    views: [
      { id: "original", title: "Original Ginger & Honey", alt: "Jawa Ginger Chews Original Ginger & Honey box, cream packaging", placeholder: "Product photo — Original Ginger & Honey" },
      { id: "mango", title: "Mango Flavour", alt: "Jawa Ginger Chews with Mango Flavour box, green packaging", placeholder: "Product photo — Mango Flavour" },
      { id: "citrus", title: "Citrus Flavour", alt: "Jawa Ginger Chews with Citrus Flavour box, yellow packaging", placeholder: "Product photo — Citrus Flavour" },
      { id: "coffee", title: "Coffee Flavour", alt: "Jawa Ginger Chews with Coffee Flavour box, brown packaging", placeholder: "Product photo — Coffee Flavour" },
      { id: "mint", title: "Mint Flavour", alt: "Jawa Ginger Chews with Mint Flavour box, blue packaging", placeholder: "Product photo — Mint Flavour" },
    ],
    lightbox: {
      dialogLabel: "Product gallery",
      open: "Open {title} in full view",
      close: "Close gallery",
      next: "Next image",
      previous: "Previous image",
      counter: "{current} of {total}",
    },
  },

  story: {
    headline: "From the Richness of Ginger to a Delightful Chewy Experience.",
    philosophyImageAlt: "Illustration of the Jawa Ginger Chews Coffee Flavour box with ginger, coffee beans, leaves and chewy candy cubes",
    intro: "A story of warmth, texture and the spice heritage that inspires every chew.",
    preview: {
      headline: "Bringing the Taste of Ginger to the World.",
      text: "Jawa Ginger Chews celebrates the bold, warm character of ginger, inspired by Java's tropical spice heritage. A taste rooted in tradition, meant to be shared around the world.",
      cta: "Discover Our Story",
    },
    chapters: [
      {
        id: "inspiration",
        title: "The Inspiration",
        text: "Our inspiration is the tropical spice heritage of Java, where ginger brings warmth to everyday moments. Jawa Ginger Chews carries that feeling into a form made for today.",
      },
      {
        id: "experience",
        title: "The Ginger Experience",
        text: "First comes the soft, chewy bite. Then the ginger arrives, warm, bright and gently spicy, lingering long after the last chew.",
      },
      {
        id: "philosophy",
        title: "Our Product Philosophy",
        text: "Traditional character, modern form. We keep the bold spirit of ginger and present it as a premium candy that fits easily into everyday life.",
      },
      {
        id: "commitment",
        title: "Our Commitment",
        text: "We stand behind every promise on our pack: premium quality, no added preservatives, gluten free and non GMO. And we aim to share that warmth with more tables around the world.",
      },
    ],
  },

  partnership: {
    headline: "Let's Grow Together.",
    description:
      "We welcome distributors, retailers, importers, and business partners who are interested in bringing Jawa Ginger Chews to more markets.",
    points: [
      {
        id: "taste",
        title: "A Distinctive Taste",
        text: "Soft, chewy ginger candy with a warm character and a tropical spice identity.",
      },
      {
        id: "format",
        title: "A Clear Format",
        text: "12 Packs × 45g per box, with a total net weight of 540g.",
      },
      {
        id: "claims",
        title: "Honest Claims",
        text: "Premium Quality, No Added Preservatives, Gluten Free and Non GMO, printed on every pack.",
      },
    ],
    note: "Tell us about your market and our team will get back to you.",
    primaryCta: "Become Our Partner",
    secondaryCta: "Contact Our Team",
  },

  contact: {
    headline: "Interested in Jawa Ginger Chews?",
    subheadline: "Let's explore opportunities to bring Jawa Ginger Chews to your market.",
    form: {
      ariaLabel: "Business inquiry form",
      requiredNote: "Fields marked * are required.",
      requiredMark: "required",
      optionalMark: "optional",
      fields: {
        fullName: {
          label: "Full Name",
          placeholder: "Your full name",
        },
        companyName: {
          label: "Company Name",
          placeholder: "Your company or store name",
        },
        email: {
          label: "Email Address",
          placeholder: "name@company.com",
        },
        phone: {
          label: "Phone / WhatsApp",
          placeholder: "Include your country code",
        },
        country: {
          label: "Country",
          placeholder: "Where your business is based",
        },
        businessType: {
          label: "Business Type",
          placeholder: "Select your business type",
          options: [
            { value: "distributor", label: "Distributor" },
            { value: "importer", label: "Importer" },
            { value: "retailer", label: "Retailer" },
            { value: "wholesaler", label: "Wholesaler" },
            { value: "reseller", label: "Reseller" },
            { value: "other", label: "Other" },
          ],
        },
        subject: {
          label: "Inquiry Subject",
          placeholder: "For example: distribution in your country",
        },
        message: {
          label: "Message",
          placeholder: "Tell us about your business, your market and what you are looking for.",
        },
        honeypot: {
          label: "Leave this field empty",
        },
      },
      submit: "Send Business Inquiry",
      sending: "Sending...",
      success: {
        title: "Thank you. Your inquiry has been sent.",
        text: "Our team will review your message and get in touch by email.",
        again: "Send another inquiry",
      },
      error: {
        title: "Your inquiry could not be sent.",
        text: "Please check your connection and try again in a moment.",
        rateLimited: {
          title: "Too many attempts.",
          text: "Please wait a few minutes before sending another inquiry.",
        },
        unavailable: {
          title: "The inquiry form is temporarily unavailable.",
          text: "Please try again a little later.",
        },
      },
      validation: {
        summary: "Please check the highlighted fields.",
        tooLong: "Please keep this under {max} characters.",
        fullName: {
          required: "Please enter your full name.",
        },
        companyName: {
          required: "Please enter your company name.",
        },
        email: {
          required: "Please enter your email address.",
          invalid: "Please enter a valid email address, like name@company.com.",
        },
        phone: {
          required: "Please enter your phone or WhatsApp number.",
          invalid: "Please enter a valid phone number, including your country code.",
        },
        country: {
          required: "Please enter your country.",
        },
        businessType: {
          required: "Please select your business type.",
        },
        subject: {
          required: "Please add a subject for your inquiry.",
        },
        message: {
          required: "Please write a short message.",
          tooShort: "Please add a little more detail, at least {min} characters.",
        },
      },
    },
    info: {
      title: "Contact Information",
      address: "Company Address",
      email: "Official Email",
      whatsapp: "WhatsApp Number",
      social: "Social Media",
      socialLink: "Visit our {network} page",
    },
  },

  footer: {
    description:
      "Jawa Ginger Chews is a premium soft ginger candy inspired by Java's tropical spice heritage. Warm, chewy and meant to be shared.",
    headings: {
      navigation: "Explore",
      contact: "Contact",
      social: "Follow Us",
    },
    copyright: "© {year} {company}. All rights reserved.",
  },

  common: {
    placeholder: {
      template: "[{label}]",
      badge: "Placeholder",
      photo: "Product photo — {view}",
    },
    productImageAlt: "Jawa Ginger Chews packaging",
    whatsapp: {
      label: "Chat with us on WhatsApp",
      fallbackLabel: "Contact our team",
    },
    backToTop: "Back to top",
    opensInNewTab: "(opens in a new tab)",
  },
};

export type Dictionary = typeof en;
