import additionsJson from "./catalog-additions.json";
import fs from "fs";
import path from "path";

import type { Locale } from "@/lib/types";
import type { Product, SizePrice } from "@/lib/types";

const additions = additionsJson as Record<string, { images: string[]; collection?: string; en?: {name:string;description:string}; fr?: {name:string;description:string}; ar?: {name:string;description:string} }>;
const root = process.cwd();

function findFirstExistingDirectory(candidates: string[]) {
  return candidates.find((candidate) => fs.existsSync(/*turbopackIgnore: true*/ path.join(/*turbopackIgnore: true*/ root, candidate)));
}

const IMAGE_DIR = "kaftans-pics";
const DESCRIPTION_DIR =
  findFirstExistingDirectory(["descriptions", "description"]) || "descriptions";
const SIZE_DIR = "sizes-prices";

function readDirectorySafe(relativePath: string) {
  const fullPath = path.join(/*turbopackIgnore: true*/ root, relativePath);

  if (!fs.existsSync(/*turbopackIgnore: true*/ fullPath)) {
    return [];
  }

  return fs.readdirSync(/*turbopackIgnore: true*/ fullPath);
}

function resolveImageFile(id: string) {
  const files = readDirectorySafe(IMAGE_DIR);
  return files.find((file) => path.parse(file).name === id);
}

function parseDescriptionFile(id: string) {
  const filePath = path.join(/*turbopackIgnore: true*/ root, DESCRIPTION_DIR, `${id}.txt`);

  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    return {
      name: `Kaftan ${id}`,
      description: "A timeless Moroccan kaftan that combines traditional elegance with contemporary refinement. Perfect for special occasions and celebrations."
    };
  }

  const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8").trim();
  const lines = raw.split(/\r?\n/).map((line) => line.trim());
  const nonEmpty = lines.filter(Boolean);
  const [name, ...body] = nonEmpty;

  return {
    name: name || `Kaftan ${id}`,
    description: body.join("\n\n") || raw || "Description coming soon."
  };
}

