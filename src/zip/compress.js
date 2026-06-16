import { createWriteStream, createReadStream } from "fs";
import { createGzip, createGunzip } from "zlib";
import path from "path";
import { fileURLToPath } from "url";
import { pipeline } from "stream/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filePath = path.join(__dirname, "files", "fileToCompress.txt");
const destPath = path.join(__dirname, "files", "archive.gz");

const compress = async () => {
  try {
    await pipeline(
      createReadStream(filePath),
      createGzip(),
      createWriteStream(destPath),
    );
  } catch {
    throw new Error("FS operation failed");
  }
};

await compress();
