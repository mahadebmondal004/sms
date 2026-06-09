import fs from 'fs';
import path from 'path';

export const loadAllModels = async () => {
  const modelsDir = path.resolve(__dirname, '../models');
  
  const scanDir = async (dir: string) => {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      if (fs.statSync(fullPath).isDirectory()) {
        await scanDir(fullPath);
      } else if (file.endsWith('.ts') && !file.includes('.d.ts')) {
        try {
          await import(fullPath);
        } catch (error) {
          console.error(`Failed to preload model: ${file}`, error);
        }
      }
    }
  };
  
  await scanDir(modelsDir);
  console.log('All Mongoose models preloaded successfully.');
};