const localizedText: Record<Locale, Record<string, { name: string; description: string }>> = {
  en: {},
  fr: {
    "1": {
      name: "Kaftan Malika Al Andalous",
      description:
        "Un magnifique kaftan marocain en tissu rouge profond, porteur d'élégance et d'héritage royal. Il met en valeur des finitions en sfifa et randa dorées, soigneusement travaillées à la main.\n\nLa broderie luxueuse se prolonge avec élégance sur le devant, les manches et le bas, créant une silhouette équilibrée et raffinée. Les larges manches et la ceinture assortie subliment la ligne féminine tout en gardant un style classique et gracieux.\n\nParfait pour les mariages, occasions spéciales et célébrations festives, ce kaftan associe tradition intemporelle et présence moderne.\n\nConçu pour les femmes qui aiment la sophistication, l’identité culturelle et l'élégance qui se démarque."
    },
    "2": {
      name: "Kaftan Zahra Al Andalous",
      description:
        "Un kaftan marocain élégant dans une teinte fuchsia riche, alliant caractère féminin et savoir-faire traditionnel raffiné. En tissu fluide et doux, il est renforcé par des détails dorés en sfifa et randa, soigneusement disposés sur le devant, les manches et le dos.\n\nLes motifs brodés sont placés avec délicatesse pour créer une allure harmonieuse et luxueuse, tandis que la ceinture structurée met en valeur la taille pour une silhouette gracieuse. Les manches larges et la finition fine reflètent l’artisanat marocain authentique avec une touche contemporaine.\n\nIdéal pour les occasions spéciales, les célébrations et les soirées, ce kaftan offre un parfait équilibre entre tradition et élégance contemporaine.\n\nUne pièce affirmée pour les femmes qui aiment le style vibrant et le design marocain intemporel."
    },
    "3": {
      name: "Kaftan Jade Al Andalous",
      description:
        "Un kaftan marocain raffiné dans une teinte vert jade douce, offrant un parfait mélange de simplicité et d'élégance. Conçu en tissu fluide et léger, il est enrichi d'une délicate sfifa et de fin détails en randa sur le devant et les manches.\n\nLa broderie minimaliste crée un look net et gracieux, idéal pour les femmes qui préfèrent le luxe discret. La coupe fluide et la ceinture ajustable offrent une silhouette flatteuse tout en conservant confort et sophistication.\n\nParfait pour les réunions élégantes, les occasions familiales et les tenues de soirée raffinées, ce kaftan incarne le style marocain moderne avec une touche intemporelle.\n\nUne pièce gracieuse qui reflète l'élégance par la simplicité et le savoir-faire fin."
    },
    "4": {
      name: "Kaftan Nour Al Andalous",
      description:
        "Un kaftan marocain distinctif en tissu imprimé luxueux, mariant motifs floraux et accents dorés élégants. Cette pièce se distingue par sa belle combinaison de tons beige doux et de reflets pourpre profond, créant un look raffiné et saisissant.\n\nSublimé par des détails en sfifa et des motifs subtils en randa sur le devant et les manches, ce kaftan garde son identité traditionnelle tout en embrassant un design plus moderne et artistique. Le tissu léger et fluide apporte confort et mouvement, parfait pour les longues occasions.\n\nLa ceinture assortie souligne magnifiquement la taille, offrant une silhouette flatteuse et féminine.\n\nIdéal pour les grands événements, les célébrations et les rassemblements élégants, ce kaftan est conçu pour les femmes qui souhaitent sortir avec un mélange unique de tradition et de style contemporain."
    },
    "5": {
      name: "Kaftan Royal Andalouse",
      description:
        "Un kaftan marocain luxueux dans une teinte bordeaux profond, reflet d'élégance et de sophistication royale. Conçu en tissu riche et de grande qualité, il est orné de broderies dorées en sfifa et d'un travail de randa très fin, créant une présence majestueuse.\n\nLa broderie détaillée est soigneusement structurée sur le devant, les manches et le bas du kaftan, ce qui lui donne une forte présence tout en gardant une parfaite harmonie dans le design. La ceinture raffinée met en valeur la taille pour une silhouette féminine et élégante.\n\nAvec ses manches larges et sa finition premium, ce kaftan représente l'essence de la haute couture marocaine.\n\nParfait pour les mariages, cérémonies exceptionnelles et occasions prestigieuses, cette pièce est faite pour les femmes qui recherchent le luxe intemporel et une élégance affirmée."
    },
    "6": {
      name: "Kaftan Laila Al Andalous",
      description:
        "Un kaftan marocain moderne dans une teinte bleu royal saisissante, rehaussé d'une ceinture fuchsia vive pour un contraste élégant et audacieux. Conçu en tissu souple et fluide, il associe confort et simplicité raffinée.\n\nLe kaftan présente de fins détails en sfifa sur le devant et les manches, gardant le design épuré tout en conservant son essence marocaine traditionnelle. L'approche minimaliste met en valeur la beauté du tissu et le fort contraste des couleurs.\n\nLa ceinture ajustable définit la taille, créant une silhouette flatteuse et féminine avec une touche contemporaine.\n\nParfait pour une élégance décontractée, les rassemblements familiaux et les occasions stylées, ce kaftan convient aux femmes qui aiment la simplicité moderne avec une touche de tradition."
    },
    "7": {
      name: "Kaftan Sanaa Al Andalous",
      description:
        "Un kaftan marocain raffiné dans une teinte ivoire douce, offrant une élégance discrète et lumineuse. Conçu en tissu léger et fluide, il se distingue par des détails en sfifa très subtils et une finition élégante qui met en valeur son allure classique.\n\nLes lignes simples et la coupe généreuse créent une silhouette équilibrée, idéale pour les femmes qui recherchent un look chic sans excès. L'accord entre la douceur du tissu et la finesse des embellissements donne à la pièce une présence raffinée et contemporaine.\n\nParfait pour les occasions élégantes, les mariages et les événements de jour, ce kaftan reflète le savoir-faire marocain avec une touche moderne.\n\nUne pièce intemporelle pour celles qui aiment la beauté douce, la dignité et une élégance durable."
    },
    "8": {
      name: "Kaftan Amina Al Andalous",
      description:
        "Un kaftan marocain chic dans une palette de terracotta et de beige doux, inspiré de la chaleur des teintes méditerranéennes. En tissu fluide et léger, il offre un rendu élégant et confortable pour les occasions les plus importantes.\n\nLe design est enrichi de détails dorés et de broderies délicates en sfifa, qui ponctuent le devant et les manches avec finesse. La ceinture ajustable permet de souligner la taille tout en gardant une silhouette aérienne et sophistiquée.\n\nIdéal pour les grandes célébrations, mariages et soirées raffinées, ce kaftan apporte une présence noble et une allure élégante.\n\nUne pièce qui célèbre le patrimoine marocain avec un équilibre parfait entre douceur, modernité et luxe discret."
    }
  },
  ar: {
    "1": {
      name: "قفطان مالكة الاندلس",
      description:
        "قفطان مغربي فاخر بتدرج أحمر غني، يحمل روح الأناقة والتراث الملكي. يتميز بتفاصيل السِّفيفة والرندة الذهبية المتقنة، تم إنجازها يدويًا بعناية لتحيي الحرفية المغربية التقليدية.\n\nتتدفق التطريزات الفاخرة بشكل أنيق على مقدمة القفطان والأكمام والسفل، مكونة صورة متوازنة ورائعة. تضيف الأكمام الواسعة والحزام المتناسق نضارة للملامح الأنثوية مع الحفاظ على مظهر كلاسيكي ورقيق.\n\nمثالي للزفاف والمناسبات الخاصة والاحتفالات، ويجمع هذا القفطان بين الأصالة الزمنية والهوية الحديثة المميزة.\n\nمصمم للنساء اللواتي يقدّرن الأناقة والهوية الثقافية والظهور الملفت للنظر."
    },
    "2": {
      name: "قفطان زهرة الاندلس",
      description:
        "قفطان مغربي أنيق بنغمة فوشيا غنية، يجمع بين الأنوثة القوية والحرفية المغربية المكرمة. مصنوع من قماش ناعم ومتدفق، ويزيده أناقة تفاصيل السِّفيفة والرندة الذهبية الدقيقة، موزعة بعناية على الجبهة والأكمام والخلف.\n\nتوضع الأنماط المطرزة بلطف لتشكّل مظهرًا متوازنًا وفاخرًا، بينما يبرز الحزام المخصص الخصر بشكل أنيق. كما تضيف الأكمام الواسعة والتشطيب الدقيق لمسة أصيلة مع لمسة عصرية.\n\nمثالي للمناسبات الخاصة والاحتفالات والمناسبات المسائية، ويمنح هذا القفطان توازنًا مثاليًا بين التراث والمعاصرة.\n\nقطعة مميزة للنساء اللواتي يحببن الأسلوب الحيوي وتصاميم المغرب الخالدة."
    },
    "3": {
      name: "قفطان جيد الاندلس",
      description:
        "قفطان مغربي أنيق بنبرة خضراء فاتحة، يجمع بين البساطة والأناقة في توازن مثالي. مصنوع من قماش ناعم وخفيف، ويُزين بتفاصيل السِّفيفة الدقيقة والرندة الخفيفة على الواجهة والأكمام.\n\nتخلق التطريزات البسيطة مظهرًا نظيفًا ورقيقًا، وهو مثالي للنساء اللواتي يفضلن الفخامة الهادئة. كما توفر القطع المتدفقة والحزام القابل للتعديل صورة مناسبة مع الراحة والأناقة.\n\nمثالي للاجتماعات الأنيقة والزيارات العائلية والمناسبات المسائية الراقية، ويبرز أسلوب المغرب الحديث بنفحة خالدة.\n\nقطعة أنيقة تعكس الأناقة عبر البساطة والتفاصيل الدقيقة."
    },
    "4": {
      name: "قفطان نور الاندلس",
      description:
        "قفطان مغربي مميز بقماش فاخر مطبوع، يضم أنماطًا زهرية وأكسسوارات ذهبية أنيقة. تتميز القطعة بمزيج غني من الألوان البيج الفاتح والأرجواني الداكن، ما يخلق مظهرًا فاخرًا وجذابًا.\n\nبفضل تفاصيل السِّفيفة الدقيقة واللمسات الخفيفة في الرندة على الأمام والأكمام، يحتفظ القفطان بهويته التقليدية مع لمسة حديثة وفنية. يضيف القماش الخفيف والمتدفق راحة وحركة ممتازة طوال المناسبات الطويلة.\n\nيزكّن الحزام المتناسق الخصر بشكل رائع، ويمنح صورة أنثوية وجذابة.\n\nمثالي للأحداث الكبرى والاحتفالات والمناسبات الأنيقة، ويصمم للنساء اللواتي يردن أن يبرزّن بمزيج فريد بين التراث والأسلوب المعاصر."
    },
    "5": {
      name: "قفطان رويال اندلوس",
      description:
        "قفطان مغربي فاخر بلون عنابي عميق، يعكس الأناقة الفخمة والهوية الملكية. مصنوع من قماش غني وعالي الجودة، مزين بتطريزات ذهبية كثيفة في السِّفيفة وتفاصيل الرندة المتقنة، ما يمنحه مظهرًا جريئًا ومهيبًا.\n\nتصمم التطريزات الدقيقة على مقدمة القفطان والأكمام وأسفله بشكل متساوٍ، مما يمنحه حضورًا قويًا مع تناغم كامل في التصميم. يبرز الحزام الأنيق الخصر ليضيف إطلالة أنثوية وأنيقة.\n\nبفضل الأكمام الواسعة والتشطيب الفاخر، يمثل هذا القفطان جوهر الحرفية المغربية الراقية.\n\nمثالي للزفاف والاحتفالات الرسمية والمناسبات المرموقة، وهو مصمم للنساء اللواتي يفضلن الفخامة الخالدة والأناقة المميزة."
    },
    "6": {
      name: "قفطان ليلى الاندلس",
      description:
        "قفطان مغربي عصري بلون الأزرق الملكي الجريء، مع حزام فوشيا متوهج يضيف تباينًا أنيقًا وجذابًا. مصنوع من قماش ناعم ومتدفق، ويوفر راحة وأناقة متوازنة.\n\nيضم القفطان تفاصيل السِّفيفة الخفيفة على الأمام والأكمام، مع الحفاظ على تصميمه نظيفًا مع الاحتفاظ بتراثه المغربي الأصلي. يبرز الأسلوب البسيط جمال القماش ومزيج الألوان القوي.\n\nيحدد الحزام القابل للتعديل الخصر، ويخلق صورة أنثوية وجذابة مع لمسة عصرية.\n\nمثالي للأناقة الهادئة، الاجتماعات العائلية والملائمات الأنيقة، وهو مناسب للنساء اللاتي يقدّرن البساطة الحديثة بنفحة من التراث."
    },
    "7": {
      name: "قفطان سناء الاندلس",
      description:
        "قفطان مغربي أنيق بلون عاجي ناعم، يضفي أناقة هادئة ومشرقة. مصنوع من قماش خفيف ومتدفق، ويبرز بتفاصيل السِّفيفة الدقيقة وتشطيب أنيق يليق بمظهره الكلاسيكي.\n\nتخلق الخطوط البسيطة والقصة الفضفاضة صورة متوازنة، خاصة للنساء اللواتي يطلبن إطلالة أنيقة دون مبالغة. يخلق التوازن بين نعومة القماش وفخامة الزينة حضورًا راقيًا وحديثًا.\n\nمثالي للمناسبات الأنيقة، حفلات الزفاف والفعاليات النهارية، ويجسد الحرفية المغربية بلمسة عصرية.\n\nقطعة خالدة للنساء اللواتي يفضلن الجمال الناعم والهيبة المستمرة."
    },
    "8": {
      name: "قفطان أمينة الاندلس",
      description:
        "قفطان مغربي أنيق بتدرجات الطمي والبيج الفاتح، مستوحى من دفء ألوان البحر الأبيض المتوسط. مصنوع من قماش خفيف ومتدفق ويمنح إطلالة أنيقة ومريحة لمختلف المناسبات المهمة.\n\nيُزين التصميم بتفاصيل ذهبية وتطريزات رقيقة في السِّفيفة تضفي لمسة فنية على المقدمة والأكمام. يبرز الحزام القابل للتعديل الخصر في إطلالة خفيفة ورقيقة.\n\nمثالي للاحتفالات الكبرى، حفلات الزفاف والليالي الراقية، ويضفي حضورًا نبيلًا وأناقة متوازنة.\n\nقطعة تحتفي بالتراث المغربي مع مزيج رائع بين النعومة، الحداثة والفخامة الخفية."
    }
  }
};

