import { cache } from "react";
import additionsJson from "./catalog-additions.json";
import modelImagesJson from "./model-images.json";

const modelImages = modelImagesJson as Record<string, string[]>;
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
      description: "See the product photographs and contact Al Andalous to confirm the design details."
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

function getLocalizedDescription(id: string, locale: Locale) {
  const localeText = additions[id]?.[locale];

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

export const getProducts = cache(function getProducts(locale: Locale = "en"): Product[] {
  const imageFiles = readDirectorySafe(IMAGE_DIR)
    .filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file))
    .sort((a, b) => Number(path.parse(a).name) - Number(path.parse(b).name));

  return imageFiles.map((imageFile) => {
    const id = path.parse(imageFile).name;
    const image = resolveImageFile(id) || imageFile;
    const { name, description } = getLocalizedDescription(id, locale);
    const sizes = parseSizesFile(id);
    const excerpt = description.split("\n")[0];
    const originalImage = `/media/kaftans-pics/${image}`;
    const models = modelImages[id] || [];
    const originalGallery = Number(id) >= 9 ? additions[id]?.images.slice(1) || [] : additions[id]?.images || [];
    const images = [...new Set([...(models.length ? [models[0]] : []), originalImage, ...originalGallery, ...models.slice(1)])];

    return {
      id,
      name,
      description,
      excerpt,
      imageUrl: images[0],
      imageAlt: models.length ? name : Number(id) <= 8 ? description.split(".")[0] : name,
      images,
      sizes,
      defaultPrice: sizes[0]?.price ?? 0,
      collection: additions[id]?.collection || getCollection(Number(id))
    };
  });
});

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
