import fs from 'fs/promises';
import path from 'path';
import { extension } from './languageDetector.js';

export const capitalize = (str) =>
  str.slice(0, 1).toUpperCase() + str.slice(1).toLowerCase();

export const pathJoiner = (neededPath) => path.join(process.cwd(), neededPath);

export const extensionToName = (name, ext) =>
  `${name.replace(`${capitalize(ext)}`, '')}${capitalize(ext)}.${extension}`;

export const fullName = (name, ext) =>
  `${name.replace(`${capitalize(ext)}`, '')}${capitalize(ext)}`;

export const checkFileExisting = async (fileName, fileType) => {
  const filePath = `${fileType}s/${extensionToName(fileName, `${fileType}`)}`;
  const fileDir = pathJoiner(filePath);

  try {
    await fs.access(fileDir);
    return true;
  } catch {
    return false;
  }
};
