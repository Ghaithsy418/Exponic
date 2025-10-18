import fs from 'fs/promises';
import path from 'path';

const isTypeScriptProject = async () => {
  const tsConfigPath = path.join(process.cwd(), 'tsconfig.json');
  try {
    await fs.access(tsConfigPath);

    return true;
  } catch {
    return false;
  }
};

const languageDetector = async () =>
  (await isTypeScriptProject()) ? 'ts' : 'js';

export const extension = await languageDetector();
