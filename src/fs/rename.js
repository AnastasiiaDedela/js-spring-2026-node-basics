import path from 'path';
import { fileURLToPath } from 'url';
import { rename, access } from 'fs/promises';
import { constants } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const oldPath = path.join(__dirname, 'files','wrongFilename.txt');
const newPath = path.join(__dirname, 'files','properFilename.md');

const renameFile = async () => {
  try {
    await access(oldPath, constants.F_OK);
  } catch {
    throw new Error('FS operation failed');
  }

  try {
    await access(newPath, constants.F_OK);
    throw new Error('FS operation failed');
  } catch (err) {
    if (err.message === 'FS operation failed') throw err;
  }

  await rename(oldPath, newPath);
};

await renameFile();