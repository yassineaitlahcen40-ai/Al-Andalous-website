import type { Locale } from "./types";
export const SITE_URL = "https://atwabalandalous.com";
export const SEO_LOCALES: Locale[] = ["ar", "fr", "en"];
export function absoluteUrl(path = "") { return `${SITE_URL}${path}`; }
export function localeAlternates(path = "") {
 return Object.fromEntries([...SEO_LOCALES.map(locale=>[locale,absoluteUrl(`/${locale}${path}`)]),["x-default",absoluteUrl(`/en${path}`)]]);
}
export const pageCopy = {
 en: {
  Home: ["Al Andalous | Kaftans for occasions in Morocco", "Explore Atwab Al Andalous kaftans for weddings, celebrations and evenings in Morocco. Browse designs, colours, size options and prices in MAD."],
  Shop: ["Shop kaftans by colour and price | Al Andalous", "Browse the Al Andalous kaftan catalogue. Compare colours and decorative details, filter size options and see prices in Moroccan dirhams."],
  Collections: ["Kaftan collections and occasion styles | Al Andalous", "Explore Al Andalous kaftan collections, from simple silhouettes to patterned and decorated designs. View photos and compare prices in MAD."],
  About: ["About Al Andalous clothing shop | Atwab Al Andalous", "Meet Al Andalous, also known as Atwab Al Andalous. Explore our kaftan catalogue and contact our team about measurements and design details."],
  Contact: ["Contact Al Andalous about kaftans | Morocco", "Contact the Al Andalous team about a kaftan, measurements or your order. Confirm product details, availability and delivery arrangements before ordering."],
  Cart: ["Your shopping bag | Al Andalous", "Review the kaftans and size options in your Al Andalous shopping bag."],
  Checkout: ["Cash-on-delivery checkout | Al Andalous", "Review your Al Andalous order and enter your contact details for cash-on-delivery checkout."]
 },
 fr: {
  Home: ["Al Andalous | Caftans de cérémonie au Maroc", "Découvrez les caftans Atwab Al Andalous pour les mariages, fêtes et soirées au Maroc. Comparez les modèles, les tailles et les prix en dirhams."],
  Shop: ["Caftans par couleur et prix | Al Andalous", "Parcourez le catalogue de caftans Al Andalous. Comparez les couleurs et les décors, filtrez les tailles proposées et consultez les prix en dirhams."],
  Collections: ["Collections de caftans pour vos occasions | Al Andalous", "Explorez les collections de caftans Al Andalous : lignes sobres, motifs et décors. Consultez les photos de chaque modèle et son prix en dirhams."],
  About: ["À propos de la boutique Al Andalous | Atwab Al Andalous", "Découvrez Al Andalous, également connue sous le nom Atwab Al Andalous, sa collection de caftans et les informations utiles pour choisir votre modèle."],
  Contact: ["Contacter Al Andalous pour un caftan | Maroc", "Contactez Al Andalous pour les mesures, un modèle ou votre commande. Confirmez les détails du caftan, sa disponibilité et les modalités de livraison."],
  Cart: ["Votre panier | Al Andalous", "Consultez les caftans et les tailles de votre panier Al Andalous."],
  Checkout: ["Commande et paiement à la livraison | Al Andalous", "Vérifiez votre commande Al Andalous et renseignez vos coordonnées pour le paiement à la livraison."]
 },
 ar: {
  Home: ["قفاطين الأندلس للمناسبات في المغرب | أثواب الأندلس", "اكتشفي قفاطين أثواب الأندلس للأعراس والاحتفالات والسهرات في المغرب. قارني التصاميم والألوان وخيارات المقاسات والأسعار بالدرهم المغربي."],
  Shop: ["تشكيلة قفاطين الأندلس بالألوان والأسعار", "تصفّحي تشكيلة قفاطين الأندلس، وقارني الألوان والتفاصيل الزخرفية وخيارات المقاسات. اطّلعي على صور كل تصميم وسعره بالدرهم المغربي."],
  Collections: ["مجموعات قفاطين الأندلس لمناسباتك", "اكتشفي مجموعات قفاطين الأندلس، من التصاميم البسيطة إلى النقوش والزخارف المتنوعة. شاهدي الصور وقارني الأسعار بالدرهم المغربي."],
  About: ["عن متجر الأندلس للملابس | أثواب الأندلس", "تعرّفي على متجر الأندلس، المعروف أيضاً باسم أثواب الأندلس، وتشكيلته من قفاطين المناسبات وطريقة التواصل للاستفسار عن التصاميم والقياسات."],
  Contact: ["تواصلي مع الأندلس للاستفسار عن القفاطين", "تواصلي مع فريق الأندلس للاستفسار عن تصميم أو القياسات أو طلبك. أكّدي تفاصيل القفطان والتوفر وترتيبات التوصيل قبل الطلب."],
  Cart: ["سلة التسوق | الأندلس", "راجعي القفاطين والمقاسات التي اخترتها في سلة الأندلس."],
  Checkout: ["تأكيد الطلب والدفع عند الاستلام | الأندلس", "راجعي طلبك لدى الأندلس وأدخلي بيانات التواصل للدفع عند الاستلام."]
 }
} as const;
export type PageKey = keyof typeof pageCopy.en;
export const pagePaths: Record<PageKey,string> = { Home:"",Shop:"/shop",Collections:"/collections",About:"/about",Contact:"/contact",Cart:"/cart",Checkout:"/checkout" };
