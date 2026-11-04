import fs from "fs";
import path from "path";

const folderMap: Record<string, string[]> = {
  design: ["design"],
  "kaftans-pics": ["kaftans-pics"],
  "kaftans-gallery": ["kaftans-gallery"],
  descriptions: ["descriptions", "description"],
  description: ["description", "descriptions"],
  "sizes-prices": ["sizes-prices"]
};

export async function GET(
  _request: Request,
  { params }: { params: { folder: string; file: string } }
) {
  const candidates = Object.prototype.hasOwnProperty.call(folderMap, params.folder)
    ? folderMap[params.folder]
    : undefined;
  if (!candidates || params.file === "." || params.file === ".." || /[\\/]/.test(params.file)) {
    return new Response("Not found", { status: 404 });
  }
  const resolvedFolder = candidates.find((candidate) =>
    fs.existsSync(path.join(process.cwd(), candidate, params.file))
  );

  if (!resolvedFolder) {
    return new Response("Not found", { status: 404 });
  }

  const fullPath = path.join(process.cwd(), resolvedFolder, params.file);
  const file = fs.readFileSync(fullPath);
  const extension = path.extname(params.file).toLowerCase();

  const contentType =
    extension === ".png"
      ? "image/png"
      : extension === ".webp"
        ? "image/webp"
        : extension === ".jpg" || extension === ".jpeg"
          ? "image/jpeg"
          : "text/plain; charset=utf-8";

  return new Response(file, {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=31536000, immutable"
    }
  });
}
