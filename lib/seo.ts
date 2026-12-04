import type { Locale } from "./types";
export const SITE_URL = "https://atwabalandalous.com";
export const SEO_LOCALES: Locale[] = ["ar", "fr", "en"];
export function absoluteUrl(path = "") { return `${SITE_URL}${path}`; }
export function localeAlternates(path = "") {
 return Object.fromEntries([...SEO_LOCALES.map(locale=>[locale,absoluteUrl(`/${locale}${path}`)]),["x-default",absoluteUrl(`/en${path}`)]]);
}
export const pageCopy = {
 en: {
  Home: ["Kaftans in Casablanca & Morocco | Atwab Al Andalous", "Explore kaftans from Atwab Al Andalous in Casablanca. View prices in MAD, request cash on delivery and get delivery included throughout Morocco."],
  Shop: ["Shop kaftans in Morocco | Al Andalous Casablanca", "Browse kaftans, compare colours, sizes and MAD prices. Order from Al Andalous in Casablanca with cash on delivery and delivery included throughout Morocco."],
  Collections: ["Kaftan collections and occasion styles | Al Andalous", "Explore Al Andalous kaftan collections, from simple silhouettes to patterned and decorated designs. View photos and compare prices in MAD."],
  About: ["About Al Andalous clothing shop | Atwab Al Andalous", "Meet Al Andalous, also known as Atwab Al Andalous. Explore our kaftan catalogue and contact our team about measurements and design details."],
  Contact: ["Contact our Casablanca kaftan shop | Al Andalous", "Contact Atwab Al Andalous in Casablanca about kaftans, sizing and orders. Delivery included throughout Morocco; order details confirmed on WhatsApp."],
  Cart: ["Your shopping bag | Al Andalous", "Review the kaftans and size options in your Al Andalous shopping bag."],
  Checkout: ["Cash-on-delivery checkout | Al Andalous", "Review your Al Andalous order and enter your contact details for cash-on-delivery checkout."]
 },
 fr: {
  Home: ["Caftans à Casablanca et au Maroc | Atwab Al Andalous", "Découvrez les caftans Atwab Al Andalous à Casablanca : prix en dirhams, paiement à la livraison et livraison incluse partout au Maroc."],
  Shop: ["Acheter un caftan au Maroc | Al Andalous Casablanca", "Comparez les caftans, couleurs, tailles et prix en dirhams. Boutique à Casablanca, paiement à la livraison et livraison incluse partout au Maroc."],
  Collections: ["Collections de caftans pour vos occasions | Al Andalous", "Explorez les collections de caftans Al Andalous : lignes sobres, motifs et décors. Consultez les photos de chaque modèle et son prix en dirhams."],
  About: ["À propos de la boutique Al Andalous | Atwab Al Andalous", "Découvrez Al Andalous, également connue sous le nom Atwab Al Andalous, sa collection de caftans et les informations utiles pour choisir votre modèle."],
  Contact: ["Boutique de caftans à Casablanca : contact | Al Andalous", "Contactez Atwab Al Andalous à Casablanca pour un caftan, les mesures ou une commande. Livraison incluse partout au Maroc, confirmation sur WhatsApp."],
  Cart: ["Votre panier | Al Andalous", "Consultez les caftans et les tailles de votre panier Al Andalous."],
  Checkout: ["Commande et paiement à la livraison | Al Andalous", "Vérifiez votre commande Al Andalous et renseignez vos coordonnées pour le paiement à la livraison."]
 },
 ar: {
  Home: ["قفاطين بالدار البيضاء وتوصيل لكل المغرب | أثواب الأندلس", "اكتشفي قفاطين أثواب الأندلس من متجرنا بالدار البيضاء. أسعار بالدرهم، دفع عند الاستلام وتوصيل مشمول إلى جميع أنحاء المغرب."],
  Shop: ["شراء قفطان في المغرب | متجر الأندلس بالدار البيضاء", "قارني القفاطين والألوان والمقاسات والأسعار بالدرهم. متجرنا بالدار البيضاء يوفر الدفع عند الاستلام والتوصيل المشمول إلى جميع أنحاء المغرب."],
  Collections: ["مجموعات قفاطين الأندلس لمناسباتك", "اكتشفي مجموعات قفاطين الأندلس، من التصاميم البسيطة إلى النقوش والزخارف المتنوعة. شاهدي الصور وقارني الأسعار بالدرهم المغربي."],
  About: ["عن متجر الأندلس للملابس | أثواب الأندلس", "تعرّفي على متجر الأندلس، المعروف أيضاً باسم أثواب الأندلس، وتشكيلته من قفاطين المناسبات وطريقة التواصل للاستفسار عن التصاميم والقياسات."],
  Contact: ["تواصلي مع متجر القفاطين بالدار البيضاء | أثواب الأندلس", "تواصلي مع أثواب الأندلس بالدار البيضاء للاستفسار عن القفاطين والقياسات والطلبات. توصيل مشمول لكل المغرب وتأكيد التفاصيل عبر واتساب."],
  Cart: ["سلة التسوق | الأندلس", "راجعي القفاطين والمقاسات التي اخترتها في سلة الأندلس."],
  Checkout: ["تأكيد الطلب والدفع عند الاستلام | الأندلس", "راجعي طلبك لدى الأندلس وأدخلي بيانات التواصل للدفع عند الاستلام."]
 }
} as const;
export type PageKey = keyof typeof pageCopy.en;
export const pagePaths: Record<PageKey,string> = { Home:"",Shop:"/shop",Collections:"/collections",About:"/about",Contact:"/contact",Cart:"/cart",Checkout:"/checkout" };
