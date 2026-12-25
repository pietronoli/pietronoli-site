// Crea i due cataloghi PDF in public/ stampando con Microsoft Edge le pagine "catalogo-stampa".
// Si usa con: npm run catalogo (che prima ricostruisce il sito).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const edge = [
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
].find(existsSync);
if (!edge) throw new Error('Microsoft Edge non trovato.');

const profilo = mkdtempSync(join(tmpdir(), 'catalogo-'));
for (const [pagina, file] of [
  ['dist/catalogo-stampa/index.html', 'public/catalogo-corsi-pietro-noli.pdf'],
  ['dist/en/catalogo-stampa/index.html', 'public/course-catalogue-pietro-noli.pdf'],
]) {
  const inizio = Date.now();
  execFileSync(edge, [
    '--headless=new', '--disable-gpu', `--user-data-dir=${profilo}`, '--no-pdf-header-footer',
    '--virtual-time-budget=8000', `--print-to-pdf=${resolve(file)}`, pathToFileURL(resolve(pagina)).href,
  ], { stdio: 'ignore' });
  if (!existsSync(file) || statSync(file).mtimeMs < inizio - 2000) throw new Error(`PDF non creato: ${file}`);
  console.log(`Creato ${file}`);
}
