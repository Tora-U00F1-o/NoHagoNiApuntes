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

function createWakeLockButton(inDashboard = false) {
  const iconWrap = { innerHTML: '' };
  const label = { textContent: '' };
  return {
    title: '',
    attributes: {},
    classList: createClassList(['hidden', 'border']),
    setAttribute(name, value) { this.attributes[name] = value; },
    querySelector(selector) {
      if (selector === '[data-wake-lock-icon]') return iconWrap;
      if (selector === '[data-wake-lock-label]') return label;
      return null;
    },
    closest(selector) {
      return inDashboard && selector === '#viewSubjectsDashboard' ? {} : null;
    },
    iconWrap,
    label
  };
}

function createHarness({ supported = true, initialStorage = {}, rejectCount = 0 } = {}) {
  const docListeners = new Map();
  const winListeners = new Map();
  const storage = new Map(Object.entries(initialStorage));
  const buttons = [createWakeLockButton(true), createWakeLockButton(false)];
  const elements = new Map();
  const toasts = [];
  const sentinels = [];
  let requestCalls = 0;
  let remainingRejects = rejectCount;
  let visibilityState = 'visible';

  const getElement = id => {
    if (elements.has(id)) return elements.get(id);
    const el = {
      id,
      textContent: '',
      classList: createClassList(),
      addEventListener() {}
    };
    elements.set(id, el);
    return el;
  };

  const emitDoc = async type => {
    for (const fn of docListeners.get(type) || []) {
      await fn();
    }
  };

  const emitWin = async type => {
    for (const fn of winListeners.get(type) || []) {
      await fn();
    }
  };

  const navigatorObj = supported
    ? {
        wakeLock: {
          async request(type) {
            assert.equal(type, 'screen');
            requestCalls += 1;
            if (remainingRejects > 0) {
              remainingRejects -= 1;
              throw new Error('NotAllowedError');
            }
            const listeners = new Map();
            const sentinel = {
              released: false,
              addEventListener(event, fn) {
                listeners.set(event, [...(listeners.get(event) || []), fn]);
              },
              async release() {
                if (this.released) return;
                this.released = true;
                for (const fn of listeners.get('release') || []) {
                  fn();
                }
              },
              async simulateSystemRelease() {
                await this.release();
              }
            };
            sentinels.push(sentinel);
            return sentinel;
          }
        }
      }
    : {};

  const context = vm.createContext({
    URL,
    URLSearchParams,
    setTimeout: () => 1,
    navigator: navigatorObj,
    localStorage: {
      getItem: key => (storage.has(key) ? storage.get(key) : null),
      setItem: (key, value) => storage.set(key, String(value))
    },
    lucide: { createIcons() {} },
    window: {
      addEventListener: (type, fn) => winListeners.set(type, [...(winListeners.get(type) || []), fn])
    },
    document: {
      readyState: 'loading',
      get visibilityState() { return visibilityState; },
      addEventListener: (type, fn) => docListeners.set(type, [...(docListeners.get(type) || []), fn]),
      querySelector: selector => getElement(selector.replace(/^#/, '')),
      querySelectorAll: selector => (selector === '[data-wake-lock-btn]' ? buttons : [])
    }
  });

  vm.runInContext(
    `${appSource}
     const _origShowToast = showToast;
     globalThis._toasts = [];
     showToast = msg => { globalThis._toasts.push(msg); };
     globalThis.api = { state, initWakeLock, toggleWakeLock, requestWakeLock, releaseWakeLock };`,
    context
  );
  toasts.push = (...args) => context._toasts.push(...args);

  return {
    api: context.api,
    buttons,
    storage,
    sentinels,
    getToasts: () => context._toasts,
    getRequestCalls: () => requestCalls,
    setVisibility(value) { visibilityState = value; },
    emitDoc,
    emitWin
  };
}

test('adquiere el wake lock automáticamente al iniciar cuando la página es visible', async () => {
  const h = createHarness();
  h.api.initWakeLock();
  await new Promise(r => setImmediate(r));

  assert.equal(h.api.state.keepAwake, true);
  assert.equal(h.getRequestCalls(), 1);
  assert.equal(h.sentinels.length, 1);
  assert.equal(h.sentinels[0].released, false);
  assert.equal(h.buttons[0].classList.contains('hidden'), false);
  assert.equal(h.buttons[0].classList.contains('flex'), true);
  assert.equal(h.buttons[0].attributes['aria-pressed'], 'true');
  assert.equal(h.buttons[0].label.textContent, 'Pantalla activa');
  assert.equal(h.buttons[1].label.textContent, 'Activa');
});

test('readquiere el wake lock automáticamente al volver a la pestaña tras liberarse', async () => {
  const h = createHarness();
  h.api.initWakeLock();
  await new Promise(r => setImmediate(r));

  const first = h.sentinels[0];
  h.setVisibility('hidden');
  await first.simulateSystemRelease();
  assert.equal(h.api.state.wakeLock, null);

  h.setVisibility('visible');
  await h.emitDoc('visibilitychange');
  await new Promise(r => setImmediate(r));

  assert.equal(h.getRequestCalls(), 2);
  assert.equal(h.sentinels.length, 2);
  assert.equal(h.sentinels[1].released, false);
  assert.equal(h.api.state.wakeLock, h.sentinels[1]);
});

test('reintenta adquirir el wake lock con interacción si la solicitud inicial es rechazada', async () => {
  const h = createHarness({ rejectCount: 1 });
  h.api.initWakeLock();
  await new Promise(r => setImmediate(r));

  assert.equal(h.getRequestCalls(), 1);
  assert.equal(h.sentinels.length, 0);
  assert.equal(h.api.state.wakeLock, null);

  await h.emitDoc('pointerdown');
  await new Promise(r => setImmediate(r));

  assert.equal(h.getRequestCalls(), 2);
  assert.equal(h.sentinels.length, 1);
  assert.equal(h.sentinels[0].released, false);
});

test('toggleWakeLock libera el bloqueo, guarda la preferencia y evita readquirir hasta reactivarlo', async () => {
  const h = createHarness();
  h.api.initWakeLock();
  await new Promise(r => setImmediate(r));

  await h.api.toggleWakeLock();
  assert.equal(h.api.state.keepAwake, false);
  assert.equal(h.storage.get('study_keep_awake'), 'false');
  assert.equal(h.sentinels[0].released, true);
  assert.equal(h.buttons[0].attributes['aria-pressed'], 'false');
  assert.equal(h.buttons[0].label.textContent, 'Bloqueo normal');

  await h.emitDoc('visibilitychange');
  await h.emitDoc('pointerdown');
  await h.emitDoc('keydown');
  await new Promise(r => setImmediate(r));
  assert.equal(h.getRequestCalls(), 1);

  await h.api.toggleWakeLock();
  await new Promise(r => setImmediate(r));
  assert.equal(h.api.state.keepAwake, true);
  assert.equal(h.storage.get('study_keep_awake'), 'true');
  assert.equal(h.getRequestCalls(), 2);
  assert.equal(h.sentinels[1].released, false);
});

test('no falla y oculta los botones cuando navigator.wakeLock no está disponible', async () => {
  const h = createHarness({ supported: false });
  h.api.initWakeLock();
  await new Promise(r => setImmediate(r));

  assert.equal(h.buttons[0].classList.contains('hidden'), true);
  assert.equal(h.buttons[0].classList.contains('flex'), false);
  assert.equal(h.api.state.wakeLock, null);

  await h.api.toggleWakeLock();
  assert.equal(h.getToasts().length, 1);
});
