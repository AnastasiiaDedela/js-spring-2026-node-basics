import path from "path";
import { fileURLToPath } from "url";
import { readdir, access } from "fs/promises";
import { constants } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dirPath = path.join(__dirname, "files");

const list = async () => {
  try {
    await access(dirPath, constants.F_OK);
  } catch {
    throw new Error("FS operation failed");
  }

  const entries = await readdir(dirPath);
  console.log(entries);
};

await list();
