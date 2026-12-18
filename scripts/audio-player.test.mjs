import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const appSource = await readFile(new URL('../src/app.js', import.meta.url), 'utf8');

function createClassList(initial = []) {
  const classes = new Set(initial);
  return {
    add: (...names) => names.forEach(name => classes.add(name)),
    remove: (...names) => names.forEach(name => classes.delete(name)),
    contains: name => classes.has(name),
    toggle(name, force = !classes.has(name)) {
      if (force) classes.add(name);
      else classes.delete(name);
    }
  };
}

function createHarness() {
  const elements = new Map();
  let scrollListeners = [];

  function element(id, initialClasses = []) {
    if (elements.has(id)) return elements.get(id);
    const listeners = new Map();
    const el = {
      id,
      value: '0',
      textContent: '',
      innerHTML: '',
      style: {},
      href: '',
      download: '',
      src: '',
      paused: true,
      currentTime: 0,
      duration: 300,
      playbackRate: 1,
      scrollTop: 0,
      scrollHeight: 1000,
      clientHeight: 500,
      loadCalls: 0,
      pauseCalls: 0,
      playCalls: 0,
      classList: createClassList(initialClasses),
      setAttribute() {},
      removeAttribute(name) {
        if (name === 'src') this.src = '';
      },
      querySelectorAll: () => [],
      addEventListener(type, fn) {
        listeners.set(type, [...(listeners.get(type) || []), fn]);
        if (id === 'mainScrollArea' && type === 'scroll') scrollListeners.push(fn);
      },
      async emit(type) {
        for (const fn of listeners.get(type) || []) await fn();
      },
      load() {
        this.loadCalls += 1;
      },
      pause() {
        this.paused = true;
        this.pauseCalls += 1;
      },
      play() {
        this.paused = false;
        this.playCalls += 1;
        return Promise.resolve();
      }
    };
    elements.set(id, el);
    return el;
  }

  element('viewStudyViewer', []);
  element('floatingAudioBar', ['hidden']);
  element('audioOverviewBox', ['hidden']);
  element('unitAudioPlayer', []);
  element('mainScrollArea', []);

  const body = { classList: createClassList() };

  const context = vm.createContext({
    URL,
    URLSearchParams,
    localStorage: { getItem: () => null, setItem() {} },
    navigator: {},
    lucide: { createIcons() {} },
    window: { addEventListener() {}, innerWidth: 1200, marked: { parse: text => text } },
    document: {
      readyState: 'loading',
      baseURI: 'https://example.test/apuntes/',
      body,
      addEventListener() {},
      getElementById: id => element(id),
      querySelector: selector => element(selector.replace(/^#/, '')),
      querySelectorAll: () => []
    },
    async fetch(input) {
      const path = new URL(input, 'https://example.test/apuntes/').pathname;
      return { ok: true, text: async () => `## ${path}\n\nContenido.` };
    }
  });

  vm.runInContext(
    `${appSource}
     globalThis.api = {
       state, loadUnit, initAudioPlayer, renderSidebarTree,
       skipAudio, cycleAudioPlaybackRate, closeFloatingAudio,
       formatAudioTime, seekAudioFromBar, updateFloatingAudioVisibility
     };`,
    context
  );
  context.api.state.currentSubject = { id: 'sew', title: 'SEW' };
  context.api.state.allUnitsInSubject = [];

  return {
    api: context.api,
    element,
    body,
    emitScroll() {
      for (const fn of scrollListeners) fn();
    }
  };
}

test('alternar entre apuntes, resumen y examen de la misma unidad no reinicia ni pausa el audio', async () => {
  const h = createHarness();
  h.api.initAudioPlayer();

  const unit = {
    id: 'seminarios-computacion-nube',
    title: 'Computación en la nube',
    number: 6,
    path: 'contenido/sew/06/unidad.md',
    summaryPath: 'contenido/sew/06/resumen.md',
    examPath: 'contenido/sew/06/examen.md',
    audioPath: 'contenido/sew/06/audio.mp3'
  };

  await h.api.loadUnit(unit);
  const player = h.element('unitAudioPlayer');
  assert.equal(player.loadCalls, 1);
  assert.equal(player.src, 'https://example.test/apuntes/contenido/sew/06/audio.mp3');

  await player.play();
  player.currentTime = 75;

  await h.api.loadUnit(unit, { summary: true });
  await h.api.loadUnit(unit, { exam: true });

  assert.equal(player.loadCalls, 1);
  assert.equal(player.paused, false);
  assert.equal(player.currentTime, 75);
});

test('cambiar a otra unidad con distinto audio recarga la fuente y una sin audio oculta el reproductor', async () => {
  const h = createHarness();
  const unitA = {
    id: 'u1', title: 'U1', number: 1,
    path: 'contenido/u1/unidad.md',
    audioPath: 'contenido/u1/audio.mp3'
  };
  const unitB = {
    id: 'u2', title: 'U2', number: 2,
    path: 'contenido/u2/unidad.md',
    audioPath: 'contenido/u2/audio.mp3'
  };
  const unitC = {
    id: 'u3', title: 'U3', number: 3,
    path: 'contenido/u3/unidad.md',
    audioPath: null
  };

  await h.api.loadUnit(unitA);
  const player = h.element('unitAudioPlayer');
  await player.play();

  await h.api.loadUnit(unitB);
  assert.equal(player.loadCalls, 2);
  assert.equal(player.src, 'https://example.test/apuntes/contenido/u2/audio.mp3');

  await h.api.loadUnit(unitC);
  assert.equal(h.element('audioOverviewBox').classList.contains('hidden'), true);
  assert.equal(player.src, '');
  assert.equal(h.api.state.currentAudioPath, null);
});

test('barra flotante aparece al hacer scroll mientras suena, permite saltar/velocidad/seek y cerrar pausa', async () => {
  const h = createHarness();
  h.api.initAudioPlayer();

  await h.api.loadUnit({
    id: 's7', title: 'Azure – Servidor Web', number: 7,
    path: 'contenido/s7/unidad.md',
    audioPath: 'contenido/s7/audio.mp3'
  });

  const player = h.element('unitAudioPlayer');
  await player.play();
  await player.emit('play');

  assert.equal(h.element('floatingAudioBar').classList.contains('hidden'), true);

  h.element('mainScrollArea').scrollTop = 320;
  h.emitScroll();

  assert.equal(h.element('floatingAudioBar').classList.contains('hidden'), false);
  assert.equal(h.body.classList.contains('has-floating-audio'), true);
  assert.equal(h.element('floatingAudioTitle').textContent, 'Azure – Servidor Web');

  h.api.skipAudio(15);
  assert.equal(player.currentTime, 15);
  assert.equal(h.element('floatingAudioTime').textContent, '00:15 / 05:00');

  h.api.cycleAudioPlaybackRate();
  assert.equal(player.playbackRate, 1.25);
  assert.equal(h.element('floatingAudioRateBtn').textContent, '1.25x');

  h.api.seekAudioFromBar('50');
  assert.equal(player.currentTime, 150);
  assert.equal(h.api.formatAudioTime(3665), '1:01:05');

  h.api.closeFloatingAudio();
  assert.equal(player.paused, true);
  assert.equal(h.element('floatingAudioBar').classList.contains('hidden'), true);
  assert.equal(h.body.classList.contains('has-floating-audio'), false);
});

test('renderSidebarTree muestra icono de auriculares solo en unidades con audioPath', () => {
  const h = createHarness();
  const subject = {
    id: 'sew',
    title: 'SEW',
    units: [
      { id: 'con-audio', title: 'Con Audio', number: 6, audioPath: 'contenido/a/audio.mp3' },
      { id: 'sin-audio', title: 'Sin Audio', number: 5, audioPath: null }
    ],
    tree: [
      {
        type: 'group',
        id: 'seminarios',
        title: 'Seminarios',
        children: [
          { type: 'unit', id: 'sin-audio' },
          { type: 'unit', id: 'con-audio' }
        ]
      }
    ]
  };

  h.api.renderSidebarTree(subject, subject.units[0]);
  const html = h.element('tabNavContent').innerHTML;
  const matches = html.match(/sidebar-audio-badge/g) || [];
  assert.equal(matches.length, 1);
});
