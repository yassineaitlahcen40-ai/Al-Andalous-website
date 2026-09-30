import type { NextRequest } from "next/server";

import type { Locale } from "@/lib/types";

export const locales: Locale[] = ["en", "fr", "ar"];
export const defaultLocale: Locale = "en";

const ARABIC_COUNTRIES = new Set([
  "MA",
  "DZ",
  "TN",
  "EG",
  "SA",
  "AE",
  "QA",
  "KW",
  "OM",
  "BH",
  "JO",
  "LB",
  "IQ",
  "SY",
  "LY",
  "SD",
  "YE",
  "PS",
  "MR"
]);

const FRENCH_COUNTRIES = new Set([
  "FR",
  "BE",
  "CH",
  "LU",
  "MC",
  "CA",
  "SN",
  "CI",
  "CM",
  "MA",
  "DZ",
  "TN"
]);

export const dictionary = {
  en: {
    localeLabel: "English",
    brandTag: "Moroccan luxury kaftans for elegant moments worldwide",
    nav: {
      home: "Home",
      shop: "Shop",
      collections: "Collections",
      about: "About",
      contact: "Contact",
      cart: "Cart",
      checkout: "Checkout"
    },
    hero: {
      eyebrow: "Marrakech-inspired couture",
      title: "Refined Moroccan kaftans with heritage in every detail",
      text: "Al Andalous brings together warm Moroccan elegance, hand-finished details, and a polished international shopping experience.",
      ctaPrimary: "Explore the boutique",
      ctaSecondary: "Discover our story"
    },
    sections: {
      featured: "Featured Kaftans",
      arrivals: "New Arrivals",
      craftsmanship: "Crafted with Moroccan grace",
      collections: "Collections",
      testimonials: "Client Notes",
      newsletter: "Join the Al Andalous circle",
      related: "You may also love",
      shopIntro: "Browse our signature kaftans",
      aboutTitle: "A heritage of elegance",
      contactTitle: "Speak with our atelier",
      cartTitle: "Your cart",
      checkoutTitle: "Checkout",
      collectionTitle: "Curated collections"
    },
    common: {
      shopNow: "Shop now",
      viewDetails: "View details",
      selectSize: "Select size",
      sizingNote: "The selected size is approximate. You will be contacted after your order is confirmed by a member of our team to take your exact measurements.",
      price: "Price",
      quantity: "Quantity",
      addToCart: "Add to cart",
      continueShopping: "Continue shopping",
      subtotal: "Subtotal",
      total: "Total",
      remove: "Remove",
      emptyCart: "Your cart is empty.",
      startShopping: "Start shopping",
      shipping: "Shipping",
      orderSummary: "Order summary",
      customerInfo: "Customer information",
      placeOrder: "Place order",
      newsletterPlaceholder: "Enter your email",
      newsletterButton: "Subscribe",
      sortBy: "Sort by",
      allCollections: "All collections",
      featuredCollection: "Featured",
      elegantStyles: "Elegant Styles",
      specialPieces: "Special Pieces",
      filter: "Filter",
      phone: "Phone",
      payment: "Payment",
      address1: "Address line 1",
      address2: "Address line 2",
      city: "City",
      region: "Region",
      postalCode: "Postal code",
      calculatedLater: "Calculated later",
      heritage: "Heritage",
      boutique: "Boutique",
      related: "Related",
      contactLabel: "Contact",
      clientExperience: "Client Experience",
      newsletterLabel: "Newsletter",
      signatureEdit: "Signature Edit",
      noProducts: "Add kaftan files to start building the boutique."
    },
    home: {
      craftsmanshipText:
        "Our kaftans celebrate Moroccan savoir-faire through rich fabrics, graceful cuts, and carefully finished traditional details.",
      aboutSnippet:
        "From Marrakech-inspired palettes to ceremonial silhouettes, each piece is designed to travel beautifully from intimate gatherings to grand celebrations.",
      newsletterText:
        "Receive private collection updates, styling inspiration, and international launch news.",
      testimonialOne:
        "The finish feels exceptional. It arrived ready for a wedding weekend and looked even more luxurious in person.",
      testimonialTwo:
        "A rare mix of Moroccan soul and modern refinement. The shopping experience felt beautifully considered.",
      testimonialThree:
        "Elegant customer service, clear sizing, and a kaftan that made the occasion unforgettable.",
      globalReady:
        "Prepared for international shipping, clear sizing, and future payment expansion."
    },
    shop: {
      description:
        "Explore every kaftan, sort by price, and select the silhouette that fits your celebration."
    },
    collections: {
      featured:
        "Showcasing standout designs chosen for their timeless lines and rich finishes.",
      elegant:
        "Fluid silhouettes and refined tones for weddings, evenings, and elevated festive wear.",
      special:
        "Distinctive pieces with bolder embroidery, statement trims, and celebratory presence."
    },
    about: {
      intro:
        "Al Andalous is a family brand rooted in Moroccan elegance and created for women who want heritage, warmth, and sophistication in one garment.",
      body:
        "Every kaftan draws on the spirit of Marrakech: noble color, decorative restraint, and artisanal finishing. We focus on pieces that feel ceremonial yet effortless, ready for international clients who value authenticity and polish."
    },
    contact: {
      intro:
        "We welcome bridal inquiries, special occasion requests, international shipping questions, and private styling conversations.",
      form: {
        name: "Full name",
        email: "Email address",
        country: "Country",
        message: "Tell us about your request",
        send: "Send message"
      }
    },
    checkout: {
      paymentNote: "Pay cash when your order arrives at your door.",
      shippingNote:
        "Shipping is free on every order.",
      cashOnDelivery: "Cash on delivery",
      cashOnDeliveryNote: "Pay when your order arrives",
      deliveryFee: "Delivery",
      free: "Free",
      secureCheckout: "Secure checkout",
      requiredFields: "Please complete all required fields.",
      orderReceived: "Order received",
      orderReceivedNote: "We will contact you shortly to confirm your delivery.",
      orderNumber: "Order number",
      backToShop: "Continue shopping",
      paymentUnavailable: "Please complete all required fields before placing your order.",
      processing: "Processing..."
    },
    footer: {
      rights: "All rights reserved.",
      usefulLinks: "Useful links",
      followUs: "Follow us"
    }
  },
  fr: {
    localeLabel: "Francais",
    brandTag: "Kaftans marocains de luxe pour des moments elegants dans le monde entier",
    nav: {
      home: "Accueil",
      shop: "Boutique",
      collections: "Collections",
      about: "A propos",
      contact: "Contact",
      cart: "Panier",
      checkout: "Paiement"
    },
    hero: {
      eyebrow: "Couture inspiree de Marrakech",
      title: "Des kaftans marocains raffines, portes par l'heritage",
      text: "Al Andalous unit l'elegance marocaine, les finitions artisanales et une experience d'achat fluide pour une clientele internationale.",
      ctaPrimary: "Explorer la boutique",
      ctaSecondary: "Decouvrir notre histoire"
    },
    sections: {
      featured: "Kaftans a l'honneur",
      arrivals: "Nouveautes",
      craftsmanship: "La grace de l'artisanat marocain",
      collections: "Collections",
      testimonials: "Avis clients",
      newsletter: "Rejoignez l'univers Al Andalous",
      related: "Vous aimerez aussi",
      shopIntro: "Parcourez nos kaftans signatures",
      aboutTitle: "Un heritage d'elegance",
      contactTitle: "Contactez notre atelier",
      cartTitle: "Votre panier",
      checkoutTitle: "Paiement",
      collectionTitle: "Collections selectionnees"
    },
    common: {
      shopNow: "Acheter",
      viewDetails: "Voir le detail",
      selectSize: "Choisir la taille",
      sizingNote: "La taille choisie est approximative. Un membre de notre équipe vous contactera après confirmation de votre commande afin de prendre vos mesures exactes.",
      price: "Prix",
      quantity: "Quantite",
      addToCart: "Ajouter au panier",
      continueShopping: "Continuer vos achats",
      subtotal: "Sous-total",
      total: "Total",
      remove: "Supprimer",
      emptyCart: "Votre panier est vide.",
      startShopping: "Commencer vos achats",
      shipping: "Livraison",
      orderSummary: "Resume de commande",
      customerInfo: "Informations client",
      placeOrder: "Passer la commande",
      newsletterPlaceholder: "Votre e-mail",
      newsletterButton: "S'abonner",
      sortBy: "Trier par",
      allCollections: "Toutes les collections",
      featuredCollection: "Selection",
      elegantStyles: "Styles elegants",
      specialPieces: "Pieces d'exception",
      filter: "Filtrer",
      phone: "Telephone",
      payment: "Paiement",
      address1: "Adresse ligne 1",
      address2: "Adresse ligne 2",
      city: "Ville",
      region: "Region",
      postalCode: "Code postal",
      calculatedLater: "Calcule plus tard",
      heritage: "Heritage",
      boutique: "Boutique",
      related: "Associes",
      contactLabel: "Contact",
      clientExperience: "Experience client",
      newsletterLabel: "Newsletter",
      signatureEdit: "Selection",
      noProducts: "Ajoutez des fichiers kaftan pour commencer a remplir la boutique."
    },
    home: {
      craftsmanshipText:
        "Nos kaftans mettent a l'honneur le savoir-faire marocain grace a des tissus riches, des coupes gracieuses et des details traditionnels soignes.",
      aboutSnippet:
        "Des palettes inspirees de Marrakech aux silhouettes de ceremonie, chaque piece accompagne aussi bien les moments intimes que les grandes celebrations.",
      newsletterText:
        "Recevez les nouveautes, l'inspiration stylisme et les informations sur nos lancements internationaux.",
      testimonialOne:
        "Les finitions sont superbes. Mon kaftan est arrive pret pour un mariage et paraissait encore plus luxueux en vrai.",
      testimonialTwo:
        "Un melange rare entre ame marocaine et modernite. Toute l'experience d'achat est soigneusement pensee.",
      testimonialThree:
        "Service elegant, tailles claires et une piece qui a rendu l'evenement inoubliable.",
      globalReady:
        "Prepare pour l'expedition internationale, des tailles claires et des integrations de paiement a venir."
    },
    shop: {
      description:
        "Explorez chaque kaftan, triez par prix et trouvez la silhouette ideale pour votre celebration."
    },
    collections: {
      featured:
        "Des modeles remarquables choisis pour leurs lignes intemporelles et leurs finitions riches.",
      elegant:
        "Des silhouettes fluides et des tons raffines pour mariages, soirees et fetes elegantes.",
      special:
        "Des pieces plus audacieuses avec broderies affirmees, galons precieux et allure festive."
    },
    about: {
      intro:
        "Al Andalous est une maison familiale ancree dans l'elegance marocaine, pensee pour les femmes qui recherchent heritage, chaleur et sophistication.",
      body:
        "Chaque kaftan s'inspire de l'esprit de Marrakech : couleurs nobles, decoration maitrisee et finitions artisanales. Nous creons des pieces ceremonielles mais fluides, adaptees a une clientele internationale qui valorise l'authenticite."
    },
    contact: {
      intro:
        "Nous repondons aux demandes mariage, occasions speciales, expeditions internationales et conseils personnalises.",
      form: {
        name: "Nom complet",
        email: "Adresse e-mail",
        country: "Pays",
        message: "Parlez-nous de votre demande",
        send: "Envoyer"
      }
    },
    checkout: {
      paymentNote: "Payez en espèces à la livraison de votre commande.",
      shippingNote:
        "La livraison est offerte sur toutes les commandes.",
      cashOnDelivery: "Paiement à la livraison",
      cashOnDeliveryNote: "Payez à la réception de votre commande",
      deliveryFee: "Livraison",
      free: "Offerte",
      secureCheckout: "Paiement sécurisé",
      requiredFields: "Veuillez remplir tous les champs obligatoires.",
      orderReceived: "Commande reçue",
      orderReceivedNote: "Nous vous contacterons bientôt pour confirmer la livraison.",
      orderNumber: "Numéro de commande",
      backToShop: "Continuer vos achats",
      paymentUnavailable: "Veuillez remplir tous les champs obligatoires avant de valider votre commande.",
      processing: "Traitement..."
    },
    footer: {
      rights: "Tous droits reserves.",
      usefulLinks: "Liens utiles",
      followUs: "Suivez-nous"
    }
  },
  ar: {
    localeLabel: "العربية",
    brandTag: "قفاطين مغربية فاخرة للحظات انيقة حول العالم",
    nav: {
      home: "الرئيسية",
      shop: "المتجر",
      collections: "المجموعات",
      about: "من نحن",
      contact: "اتصل بنا",
      cart: "السلة",
      checkout: "الدفع"
    },
    hero: {
      eyebrow: "اناقة مستوحاة من مراكش",
      title: "قفاطين مغربية راقية تحمل روح التراث في كل تفصيل",
      text: "الاندلس تجمع بين الدفء المغربي والتشطيب الحرفي وتجربة تسوق راقية لعميلات من مختلف دول العالم.",
      ctaPrimary: "اكتشف المتجر",
      ctaSecondary: "تعرف على قصتنا"
    },
    sections: {
      featured: "قفاطين مميزة",
      arrivals: "وصل حديثا",
      craftsmanship: "حرفية مغربية بنعومة فاخرة",
      collections: "المجموعات",
      testimonials: "آراء العميلات",
      newsletter: "انضمي الى عالم الاندلس",
      related: "قد يعجبك ايضا",
      shopIntro: "تصفحي تشكيلتنا المميزة",
      aboutTitle: "حكاية اناقة اصيلة",
      contactTitle: "تواصلي مع مشغلنا",
      cartTitle: "سلتك",
      checkoutTitle: "الدفع",
      collectionTitle: "مجموعات مختارة"
    },
    common: {
      shopNow: "تسوقي الآن",
      viewDetails: "عرض التفاصيل",
      selectSize: "اختاري المقاس",
      sizingNote: "المقاس المختار تقريبي. سيتواصل معك أحد أعضاء فريقنا بعد تأكيد طلبك لأخذ قياساتك الدقيقة.",
      price: "السعر",
      quantity: "الكمية",
      addToCart: "اضافة الى السلة",
      continueShopping: "متابعة التسوق",
      subtotal: "المجموع الفرعي",
      total: "الاجمالي",
      remove: "حذف",
      emptyCart: "السلة فارغة.",
      startShopping: "ابدئي التسوق",
      shipping: "الشحن",
      orderSummary: "ملخص الطلب",
      customerInfo: "بيانات العميل",
      placeOrder: "تاكيد الطلب",
      newsletterPlaceholder: "ادخلي بريدك الالكتروني",
      newsletterButton: "اشتراك",
      sortBy: "ترتيب حسب",
      allCollections: "كل المجموعات",
      featuredCollection: "مختارات",
      elegantStyles: "تصاميم راقية",
      specialPieces: "قطع استثنائية",
      filter: "تصفية",
      phone: "الهاتف",
      payment: "الدفع",
      address1: "العنوان 1",
      address2: "العنوان 2",
      city: "المدينة",
      region: "المنطقة",
      postalCode: "الرمز البريدي",
      calculatedLater: "يحسب لاحقا",
      heritage: "التراث",
      boutique: "المتجر",
      related: "منتجات ذات صلة",
      contactLabel: "اتصال",
      clientExperience: "تجربة العميلات",
      newsletterLabel: "النشرة البريدية",
      signatureEdit: "مختارات مميزة",
      noProducts: "اضف ملفات القفاطين لبدء بناء المتجر."
    },
    home: {
      craftsmanshipText:
        "تحتفي قفاطيننا بالحرفية المغربية من خلال الاقمشة الغنية والقصات الانسيابية والتفاصيل التقليدية المتقنة.",
      aboutSnippet:
        "من الالوان المستوحاة من مراكش الى القصات الاحتفالية، صممت كل قطعة لترافقك في المناسبات الخاصة باحساس فاخر واصيل.",
      newsletterText:
        "احصلي على اخبار التشكيلات الجديدة وافكار التنسيق وتحديثات الاطلاق الدولي.",
      testimonialOne:
        "التشطيب رائع جدا. وصل القفطان جاهزا لمناسبة زفاف وكان افخم مما توقعت.",
      testimonialTwo:
        "مزيج نادر بين الروح المغربية والاناقة العصرية. تجربة التسوق كلها مدروسة بعناية.",
      testimonialThree:
        "خدمة راقية ومقاسات واضحة وقطعة جعلت المناسبة لا تنسى.",
      globalReady:
        "مهيأ للشحن الدولي مع مقاسات واضحة وقابلية اضافة وسائل دفع جديدة مستقبلا."
    },
    shop: {
      description:
        "تصفحي جميع القفاطين، رتبي حسب السعر، واختاري التصميم المناسب لمناسبتك."
    },
    collections: {
      featured:
        "تصاميم مختارة بعناية لخطوطها الخالدة وتشطيباتها الغنية.",
      elegant:
        "قصات انسيابية ودرجات راقية تناسب الاعراس والسهرات والمناسبات الانيقة.",
      special:
        "قطع لافتة بتطريزات اغنى وتفاصيل اكثر حضورا للمناسبات الكبيرة."
    },
    about: {
      intro:
        "الاندلس علامة عائلية متجذرة في الاناقة المغربية وموجهة للنساء اللواتي يبحثن عن التراث والدفء والرقي في قطعة واحدة.",
      body:
        "كل قفطان يستلهم روح مراكش من حيث الالوان النبيلة والزخرفة المتزنة واللمسات الحرفية. نركز على قطع احتفالية ناعمة تناسب عميلات دوليات يقدرن الاصالة والاتقان."
    },
    contact: {
      intro:
        "نرحب بطلبات الاعراس والمناسبات الخاصة والاستفسارات المتعلقة بالشحن الدولي والتنسيق الخاص.",
      form: {
        name: "الاسم الكامل",
        email: "البريد الالكتروني",
        country: "الدولة",
        message: "اخبرينا بطلبك",
        send: "ارسال"
      }
    },
    checkout: {
      paymentNote: "ادفعي نقدًا عند وصول طلبك إلى باب منزلك.",
      shippingNote:
        "التوصيل مجاني على جميع الطلبات.",
      cashOnDelivery: "الدفع عند الاستلام",
      cashOnDeliveryNote: "ادفعي عند وصول طلبك",
      deliveryFee: "التوصيل",
      free: "مجاني",
      secureCheckout: "دفع آمن",
      requiredFields: "يرجى إكمال جميع الحقول المطلوبة.",
      orderReceived: "تم استلام الطلب",
      orderReceivedNote: "سنتواصل معك قريبا لتأكيد التوصيل.",
      orderNumber: "رقم الطلب",
      backToShop: "متابعة التسوق",
      paymentUnavailable: "يرجى إكمال جميع الحقول المطلوبة قبل تأكيد الطلب.",
      processing: "جاري المعالجة..."
    },
    footer: {
      rights: "جميع الحقوق محفوظة.",
      usefulLinks: "روابط مهمة",
      followUs: "تابعونا"
    }
  }
} as const;

export function isLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}

export function getDictionary(locale: Locale) {
  return dictionary[locale];
}

export function isRTL(locale: Locale) {
  return locale === "ar";
}

export function getDirection(locale: Locale) {
  return isRTL(locale) ? "rtl" : "ltr";
}

export function detectBestLocale(request: NextRequest): Locale {
  const country =
    request.headers.get("x-vercel-ip-country") ||
    request.headers.get("cf-ipcountry") ||
    "";

  if (ARABIC_COUNTRIES.has(country)) {
    return "ar";
  }

  if (FRENCH_COUNTRIES.has(country) && country !== "MA") {
    return "fr";
  }

  const languageHeader = request.headers.get("accept-language")?.toLowerCase() || "";

  if (languageHeader.includes("ar")) {
    return "ar";
  }

  if (languageHeader.includes("fr")) {
    return "fr";
  }

  return defaultLocale;
}
