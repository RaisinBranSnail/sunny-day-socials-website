import { readdirSync } from "fs";
import path from "path";

const IMAGE_EXT = [".jpg", ".jpeg", ".png", ".gif", ".webp"];

/** Map public folder names to portfolio category labels */
const FOLDER_TO_CATEGORY: Record<string, string> = {
  "food photos": "Food",
  "Retail photos": "Retail",
};

export type PortfolioItem = {
  category: string;
  title: string;
  img: string;
};

export function getPortfolioImages(): PortfolioItem[] {
  const publicDir = path.join(process.cwd(), "public");
  const items: PortfolioItem[] = [];

  for (const [folderName, category] of Object.entries(FOLDER_TO_CATEGORY)) {
    const folderPath = path.join(publicDir, folderName);
    let files: string[] = [];
    try {
      files = readdirSync(folderPath);
    } catch {
      continue;
    }

    const imageFiles = files.filter((f) => {
      const ext = path.extname(f).toLowerCase();
      return IMAGE_EXT.includes(ext);
    });

    const baseUrl = `/${encodeURIComponent(folderName)}`;
    for (const file of imageFiles) {
      const title = path.basename(file, path.extname(file));
      items.push({
        category,
        title: title.replace(/[-_]/g, " "),
        img: `${baseUrl}/${encodeURIComponent(file)}`,
      });
    }
  }

  return items;
}
