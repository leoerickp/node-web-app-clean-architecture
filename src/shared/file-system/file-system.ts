import fs from 'fs/promises';
import path from 'path';

export class FileSystem {
  static async writeJSON(path: string, data: unknown) {
    await fs.writeFile(path, JSON.stringify(data, null, 2));
  }

  static async readJSON<T>(path: string): Promise<T> {
    const data = await fs.readFile(path, 'utf-8');
    return JSON.parse(data);
  }

  static async createFolder(filePath: string) {
    const dirPath = path.dirname(filePath);
    await fs.mkdir(dirPath,{recursive: true});    
  }
}