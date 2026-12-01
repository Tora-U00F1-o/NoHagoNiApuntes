import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const textExtensions = new Set(['.md', '.html', '.js', '.json', '.txt', '.csv', '.php', '.xml', '.css', '.py', '.sql']);

// Match provider credentials from the imported examples; never print their values.
export function findEmbeddedCredentials(source) {
  const patterns = [
    ['Google API', /AIza[0-9A-Za-z_-]{35}/g],
    ['OpenWeather', /\b(?:openWeatherMapKey|apiKey|api_key|appid)\s*[=:]\s*["']([a-f0-9]{32})["']/gi],
    ['OpenWeather', /\bappid=([a-f0-9]{32})\b/gi],
  ];
  const findings = new Map();
  for (const [provider, pattern] of patterns) {
    for (const match of source.matchAll(pattern)) {
      const line = source.slice(0, match.index).split('\n').length;
      findings.set(`${provider}:${line}`, { provider, line });
    }
  }
  return [...findings.values()].sort((a, b) => a.line - b.line || a.provider.localeCompare(b.provider));
}

export async function scanPublishedSources(directory) {
  const findings = [];
  async function visit(current) {
    for (const entry of await readdir(current, { withFileTypes: true })) {
      const path = join(current, entry.name);
      if (entry.isDirectory()) await visit(path);
      else if (entry.isFile() && textExtensions.has(extname(path).toLowerCase())) {
        const bytes = await readFile(path);
        if (bytes.includes(0)) continue;
        for (const finding of findEmbeddedCredentials(bytes.toString('utf8'))) {
          findings.push({ path: relative(directory, path).replace(/\\/g, '/'), ...finding });
        }
      }
    }
  }
  await visit(directory);
  return findings;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL('../contenido/', import.meta.url));
  const findings = await scanPublishedSources(root);
  if (findings.length) {
    for (const { path, line, provider } of findings) console.error(`${path}:${line}: credencial ${provider} incrustada`);
    console.error('Sustituye las credenciales por marcadores antes de publicar los ejemplos.');
    process.exitCode = 1;
  } else console.log('Credenciales de ejemplos: no se detectan claves Google/OpenWeather incrustadas en las fuentes de texto publicables.');
}
