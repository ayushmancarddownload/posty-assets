// posters/ aur backgrounds/ folder padh kar posters.json banata hai (GitHub Action ise khud chalata hai).
import fs from 'node:fs';
import path from 'node:path';

const IMG_RE = /\.(jpg|jpeg|png|webp|avif|gif)$/i;
const root = process.cwd();

const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/');
const toCategoryName = (folder) =>
  folder.replace(/[-_]+/g, ' ').trim().replace(/\b\w/g, (c) => c.toUpperCase());

function listImages(dir) {
  return fs.existsSync(dir)
    ? fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))
    : [];
}

const posters = [];
const postersDir = path.join(root, 'posters');
for (const entry of listImages(postersDir)) {
  if (entry.isFile() && IMG_RE.test(entry.name)) {
    // posters/ ke seedhe andar wali photo -> "Trending"
    posters.push({ url: encodePath(`posters/${entry.name}`), category: 'Trending' });
  } else if (entry.isDirectory()) {
    const cat = toCategoryName(entry.name);
    for (const f of listImages(path.join(postersDir, entry.name))) {
      if (f.isFile() && IMG_RE.test(f.name)) {
        posters.push({ url: encodePath(`posters/${entry.name}/${f.name}`), category: cat });
      }
    }
  }
}

const backgrounds = listImages(path.join(root, 'backgrounds'))
  .filter((f) => f.isFile() && IMG_RE.test(f.name))
  .map((f) => encodePath(`backgrounds/${f.name}`));

fs.writeFileSync(
  path.join(root, 'posters.json'),
  JSON.stringify({ updated: new Date().toISOString(), posters, backgrounds })
);
console.log(`posters.json ready: ${posters.length} posters, ${backgrounds.length} backgrounds`);