function getLocalizedDescription(id: string, locale: Locale) {
  const localeText = additions[id]?.[locale] || localizedText[locale]?.[id];

  if (localeText) {
    return localeText;
  }

  return parseDescriptionFile(id);
}

function parseSizesFile(id: string): SizePrice[] {
  const filePath = path.join(/*turbopackIgnore: true*/ root, SIZE_DIR, `${id}.txt`);

  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) {
    return [
      { size: "S", price: 0 },
      { size: "L", price: 0 }
    ];
  }

  const raw = fs.readFileSync(/*turbopackIgnore: true*/ filePath, "utf8");

  return raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [sizePart, pricePart] = line.split(":");
      const normalizedSize = (sizePart || "").trim().toUpperCase();
      const parsedPrice = Number((pricePart || "").replace(/[^\d.]/g, ""));

      if (!["S", "L"].includes(normalizedSize)) {
        return null;
      }

      return {
        size: normalizedSize,
        price: Number.isFinite(parsedPrice) ? parsedPrice : 0
      };
    })
    .filter((item): item is SizePrice => item !== null);
}

function getCollection(id: number) {
  if (id % 3 === 1) {
    return "featured";
  }
  if (id % 3 === 2) {
    return "elegant";
  }
  return "special";
}

export function getProducts(locale: Locale = "en"): Product[] {
  const imageFiles = readDirectorySafe(IMAGE_DIR)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort((a, b) => Number(path.parse(a).name) - Number(path.parse(b).name));

  return imageFiles.map((imageFile) => {
    const id = path.parse(imageFile).name;
    const image = resolveImageFile(id) || imageFile;
    const { name, description } = getLocalizedDescription(id, locale);
    const sizes = parseSizesFile(id);
    const excerpt = description.split("\n")[0];

    return {
      id,
      name,
      description,
      excerpt,
      imageUrl: `/media/kaftans-pics/${image}`,
      images: [`/media/kaftans-pics/${image}`, ...(additions[id]?.en ? additions[id].images.slice(1) : additions[id]?.images || [])],
      sizes,
      defaultPrice: sizes[0]?.price ?? 0,
      collection: additions[id]?.collection || getCollection(Number(id))
    };
  });
}

export function getProductById(id: string, locale: Locale = "en") {
  return getProducts(locale).find((product) => product.id === id);
}

export function getRelatedProducts(id: string, locale: Locale = "en", limit = 3) {
  return getProducts(locale)
    .filter((product) => product.id !== id)
    .slice(0, limit);
}

export function getCollectionGroups(locale: Locale = "en") {
  const products = getProducts(locale);

  return {
    featured: products.filter((product) => product.collection === "featured"),
    elegant: products.filter((product) => product.collection === "elegant"),
    special: products.filter((product) => product.collection === "special")
  };
}

export function getFolderGuide() {
  return {
    imageDir: IMAGE_DIR,
    descriptionDir: DESCRIPTION_DIR,
    sizeDir: SIZE_DIR
  };
}
