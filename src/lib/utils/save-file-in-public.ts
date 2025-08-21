import { mkdir, writeFile } from "fs/promises";
import path from "path";

export const saveFileInPublic = async (
  file: File,
  uploadDir: string = "uploads"
): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const publicDir = path.join(process.cwd(), "public", uploadDir);
    await mkdir(publicDir, { recursive: true });
    const fileName = `${Date.now()}-${file.name.replace(/\//g, "_")}`; // Avoid path traversal
    const filePath = path.join(publicDir, fileName);
    await writeFile(filePath, buffer);
    return `/${uploadDir}/${fileName}`;
  } catch (error) {
    return (
      "Error saving file: " +
      (error instanceof Error ? error.message : String(error))
    );
  }
};
