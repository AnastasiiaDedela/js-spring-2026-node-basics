
import path from 'path';
import { fileURLToPath } from 'url';
import { cp, access } from 'fs/promises';
import { constants } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, 'files');
const destDir = path.join(__dirname, 'files_copy');

const copy = async () => {
  try {
    await access(sourceDir, constants.F_OK);
  } catch {
    throw new Error('FS operation failed');
  }

  try {
    await access(destDir, constants.F_OK);
    throw new Error('FS operation failed');
  } catch (err) {
    if (err.message === 'FS operation failed') throw err;
  }

  await cp(sourceDir, destDir, { recursive: true });
};

await copy();
