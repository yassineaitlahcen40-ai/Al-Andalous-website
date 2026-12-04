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
  "en": {
    "localeLabel": "English",
    "brandTag": "Al Andalous kaftans for celebrations, weddings and evenings.",
    "nav": {
      "home": "Home",
      "shop": "Shop",
      "collections": "Collections",
      "about": "About",
      "contact": "Contact",
      "cart": "Cart",
      "checkout": "Checkout"
    },
    "hero": {
      "eyebrow": "Al Andalous · kaftans",
      "title": "Kaftans in Casablanca, with delivery throughout Morocco",
      "text": "Discover the Atwab Al Andalous kaftan collection from our shop in Casablanca. Compare colours, sizes and prices in MAD, then submit a cash-on-delivery order request. Delivery is included throughout Morocco; our team confirms your details on WhatsApp.",
      "ctaPrimary": "Browse the kaftans",
      "ctaSecondary": "About Al Andalous"
    },
    "sections": {
      "featured": "Featured kaftans",
      "arrivals": "New Arrivals",
      "craftsmanship": "Explore the kaftan collection",
      "collections": "Collections",
      "newsletter": "Join the Al Andalous circle",
      "related": "You may also love",
      "shopIntro": "Find your occasion kaftan",
      "aboutTitle": "About Al Andalous",
      "contactTitle": "Contact Al Andalous",
      "cartTitle": "Your cart",
      "checkoutTitle": "Checkout",
      "collectionTitle": "Curated collections"
    },
    "common": {
      "shopNow": "Shop now",
      "viewDetails": "View details",
      "selectSize": "Select size",
      "sizingNote": "The selected size is approximate. You will be contacted after your order is confirmed by a member of our team to take your exact measurements.",
      "price": "Price",
      "quantity": "Quantity",
      "addToCart": "Add to cart",
      "continueShopping": "Continue shopping",
      "subtotal": "Subtotal",
      "total": "Total",
      "remove": "Remove",
      "emptyCart": "Your cart is empty.",
      "startShopping": "Start shopping",
      "shipping": "Shipping",
      "orderSummary": "Order summary",
      "customerInfo": "Customer information",
      "placeOrder": "Submit order request",
      "newsletterPlaceholder": "Enter your email",
      "newsletterButton": "Subscribe",
      "sortBy": "Sort by",
      "allCollections": "All collections",
      "featuredCollection": "Featured",
      "elegantStyles": "Elegant Styles",
      "specialPieces": "Special Pieces",
      "filter": "Filter",
      "phone": "Phone number (WhatsApp)",
      "payment": "Payment",
      "address1": "Address line 1",
      "address2": "Address line 2",
      "city": "City",
      "region": "Region",
      "postalCode": "Postal code",
      "calculatedLater": "Calculated later",
      "heritage": "Our shop",
      "boutique": "Boutique",
      "related": "Related",
      "contactLabel": "Contact",
      "clientExperience": "Client Experience",
      "newsletterLabel": "Newsletter",
      "signatureEdit": "Signature Edit",
      "noProducts": "Add kaftan files to start building the boutique."
    },
    "home": {
      "craftsmanshipText": "Explore kaftans in a range of colours, with decorative borders, patterns and belts shown in the product photographs.",
      "aboutSnippet": "Compare designs for weddings, family celebrations and evenings, from simple lines to more elaborate decoration.",
      "newsletterText": "Receive private collection updates, styling inspiration, and international launch news.",
      "globalReady": "See prices in Moroccan dirhams and contact Al Andalous to confirm measurements and availability."
    },
    "shop": {
      "description": "Browse kaftans from our Casablanca shop. Compare designs, sizes and prices in MAD, with delivery included throughout Morocco."
    },
    "collections": {
      "featured": "Showcasing standout designs chosen for their timeless lines and rich finishes.",
      "elegant": "Fluid silhouettes and refined tones for weddings, evenings, and elevated festive wear.",
      "special": "Distinctive pieces with bolder embroidery, statement trims, and celebratory presence."
    },
    "about": {
      "intro": "Al Andalous, also known as Atwab Al Andalous, is a clothing shop with a catalogue of kaftans for special occasions.",
      "body": "Explore the photographs, colours and decorative details of each design. Product pages show the listed size options and prices in Moroccan dirhams. Contact our team to confirm measurements, availability and any details you need before ordering."
    },
    "contact": {
      "intro": "Contact our Casablanca shop about kaftans, measurements or your order. We deliver throughout Morocco, with delivery included. Our team contacts you on WhatsApp to confirm order and delivery details.",
      "form": {
        "name": "Full name",
        "email": "Email address",
        "country": "Country",
        "message": "Tell us about your request",
        "send": "Send message"
      }
    },
    "checkout": {
      "paymentNote": "Submit your order request. Al Andalous will contact you to confirm your order and delivery details. No online payment is required.",
      "shippingNote": "Shipping is free on every order.",
      "cashOnDelivery": "Cash on delivery",
      "cashOnDeliveryNote": "Pay when your order arrives",
      "deliveryFee": "Delivery included",
      "free": "Free",
      "secureCheckout": "Order request · No online payment",
      "requiredFields": "Please complete all required fields.",
      "orderReceived": "Order request received",
      "orderReceivedNote": "Thank you for your order request from Atwab Al Andalous. A member of our team will contact you on WhatsApp as soon as possible to confirm your order and delivery details.",
      "orderNumber": "Order number",
      "backToShop": "Continue shopping",
      "paymentUnavailable": "Your order request could not be saved. Please try again.",
      "processing": "Processing..."
    },
    "footer": {
      "rights": "All rights reserved.",
      "usefulLinks": "Useful links",
      "followUs": "Follow us"
    }
  },
  "fr": {
    "localeLabel": "Français",
    "brandTag": "Les caftans Al Andalous pour les mariages, fêtes et soirées.",
    "nav": {
      "home": "Accueil",
      "shop": "Boutique",
      "collections": "Collections",
      "about": "À propos",
      "contact": "Contact",
      "cart": "Panier",
      "checkout": "Paiement"
    },
    "hero": {
      "eyebrow": "Al Andalous · caftans",
      "title": "Caftans à Casablanca, livraison partout au Maroc",
      "text": "Découvrez la collection de caftans Atwab Al Andalous, notre boutique à Casablanca. Comparez les couleurs, les tailles et les prix en dirhams, puis envoyez votre demande de commande avec paiement à la livraison. La livraison est incluse partout au Maroc ; notre équipe confirme vos coordonnées sur WhatsApp.",
      "ctaPrimary": "Découvrir les caftans",
      "ctaSecondary": "À propos d’Al Andalous"
    },
    "sections": {
      "featured": "Notre sélection de caftans",
      "arrivals": "Nouveautes",
      "craftsmanship": "Découvrez la collection de caftans",
      "collections": "Collections",
      "newsletter": "Rejoignez l'univers Al Andalous",
      "related": "Vous aimerez aussi",
      "shopIntro": "Trouvez votre caftan de cérémonie",
      "aboutTitle": "À propos d’Al Andalous",
      "contactTitle": "Contactez notre atelier",
      "cartTitle": "Votre panier",
      "checkoutTitle": "Paiement",
      "collectionTitle": "Collections selectionnees"
    },
    "common": {
      "shopNow": "Acheter",
      "viewDetails": "Voir le detail",
      "selectSize": "Choisir la taille",
      "sizingNote": "La taille choisie est approximative. Un membre de notre équipe vous contactera après confirmation de votre commande afin de prendre vos mesures exactes.",
      "price": "Prix",
      "quantity": "Quantite",
      "addToCart": "Ajouter au panier",
      "continueShopping": "Continuer vos achats",
      "subtotal": "Sous-total",
      "total": "Total",
      "remove": "Supprimer",
      "emptyCart": "Votre panier est vide.",
      "startShopping": "Commencer vos achats",
      "shipping": "Livraison",
      "orderSummary": "Resume de commande",
      "customerInfo": "Informations client",
      "placeOrder": "Envoyer la demande de commande",
      "newsletterPlaceholder": "Votre e-mail",
      "newsletterButton": "S'abonner",
      "sortBy": "Trier par",
      "allCollections": "Toutes les collections",
      "featuredCollection": "Selection",
      "elegantStyles": "Styles elegants",
      "specialPieces": "Pieces d'exception",
      "filter": "Filtrer",
      "phone": "Numéro de téléphone (WhatsApp)",
      "payment": "Paiement",
      "address1": "Adresse ligne 1",
      "address2": "Adresse ligne 2",
      "city": "Ville",
      "region": "Region",
      "postalCode": "Code postal",
      "calculatedLater": "Calcule plus tard",
      "heritage": "Notre boutique",
      "boutique": "Boutique",
      "related": "Associes",
      "contactLabel": "Contact",
      "clientExperience": "Experience client",
      "newsletterLabel": "Newsletter",
      "signatureEdit": "Selection",
      "noProducts": "Ajoutez des fichiers kaftan pour commencer a remplir la boutique."
    },
    "home": {
      "craftsmanshipText": "Découvrez des caftans aux couleurs variées, avec les bordures, motifs et ceintures visibles sur les photos.",
      "aboutSnippet": "Comparez les modèles pour les mariages, fêtes de famille et soirées, des lignes sobres aux décors plus travaillés.",
      "newsletterText": "Recevez les nouveautes, l'inspiration stylisme et les informations sur nos lancements internationaux.",
      "globalReady": "Consultez les prix en dirhams et contactez Al Andalous pour confirmer les mesures et la disponibilité."
    },
    "shop": {
      "description": "Découvrez les caftans de notre boutique à Casablanca. Comparez les modèles, les tailles et les prix en dirhams, avec livraison incluse partout au Maroc."
    },
    "collections": {
      "featured": "Des modeles remarquables choisis pour leurs lignes intemporelles et leurs finitions riches.",
      "elegant": "Des silhouettes fluides et des tons raffines pour mariages, soirees et fetes elegantes.",
      "special": "Des pieces plus audacieuses avec broderies affirmees, galons precieux et allure festive."
    },
    "about": {
      "intro": "Al Andalous, également connue sous le nom Atwab Al Andalous, est une boutique de vêtements qui présente une collection de caftans pour les occasions.",
      "body": "Découvrez les photos, les couleurs et les détails décoratifs de chaque modèle. Les fiches indiquent les tailles proposées et les prix en dirhams marocains. Contactez notre équipe pour confirmer les mesures, la disponibilité et les précisions utiles avant de commander."
    },
    "contact": {
      "intro": "Contactez notre boutique à Casablanca pour les caftans, les mesures ou votre commande. Nous livrons partout au Maroc, sans frais de livraison. Notre équipe vous contacte sur WhatsApp pour confirmer les détails de votre commande et de la livraison.",
      "form": {
        "name": "Nom complet",
        "email": "Adresse e-mail",
        "country": "Pays",
        "message": "Votre message",
        "send": "Envoyer"
      }
    },
    "checkout": {
      "paymentNote": "Envoyez votre demande de commande. Al Andalous vous contactera pour confirmer votre commande et les modalités de livraison. Aucun paiement en ligne n’est demandé.",
      "shippingNote": "La livraison est offerte sur toutes les commandes.",
      "cashOnDelivery": "Paiement à la livraison",
      "cashOnDeliveryNote": "Payez à la réception de votre commande",
      "deliveryFee": "Livraison incluse",
      "free": "Offerte",
      "secureCheckout": "Demande de commande · Aucun paiement en ligne",
      "requiredFields": "Veuillez remplir tous les champs obligatoires.",
      "orderReceived": "Demande de commande reçue",
      "orderReceivedNote": "Merci pour votre demande de commande auprès d’Atwab Al Andalous. Un membre de notre équipe vous contactera sur WhatsApp dès que possible pour confirmer votre commande et vos coordonnées de livraison.",
      "orderNumber": "Numéro de commande",
      "backToShop": "Continuer vos achats",
      "paymentUnavailable": "Votre demande de commande n’a pas pu être enregistrée. Veuillez réessayer.",
      "processing": "Traitement..."
    },
    "footer": {
      "rights": "Tous droits reserves.",
      "usefulLinks": "Liens utiles",
      "followUs": "Suivez-nous"
    }
  },
  "ar": {
    "localeLabel": "العربية",
    "brandTag": "قفاطين الأندلس للأعراس والاحتفالات والسهرات.",
    "nav": {
      "home": "الرئيسية",
      "shop": "المتجر",
      "collections": "المجموعات",
      "about": "من نحن",
      "contact": "اتصل بنا",
      "cart": "السلة",
      "checkout": "الدفع"
    },
    "hero": {
      "eyebrow": "الأندلس · قفاطين للمناسبات",
      "title": "قفاطين في الدار البيضاء، والتوصيل إلى جميع أنحاء المغرب",
      "text": "اكتشفي تشكيلة قفاطين أثواب الأندلس من متجرنا في الدار البيضاء. قارني الألوان والمقاسات والأسعار بالدرهم، ثم أرسلي طلب الشراء مع الدفع عند الاستلام. التوصيل مشمول إلى جميع أنحاء المغرب، ويتواصل معك فريقنا عبر واتساب لتأكيد التفاصيل.",
      "ctaPrimary": "تصفّحي القفاطين",
      "ctaSecondary": "تعرّفي على الأندلس"
    },
    "sections": {
      "featured": "مختارات من القفاطين",
      "arrivals": "وصل حديثا",
      "craftsmanship": "اكتشفي تشكيلة القفاطين",
      "collections": "المجموعات",
      "newsletter": "انضمي الى عالم الاندلس",
      "related": "قد يعجبك ايضا",
      "shopIntro": "اختاري قفطاناً لمناسبتك",
      "aboutTitle": "عن الأندلس",
      "contactTitle": "تواصلي مع الأندلس",
      "cartTitle": "سلتك",
      "checkoutTitle": "الدفع",
      "collectionTitle": "مجموعات مختارة"
    },
    "common": {
      "shopNow": "تسوقي الآن",
      "viewDetails": "عرض التفاصيل",
      "selectSize": "اختاري المقاس",
      "sizingNote": "المقاس المختار تقريبي. سيتواصل معك أحد أعضاء فريقنا بعد تأكيد طلبك لأخذ قياساتك الدقيقة.",
      "price": "السعر",
      "quantity": "الكمية",
      "addToCart": "اضافة الى السلة",
      "continueShopping": "متابعة التسوق",
      "subtotal": "المجموع الفرعي",
      "total": "الاجمالي",
      "remove": "حذف",
      "emptyCart": "السلة فارغة.",
      "startShopping": "ابدئي التسوق",
      "shipping": "الشحن",
      "orderSummary": "ملخص الطلب",
      "customerInfo": "بيانات العميل",
      "placeOrder": "إرسال طلب الشراء",
      "newsletterPlaceholder": "ادخلي بريدك الالكتروني",
      "newsletterButton": "اشتراك",
      "sortBy": "ترتيب حسب",
      "allCollections": "كل المجموعات",
      "featuredCollection": "مختارات",
      "elegantStyles": "تصاميم راقية",
      "specialPieces": "قطع استثنائية",
      "filter": "تصفية",
      "phone": "رقم الهاتف (واتساب)",
      "payment": "الدفع",
      "address1": "العنوان 1",
      "address2": "العنوان 2",
      "city": "المدينة",
      "region": "المنطقة",
      "postalCode": "الرمز البريدي",
      "calculatedLater": "يحسب لاحقا",
      "heritage": "متجرنا",
      "boutique": "المتجر",
      "related": "منتجات ذات صلة",
      "contactLabel": "اتصال",
      "clientExperience": "تجربة العميلات",
      "newsletterLabel": "النشرة البريدية",
      "signatureEdit": "مختارات مميزة",
      "noProducts": "اضف ملفات القفاطين لبدء بناء المتجر."
    },
    "home": {
      "craftsmanshipText": "تصفّحي قفاطين بألوان متنوعة، وشاهدي الحواف الزخرفية والنقوش والأحزمة في صور المنتجات.",
      "aboutSnippet": "قارني تصاميم للأعراس والاحتفالات العائلية والسهرات، من الخطوط البسيطة إلى الزخارف الأكثر تفصيلاً.",
      "newsletterText": "احصلي على اخبار التشكيلات الجديدة وافكار التنسيق وتحديثات الاطلاق الدولي.",
      "globalReady": "اطّلعي على الأسعار بالدرهم المغربي، وتواصلي مع الأندلس لتأكيد القياسات والتوفر."
    },
    "shop": {
      "description": "تصفّحي قفاطين متجرنا في الدار البيضاء. قارني التصاميم والمقاسات والأسعار بالدرهم، مع توصيل مشمول إلى جميع أنحاء المغرب."
    },
    "collections": {
      "featured": "تصاميم مختارة بعناية لخطوطها الخالدة وتشطيباتها الغنية.",
      "elegant": "قصات انسيابية ودرجات راقية تناسب الاعراس والسهرات والمناسبات الانيقة.",
      "special": "قطع لافتة بتطريزات اغنى وتفاصيل اكثر حضورا للمناسبات الكبيرة."
    },
    "about": {
      "intro": "الأندلس، المعروفة أيضاً باسم أثواب الأندلس، متجر ملابس يعرض تشكيلة من القفاطين للمناسبات.",
      "body": "تعرّفي على كل تصميم من خلال صوره وألوانه وتفاصيله الزخرفية. تعرض صفحات المنتجات خيارات المقاسات والأسعار بالدرهم المغربي. تواصلي مع فريقنا لتأكيد القياسات والتوفر وأي تفاصيل تحتاجينها قبل الطلب."
    },
    "contact": {
      "intro": "تواصلي مع متجرنا في الدار البيضاء للاستفسار عن القفاطين أو القياسات أو طلبك. نوصل إلى جميع أنحاء المغرب دون رسوم توصيل. يتواصل معك فريقنا عبر واتساب لتأكيد تفاصيل الطلب والتوصيل.",
      "form": {
        "name": "الاسم الكامل",
        "email": "البريد الالكتروني",
        "country": "الدولة",
        "message": "اخبرينا بطلبك",
        "send": "ارسال"
      }
    },
    "checkout": {
      "paymentNote": "أرسلي طلب الشراء. سيتواصل معك فريق الأندلس لتأكيد طلبك وتفاصيل التوصيل. لا يلزم الدفع عبر الإنترنت.",
      "shippingNote": "التوصيل مجاني على جميع الطلبات.",
      "cashOnDelivery": "الدفع عند الاستلام",
      "cashOnDeliveryNote": "ادفعي عند وصول طلبك",
      "deliveryFee": "التوصيل مشمول",
      "free": "مجاني",
      "secureCheckout": "طلب شراء · لا يوجد دفع عبر الإنترنت",
      "requiredFields": "يرجى إكمال جميع الحقول المطلوبة.",
      "orderReceived": "تم استلام طلب الشراء",
      "orderReceivedNote": "شكرًا لإرسال طلب الشراء إلى أثواب الأندلس. سيتواصل معك أحد أفراد فريقنا عبر واتساب في أقرب وقت ممكن لتأكيد طلبك وبيانات التوصيل.",
      "orderNumber": "رقم الطلب",
      "backToShop": "متابعة التسوق",
      "paymentUnavailable": "تعذر حفظ طلب الشراء. يرجى المحاولة مرة أخرى.",
      "processing": "جاري المعالجة..."
    },
    "footer": {
      "rights": "جميع الحقوق محفوظة.",
      "usefulLinks": "روابط مهمة",
      "followUs": "تابعونا"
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
