import path from "path";
import { fileURLToPath } from "url";
import { writeFile, access } from "fs/promises";
import { constants } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const create = async () => {
  const filePath = path.join(__dirname, "files", "fresh.txt");

  try {
    await access(filePath, constants.F_OK);
    throw new Error("FS operation failed");
  } catch (err) {
    if (err.message === "FS operation failed") throw err;
    await writeFile(filePath, "I am fresh and young");
  }
};

await create();