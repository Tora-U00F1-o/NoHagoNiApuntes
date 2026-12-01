import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { findEmbeddedCredentials, scanPublishedSources } from './check-public-secrets.mjs';

test('detecta claves de proveedores en HTML, objetos JS, PHP y URLs sin devolver sus valores', () => {
  const google = ['AIza', 'a'.repeat(35)].join('');
  const weather = 'c'.repeat(32);
  const source = [
    `<script src="https://maps.googleapis.com/maps/api/js?key=${google}"></script>`,
    `meteo.apikey = "${weather}";`,
    `$apikey = '${weather}';`,
    `url = 'https://api.openweathermap.org/data/2.5/weather?APPID=${weather}';`,
  ].join('\n');
  const findings = findEmbeddedCredentials(source);
  assert.deepEqual(findings, [
    { provider: 'Google API', line: 1 },
    { provider: 'OpenWeather', line: 2 },
    { provider: 'OpenWeather', line: 3 },
    { provider: 'OpenWeather', line: 4 },
  ]);
  assert.ok(!JSON.stringify(findings).includes(google));
  assert.ok(!JSON.stringify(findings).includes(weather));
});

test('admite marcadores y detecta ejemplos anidados sin confundir documentos binarios', async () => {
  assert.deepEqual(findEmbeddedCredentials([
    'var openWeatherMapKey = "TU_API_KEY_OPENWEATHER";',
    'const url = "https://maps.googleapis.com/maps/api/js?key=TU_API_KEY_GOOGLE_MAPS";',
    `const checksum = "${'d'.repeat(32)}";`,
  ].join('\n')), []);
  const directory = await mkdtemp(join(tmpdir(), 'apuntes-secret-check-'));
  try {
    await mkdir(join(directory, 'tema', 'ejemplos'), { recursive: true });
    await writeFile(join(directory, 'tema', 'ejemplos', 'meteo.js'), `api_key = '${'e'.repeat(32)}';`);
    await writeFile(join(directory, 'tema', 'binario.pdf'), Buffer.from([0, 1, 2]));
    assert.deepEqual(await scanPublishedSources(directory), [
      { path: 'tema/ejemplos/meteo.js', provider: 'OpenWeather', line: 1 },
    ]);
  } finally {
    assert.ok(resolve(directory).startsWith(resolve(tmpdir()) + sep));
    await rm(directory, { recursive: true, force: true });
  }
});
