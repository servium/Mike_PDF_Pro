import fs from 'node:fs/promises';
import path from 'node:path';

const libsDir = path.join('www', 'libs');
await fs.mkdir(libsDir, { recursive: true });

const files = [
  { url: 'https://cdn.tailwindcss.com', file: 'tailwind.js' },
  { url: 'https://cdn.jsdelivr.net/npm/pdf-lib@1.17.1/dist/pdf-lib.min.js', file: 'pdf-lib.min.js' },
  { url: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', file: 'pdf.min.js' },
  { url: 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js', file: 'pdf.worker.min.js' },
  { url: 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js', file: 'jszip.min.js' }
];

let html = await fs.readFile(path.join('www', 'index.html'), 'utf8');

for (const item of files) {
  try {
    const res = await fetch(item.url);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = Buffer.from(await res.arrayBuffer());
    await fs.writeFile(path.join(libsDir, item.file), buf);
    html = html.split(item.url).join('./libs/' + item.file);
    console.log('Empaquetado offline:', item.file);
  } catch (err) {
    console.warn('Aviso: no se pudo descargar', item.file, err.message);
  }
}

await fs.writeFile(path.join('www', 'index.html'), html, 'utf8');
console.log('www/index.html listo para modo offline.');
