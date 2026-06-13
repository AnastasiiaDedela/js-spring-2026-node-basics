import path from "path";
import { fileURLToPath } from "url";
import { unlink, access } from "fs/promises";
import { constants } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "files", "fileToRemove.txt");

const remove = async () => {
  try {
    await access(filePath, constants.F_OK);
  } catch {
    throw new Error("FS operation failed");
  }

  await unlink(filePath);
};

await remove();
