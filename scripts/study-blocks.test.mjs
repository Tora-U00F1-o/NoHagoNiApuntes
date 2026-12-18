import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const markedSource = await readFile(new URL('../src/vendor/marked.umd.js', import.meta.url), 'utf8');
const appSource = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');

function createHarness() {
  const detailsList = [];
  const insertedNodes = [];
  let createdToolbar = null;

  const firstCard = {
    parentNode: {
      insertBefore(node, ref) {
        insertedNodes.push({ node, ref });
      }
    }
  };

  const article = {
    id: 'articleContent',
    innerHTML: '',
    querySelector(selector) {
      if (selector === '.study-test-toolbar') return createdToolbar;
      return null;
    },
    querySelectorAll(selector) {
      if (selector === '.study-test-card') return detailsList.map((_, i) => (i === 0 ? firstCard : {}));
      if (selector === 'details.study-test-answer') return detailsList;
      return [];
    }
  };

  const context = vm.createContext({
    URL,
    URLSearchParams,
    localStorage: { getItem: () => null, setItem() {} },
    navigator: {},
    lucide: { createIcons() {} },
    addEventListener() {},
    window: { addEventListener() {} },
    document: {
      readyState: 'loading',
      baseURI: 'https://example.test/apuntes/',
      addEventListener() {},
      querySelector: selector => (selector === '#articleContent' ? article : { addEventListener() {}, classList: { add() {}, remove() {}, contains: () => false, toggle() {} } }),
      querySelectorAll: () => [],
      createElement(tag) {
        createdToolbar = { tag, className: '', innerHTML: '' };
        return createdToolbar;
      }
    }
  });
  context.window = context;

  vm.runInContext(markedSource, context);
  vm.runInContext(`${appSource}
    configureMarkdownParser();
    globalThis.api = {
      parse: md => (window.marked.marked || window.marked).parse(md),
      enhanceStudyTestCards,
      toggleAllTestAnswers
    };`, context);

  return {
    api: context.api,
    article,
    detailsList,
    insertedNodes,
    getToolbar: () => createdToolbar
  };
}

test('::: ficha renderiza tarjeta de claves rápidas con título y lista', () => {
  const h = createHarness();
  const html = h.api.parse('::: ficha 1. Reglas clave\n- Punto **uno**\n- Punto `dos`\n:::\n');
  assert.match(html, /class="study-ficha"/);
  assert.match(html, /class="study-ficha-title"/);
  assert.match(html, /1\. Reglas clave/);
  assert.match(html, /<strong>uno<\/strong>/);
  assert.match(html, /<code>dos<\/code>/);
});

test('::: test renderiza tarjeta numerada, opciones con la correcta marcada y explicación desplegable', () => {
  const h = createHarness();
  const md = [
    '::: test 07 · Sobre `let` en JavaScript:',
    'a) Ámbito global',
    'b) Ámbito local a un bloque',
    'c) Solo para constantes',
    'd) Todas son correctas',
    'e) Todas son incorrectas',
    '---',
    '**Correcta: b) Ámbito local a un bloque.**',
    'Explicación breve de por qué `let` limita su visibilidad al bloque.',
    ':::'
  ].join('\n');

  const html = h.api.parse(md);
  assert.match(html, /class="study-test-card"/);
  assert.match(html, /class="study-test-badge">P07<\/span>/);
  assert.match(html, /Sobre <code>let<\/code> en JavaScript:/);
  assert.match(html, /<li class="study-test-option is-correct" data-letter="b">/);
  assert.match(html, /<li class="study-test-option" data-letter="a">/);
  assert.match(html, /<details class="study-test-answer" open>/);
  assert.match(html, /Explicación breve/);
});

test('enhanceStudyTestCards inserta barra y toggleAllTestAnswers alterna todas las respuestas', () => {
  const h = createHarness();
  h.detailsList.push({ open: true }, { open: true });

  h.api.enhanceStudyTestCards(h.article);
  assert.equal(h.insertedNodes.length, 1);
  assert.equal(h.getToolbar().className, 'study-test-toolbar');
  assert.match(h.getToolbar().innerHTML, /2 preguntas de práctica/);

  const button = { textContent: '' };
  h.api.toggleAllTestAnswers(button);
  assert.deepEqual(h.detailsList.map(d => d.open), [false, false]);
  assert.equal(button.textContent, 'Mostrar todas las respuestas');

  h.api.toggleAllTestAnswers(button);
  assert.deepEqual(h.detailsList.map(d => d.open), [true, true]);
  assert.equal(button.textContent, 'Ocultar respuestas (modo autoevaluación)');
});
