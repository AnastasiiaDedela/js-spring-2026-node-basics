import path from "path";
import { fileURLToPath } from "url";
import { readFile, access } from "fs/promises";
import { constants } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "files", "fileToRead.txt");

const read = async () => {
  try{
    await access(filePath, constants.F_OK)
  }
  catch{
    throw new Error("FS operation failed");
  }

  const content = await readFile(filePath,  'utf-8')
  console.log(content)
};

await read();
