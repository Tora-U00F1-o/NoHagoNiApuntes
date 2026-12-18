/**
 * ============================================================================
 * MOTOR DE CUESTIONARIOS INTERACTIVOS Y PARSER CSV DINÁMICO
 * Soporta número variable de opciones por pregunta (2 a N opciones)
 * Soporta referencias opcionales a apuntes con popup de lectura in situ
 * Modos: Estudio (retroalimentación inmediata) y Examen (calificación final)
 * ============================================================================
 */

// Estado global de cuestionarios
const quizState = {
  catalog: [],
  activeQuiz: null,
  activeQuestions: [], // Lista activa (puede ser filtrada para repaso de falladas)
  currentIndex: 0,
  userAnswers: {}, // { [questionId]: [selectedIndex1, ...] }
  checkedQuestions: {}, // { [questionId]: boolean } en modo estudio
  mode: 'study', // 'study' | 'exam'
  timerSeconds: 0,
  timerInterval: null,
  isFinished: false,
  isReviewOnlyFailed: false,
  subjectsCache: {} // Cache de catálogos de asignaturas para resolución rápida de apuntes
};

// Cuestionarios por defecto en caso de fallback si fetch() no estuviera disponible (ej. file://)
const FALLBACK_QUIZ_CATALOG = [
  {
    id: 'sew-tecnologias-xml',
    filename: 'sew-tecnologias-xml.csv',
    path: 'contenido/cuestionarios/sew-tecnologias-xml.csv',
    title: 'Software y Estándares Web - XML y Tecnologías Web',
    subject: 'software-y-estándares-para-la-web',
    subjectTitle: 'Software y Estándares para la Web',
    description: 'Cuestionario de autoevaluación con número dinámico de opciones sobre XML, DTD, XPath y CSS.',
    questionsCount: 8,
    timeMinutes: 15,
    optionsRange: '2-5'
  },
  {
    id: 'ri-jdbc-transacciones',
    filename: 'ri-jdbc-transacciones.csv',
    path: 'contenido/cuestionarios/ri-jdbc-transacciones.csv',
    title: 'Repositorios de Información - JDBC y Transacciones',
    subject: 'repositorios-de-información',
    subjectTitle: 'Repositorios de Información',
    description: 'Cuestionario sobre acceso a datos mediante JDBC, propiedades ACID y control de concurrencia.',
    questionsCount: 7,
    timeMinutes: 20,
    optionsRange: '2-5'
  },
  {
    id: 'ejemplo-variable-respuestas',
    filename: 'ejemplo-variable-respuestas.csv',
    path: 'contenido/cuestionarios/ejemplo-variable-respuestas.csv',
    title: 'Demo - Cuestionario con Opciones Variables (2 a 6 respuestas)',
    subject: 'demostración-del-sistema',
    subjectTitle: 'Demostración del Sistema',
    description: 'Cuestionario de prueba que demuestra preguntas con 2, 3, 4, 5 y 6 respuestas posibles parseadas dinámicamente.',
    questionsCount: 5,
    timeMinutes: 10,
    optionsRange: '2-6'
  }
];

/* ==========================================================================
   PARSER CSV DINÁMICO (RFC 4180 COMPATIBLE)
   ========================================================================== */

/**
 * Parsea un contenido CSV delimitado por coma (,) o punto y coma (;).
 * Extrae metadatos con '#', analiza cabeceras y lee dinámicamente:
 * - Tantas opciones como tenga cada pregunta específica.
 * - Referencia opcional a unidades de los apuntes.
 */
function parseQuizCSV(text, filename = 'cuestionario.csv') {
  if (!text || typeof text !== 'string') {
    throw new Error('El archivo CSV está vacío o no es un texto válido.');
  }

  // Quitar BOM UTF-8 si existe
  if (text.charCodeAt(0) === 0xFEFF) {
    text = text.slice(1);
  }

  // Tokenización completa con soporte de comillas dobles y saltos de línea internos
  const rows = [];
  let currentRow = [];
  let currentField = '';
  let inQuotes = false;

  // Detección automática del delimitador analizando la primera línea no de comentario
  let delimiter = ',';
  const sampleLine = text.split(/\r?\n/).find(l => l.trim() && !l.trim().startsWith('#')) || '';
  if (sampleLine.includes(';') && (sampleLine.split(';').length > sampleLine.split(',').length)) {
    delimiter = ';';
  }

  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (inQuotes && text[i + 1] === '"') {
        currentField += '"';
        i++; // Saltar comilla escapada
      } else {
        inQuotes = !inQuotes;
      }
    } else if (c === delimiter && !inQuotes) {
      currentRow.push(currentField.trim());
      currentField = '';
    } else if ((c === '\r' || c === '\n') && !inQuotes) {
      if (c === '\r' && text[i + 1] === '\n') {
        i++; // Manejar CRLF
      }
      currentRow.push(currentField.trim());
      if (currentRow.some(f => f.length > 0)) {
        rows.push(currentRow);
      }
      currentRow = [];
      currentField = '';
    } else {
      currentField += c;
    }
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField.trim());
    if (currentRow.some(f => f.length > 0)) {
      rows.push(currentRow);
    }
  }

  // Extraer metadatos de comentarios (# titulo: ..., # tiempo: ...)
  const metadata = {
    titulo: filename.replace(/\.csv$/i, '').replace(/[-_]/g, ' '),
    asignatura: 'General',
    descripcion: 'Cuestionario de autoevaluación',
    tiempo: 15
  };
  metadata.titulo = metadata.titulo.charAt(0).toUpperCase() + metadata.titulo.slice(1);

  const dataRows = [];
  for (const row of rows) {
    const firstCell = row[0] || '';
    if (firstCell.startsWith('#')) {
      const line = row.join(delimiter);
      const m = /^#\s*([a-zA-Z_]+)\s*:\s*(.+)$/.exec(line);
      if (m) {
        const key = m[1].toLowerCase();
        const val = m[2].trim();
        if (key === 'titulo' || key === 'title') metadata.titulo = val;
        if (key === 'asignatura' || key === 'subject') metadata.asignatura = val;
        if (key === 'descripcion' || key === 'description') metadata.descripcion = val;
        if (key === 'tiempo' || key === 'time') metadata.tiempo = parseInt(val, 10) || 15;
      }
      continue;
    }
    dataRows.push(row);
  }

  if (dataRows.length === 0) {
    throw new Error('El archivo CSV no contiene preguntas evaluables.');
  }

  // Detectar cabecera
  const first = dataRows[0];
  const isHeader = /^(pregunta|question)$/i.test(first[0]) && /^(correcta|correct|respuesta)$/i.test(first[1]);
  const contentRows = isHeader ? dataRows.slice(1) : dataRows;

  // Analizar columnas especiales: explicacion y referencia
  let explIndex = -1;
  let refIndex = -1;

  if (isHeader) {
    first.forEach((col, idx) => {
      const clean = col.toLowerCase().trim();
      if (/^(explicacion|feedback|retroalimentacion|justificacion|ayuda)$/i.test(clean)) {
        explIndex = idx;
      } else if (/^(referencia|apuntes|unidad|ref|referencia_apuntes)$/i.test(clean)) {
        refIndex = idx;
      }
    });
  } else {
    // Sin cabecera: por defecto col 2 es explicacion
    explIndex = 2;
  }

  // Calcular índice donde comienzan las opciones de respuesta
  let optStartIndex = 2;
  if (explIndex !== -1) optStartIndex = Math.max(optStartIndex, explIndex + 1);
  if (refIndex !== -1) optStartIndex = Math.max(optStartIndex, refIndex + 1);

  // Construir las preguntas de forma dinámica
  const questions = [];
  contentRows.forEach((row, idx) => {
    const questionText = row[0] || '';
    if (!questionText.trim()) return;

    const correctRaw = row[1] || '1';
    let explanation = explIndex !== -1 ? (row[explIndex] || '') : '';
    let reference = refIndex !== -1 ? (row[refIndex] || '') : '';

    // Si no hay columna de referencia dedicada, comprobar si viene indicada en la explicación: [ref: ...] o [apuntes: ...]
    if (!reference && explanation) {
      const refMatch = /\[(?:ref|apuntes|referencia):\s*([^\]]+)\]/i.exec(explanation);
      if (refMatch) {
        reference = refMatch[1].trim();
        explanation = explanation.replace(refMatch[0], '').trim();
      }
    }

    // FILTRADO DINÁMICO DE OPCIONES:
    // Toma todas las columnas posteriores y filtra las que estén vacías
    const rawOptions = row.slice(optStartIndex).filter(opt => opt !== '' && opt !== undefined);

    if (rawOptions.length < 2) {
      console.warn(`Pregunta #${idx + 1} tiene menos de 2 opciones disponibles. Se omitirá.`);
      return;
    }

    // Parsea los índices de respuestas correctas
    const correctIndices = [];
    const parts = correctRaw.split(/[,/]/).map(s => s.trim());
    for (const p of parts) {
      if (/^\d+$/.test(p)) {
        correctIndices.push(parseInt(p, 10) - 1);
      } else if (/^[A-Za-z]$/.test(p)) {
        correctIndices.push(p.toUpperCase().charCodeAt(0) - 65);
      } else {
        const found = rawOptions.findIndex(o => o.toLowerCase() === p.toLowerCase());
        if (found !== -1) correctIndices.push(found);
      }
    }

    if (correctIndices.length === 0) {
      correctIndices.push(0);
    }

    questions.push({
      id: idx + 1,
      question: questionText,
      correctIndices,
      explanation,
      reference: reference.trim(),
      options: rawOptions,
      optionsCount: rawOptions.length
    });
  });

  if (questions.length === 0) {
    throw new Error('No se encontraron preguntas válidas con al menos 2 opciones.');
  }

  return {
    metadata,
    delimiter,
    questions
  };
}

/* ==========================================================================
   CARGA DE CATÁLOGO Y COMUNICACIÓN CON EL SERVIDOR
   ========================================================================== */

/**
 * Obtiene la clave de ordenamiento alfabético estricto (1..., 11..., 2...)
 */
function getQuizSortKey(item) {
  const title = (item.title || '').trim();
  const filename = (item.filename || item.id || '').trim();
  if (/^\d/.test(filename) && !/^\d/.test(title)) return filename;
  return title || filename;
}

/**
 * Ordena la lista de cuestionarios en orden alfabético/lexicográfico puro
 */
function sortQuizCatalog(list) {
  if (!Array.isArray(list)) return list;
  const levels = { facil: 0, medio: 1, dificil: 2 };
  return list.sort((a, b) => (a.subjectTitle || '').localeCompare(b.subjectTitle || '', 'es') ||
    (a.unitOrder ?? 999) - (b.unitOrder ?? 999) ||
    Number(Boolean(a.isArchive)) - Number(Boolean(b.isArchive)) ||
    (levels[a.difficulty] ?? 3) - (levels[b.difficulty] ?? 3) ||
    getQuizSortKey(a).localeCompare(getQuizSortKey(b), 'es', { numeric: true }));
}

/**
 * Carga el catálogo de cuestionarios desde contenido/cuestionarios/index.json
 */
async function loadQuestionnairesCatalog() {
  try {
    const res = await fetch('contenido/cuestionarios/index.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    quizState.catalog = Array.isArray(data) && data.length > 0 ? data : FALLBACK_QUIZ_CATALOG;
  } catch (err) {
    console.warn('Usando catálogo local de contingencia para cuestionarios:', err);
    quizState.catalog = FALLBACK_QUIZ_CATALOG;
  }
  sortQuizCatalog(quizState.catalog);
  return quizState.catalog;
}

/**
 * Abre el Hub / Modal con la lista de cuestionarios CSV disponibles
 */
async function openQuizHub(subjectId = '', unitId = '', { renderOnly = false, version, filters } = {}) {
  if (!renderOnly) {
    const url = new URL(location.href);
    url.searchParams.set('tests', '1');
    if (subjectId) url.searchParams.set('materia', subjectId);
    else url.searchParams.delete('materia');
    if (unitId) url.searchParams.set('unidad', unitId);
    else url.searchParams.delete('unidad');
    return navigateApp(url);
  }
  const modal = $('#quizSelectModal');
  if (!modal) return;
  quizState.hubOpener = document.activeElement;

  await loadQuestionnairesCatalog();
  if (version !== navigation.version) return;
  $('#quizSearch').value = filters?.quizSearch || '';
  $('#quizDifficultyFilter').value = filters?.quizDifficultyFilter || '';
  const subjects = [...new Set(quizState.catalog.map(q => q.subjectTitle))];
  $('#quizSubjectFilter').innerHTML = '<option value="">Todas</option>' + subjects.map(s => `<option value="${escapeHtml(s)}">${escapeHtml(s)}</option>`).join('');
  $('#quizSubjectFilter').value = filters?.quizSubjectFilter ?? (quizState.catalog.find(q => q.subject === subjectId)?.subjectTitle || '');
  resetQuizUnitFilter(unitId);
  if (filters) $('#quizUnitFilter').value = filters.quizUnitFilter;
  renderQuizModalList();

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  if (window.lucide) lucide.createIcons();
  $('#quizSearch').focus();
}

function resetQuizUnitFilter(selected = '') {
  const subject = $('#quizSubjectFilter').value;
  const units = new Map(quizState.catalog.filter(q => q.unitId && (!subject || q.subjectTitle === subject)).map(q => [`${q.subject}/${q.unitId}`, q.unitTitle || q.unitId]));
  $('#quizUnitFilter').innerHTML = '<option value="">Todas</option>' + [...units].map(([id, title]) => `<option value="${escapeHtml(id)}">${escapeHtml(title)}</option>`).join('');
  $('#quizUnitFilter').value = [...units.keys()].find(key => key.endsWith('/' + selected)) || '';
}

/**
 * Cierra el modal de selección de cuestionarios
 */
function closeQuizModal({ renderOnly = false } = {}) {
  if (!renderOnly) return closeNavigationOverlay(['tests', 'materia', 'unidad']);
  const modal = $('#quizSelectModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    if (quizState.hubOpener?.isConnected && document.activeElement?.closest('#quizSelectModal')) quizState.hubOpener.focus();
  }
}

/**
 * Renderiza la lista de cuestionarios dentro del modal
 */
function renderQuizModalList() {
  const container = $('#quizModalCardsList');
  if (!container) return;

  const fold = text => String(text || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const search = fold($('#quizSearch').value);
  const subject = $('#quizSubjectFilter').value;
  const unit = $('#quizUnitFilter').value;
  const difficulty = $('#quizDifficultyFilter').value;
  const quizzes = quizState.catalog.filter(q => (!subject || q.subjectTitle === subject) &&
    (!unit || `${q.subject}/${q.unitId}` === unit) &&
    (!difficulty || (difficulty === 'otros' ? !q.difficulty : q.difficulty === difficulty)) &&
    (!search || fold([q.title, q.description, q.unitTitle, q.group, q.subjectTitle].join(' ')).includes(search)));
  $('#quizFilterCount').textContent = `${quizzes.length} test de ${quizState.catalog.length}`;
  if (!quizzes.length) {
    container.innerHTML = '<p class="quiz-empty">No hay test que coincidan con estos filtros.</p>';
    return;
  }
  const subjects = new Map();
  for (const quiz of quizzes) {
    if (!subjects.has(quiz.subjectTitle)) subjects.set(quiz.subjectTitle, new Map());
    const groups = subjects.get(quiz.subjectTitle);
    const key = quiz.unitId ? `${quiz.group} · ${quiz.unitTitle || quiz.unitId}` : 'Otros cuestionarios';
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(quiz);
  }
  const labels = { facil: 'Fácil', medio: 'Medio', dificil: 'Difícil' };
  container.innerHTML = [...subjects].map(([name, groups]) => `
    <section class="quiz-subject"><h4>${escapeHtml(name)}</h4>
      ${[...groups].map(([title, list]) => {
        const first = list[0];
        const unitLink = first.unitId ? `?u=${encodeURIComponent(first.subject + '/' + first.unitId)}` : '';
        return `<section class="quiz-unit"><h5>${escapeHtml(title)}</h5>
          ${unitLink ? `<nav class="quiz-unit-resources" aria-label="Material de ${escapeHtml(first.unitTitle)}"><a href="${unitLink}">Apuntes</a>${first.examPath ? `<a href="${unitLink}&vista=examen">Claves de examen</a>` : ''}</nav>` : ''}
          <div class="quiz-levels">${list.sort((a,b) => ['facil','medio','dificil'].indexOf(a.difficulty) - ['facil','medio','dificil'].indexOf(b.difficulty)).map(q => `
            <button type="button" data-quiz-id="${escapeHtml(q.id)}" class="quiz-level" title="${escapeHtml(q.description)}">
              <strong>${escapeHtml(labels[q.difficulty] || q.title)}</strong>
              <span>${q.questionsCount} preguntas · ${q.timeMinutes} min</span>
            </button>`).join('')}</div></section>`;
      }).join('')}
    </section>`).join('');
  container.onclick = event => {
    const button = event.target.closest('[data-quiz-id]');
    if (button) startQuizFromCatalog(button.dataset.quizId);
  };
}

/* ==========================================================================
   CARGA Y ARRANQUE DE UN CUESTIONARIO
   ========================================================================== */

/**
 * Carga un cuestionario desde el catálogo por su id
 */
async function startQuizFromCatalog(quizId, { renderOnly = false, version } = {}) {
  if (!renderOnly) return navigateApp(`?cuestionario=${encodeURIComponent(quizId)}`);
  const item = quizState.catalog.find(q => q.id === quizId) || FALLBACK_QUIZ_CATALOG.find(q => q.id === quizId);
  if (!item) {
    alert('No se encontró el cuestionario seleccionado.');
    return;
  }

  closeQuizModal({ renderOnly: true });

  try {
    const res = await fetch(item.path);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const csvText = await res.text();
    if (version !== navigation.version) return false;
    const parsed = parseQuizCSV(csvText, item.filename);
    initQuizSession(parsed, item, { renderOnly: true });
    return true;
  } catch (err) {
    if (version !== navigation.version) return false;
    console.error('Error al cargar archivo CSV:', err);
    alert(`No se pudo cargar el archivo ${item.filename}: ${err.message}`);
  }
}

/**
 * Carga un archivo CSV personalizado desde el selector de archivos local
 */
function handleCustomCsvUpload(event) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const csvText = e.target.result;
      const parsed = parseQuizCSV(csvText, file.name);
      initQuizSession(parsed, {
        id: 'custom-' + Date.now(),
        filename: file.name,
        title: parsed.metadata.titulo,
        subjectTitle: parsed.metadata.asignatura,
        description: parsed.metadata.descripcion,
        timeMinutes: parsed.metadata.tiempo
      });
      event.target.value = '';
    } catch (err) {
      alert(`Error al procesar el archivo CSV: ${err.message}`);
    }
  };
  reader.onerror = function() {
    alert('Error al leer el archivo desde el disco.');
  };
  reader.readAsText(file, 'UTF-8');
}

/**
 * Inicializa la sesión del cuestionario en pantalla
 */
function initQuizSession(parsedData, meta, { renderOnly = false } = {}) {
  if (!renderOnly) {
    return navigateApp(`?cuestionario=${encodeURIComponent(meta.id)}`, { quiz: {
      activeQuiz: { metadata: { ...parsedData.metadata, ...meta }, questions: parsedData.questions },
      activeQuestions: [...parsedData.questions], currentIndex: 0, userAnswers: {}, checkedQuestions: {},
      mode: quizState.mode, timerSeconds: 0, isFinished: false, isReviewOnlyFailed: false,
      sessionId: crypto.randomUUID()
    } });
  }
  quizState.sessionId = crypto.randomUUID();
  quizState.activeQuiz = {
    metadata: { ...parsedData.metadata, ...meta },
    questions: parsedData.questions
  };
  quizState.activeQuestions = [...parsedData.questions];
  quizState.currentIndex = 0;
  quizState.userAnswers = {};
  quizState.checkedQuestions = {};
  quizState.timerSeconds = 0;
  quizState.isFinished = false;
  quizState.isReviewOnlyFailed = false;
}

/**
 * Transición hacia la Vista del Cuestionario
 */
function showQuizView() {
  $('#viewSubjectsDashboard').classList.add('hidden');
  $('#viewStudyViewer').classList.remove('flex');
  $('#viewStudyViewer').classList.add('hidden');
  if (typeof updateFloatingAudioVisibility === 'function') updateFloatingAudioVisibility();

  const quizView = $('#viewQuizPage');
  quizView.classList.remove('hidden');
  quizView.classList.add('flex');

  $('#quizActiveContainer').classList.remove('hidden');
  $('#quizResultsContainer').classList.add('hidden');

  const meta = quizState.activeQuiz.metadata;
  $('#quizHeaderTitle').textContent = meta.titulo || 'Cuestionario';
  $('#quizHeaderSubject').textContent = meta.asignatura || 'Autoevaluación';

  updateQuizModeUI();

  if (window.lucide) lucide.createIcons();
}

/**
 * Salir del cuestionario y volver al Dashboard principal
 */
function exitQuizToDashboard() {
  return goToSubjectsDashboard();
}

/* ==========================================================================
   TEMPORIZADOR Y CONTROL DE TIEMPO
   ========================================================================== */

function startTimer({ reset = true } = {}) {
  stopTimer();
  if (reset) quizState.timerSeconds = 0;
  updateTimerDisplay();
  quizState.timerInterval = setInterval(() => {
    quizState.timerSeconds++;
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  if (quizState.timerInterval) {
    clearInterval(quizState.timerInterval);
    quizState.timerInterval = null;
  }
}

function updateTimerDisplay() {
  const el = $('#quizTimerDisplay');
  if (!el) return;
  const m = Math.floor(quizState.timerSeconds / 60);
  const s = quizState.timerSeconds % 60;
  el.textContent = `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

/* ==========================================================================
   SELECTOR DE MODO (ESTUDIO VS EXAMEN)
   ========================================================================== */

function setQuizMode(newMode) {
  if (quizState.mode === newMode) return;
  quizState.mode = newMode;
  updateQuizModeUI();
  renderCurrentQuestion();
}

function updateQuizModeUI() {
  const btnStudy = $('#btnQuizModeStudy');
  const btnExam = $('#btnQuizModeExam');
  if (!btnStudy || !btnExam) return;

  if (quizState.mode === 'study') {
    btnStudy.className = 'px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-white dark:bg-[#007acc] text-cyan-800 dark:text-white shadow-sm transition-all flex items-center gap-1 touch-manipulation';
    btnExam.className = 'px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all flex items-center gap-1 touch-manipulation';
  } else {
    btnExam.className = 'px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-bold bg-white dark:bg-[#007acc] text-cyan-800 dark:text-white shadow-sm transition-all flex items-center gap-1 touch-manipulation';
    btnStudy.className = 'px-2 sm:px-2.5 py-1 rounded-lg text-[11px] sm:text-xs font-medium text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 transition-all flex items-center gap-1 touch-manipulation';
  }
}

/* ==========================================================================
   RENDERIZADO DE LA PREGUNTA ACTIVA (CON NÚMERO VARIABLE DE OPCIONES)
   ========================================================================== */

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];

function renderCurrentQuestion() {
  const questions = quizState.activeQuestions;
  const total = questions.length;
  if (total === 0) return;

  const current = questions[quizState.currentIndex];
  const qId = current.id;
  const selectedOpts = quizState.userAnswers[qId] || [];
  const isChecked = Boolean(quizState.checkedQuestions[qId]);

  // Barra de progreso y badges
  const progressPercent = Math.round(((quizState.currentIndex + 1) / total) * 100);
  $('#quizProgressBar').style.width = `${progressPercent}%`;
  $('#quizQuestionCounter').textContent = `Pregunta ${quizState.currentIndex + 1} de ${total}`;
  $('#quizQuestionPercent').textContent = `${progressPercent}%`;

  // Badge de opciones dinámicas
  const optionsBadge = $('#quizOptionsCountBadge');
  if (optionsBadge) {
    optionsBadge.textContent = `${current.optionsCount} respuestas`;
  }

  // Título / Enunciado de la pregunta
  const titleEl = $('#quizQuestionStatement');
  titleEl.textContent = current.question;

  // Botón de Referencia a los Apuntes en el Enunciado
  const refArea = $('#quizQuestionRefArea');
  if (refArea) {
    if (current.reference) {
      refArea.innerHTML = `
        <button type="button" onclick="openQuickNotes('${escapeHtml(current.reference)}')" title="Consultar apuntes de teoría sin perder tu avance ni respuestas" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-100/90 dark:bg-slate-800 text-cyan-800 dark:text-[#9cdcfe] hover:bg-cyan-200 dark:hover:bg-slate-700 border border-cyan-300/60 dark:border-slate-700 transition-all shadow-sm active:scale-95 touch-manipulation">
          <i data-lucide="book-open" class="w-3.5 h-3.5 text-cyan-600 dark:text-[#4fc1ff]"></i>
          <span>Ver apuntes relacionados</span>
        </button>
      `;
      refArea.classList.remove('hidden');
    } else {
      refArea.innerHTML = '';
      refArea.classList.add('hidden');
    }
  }

  // RENDERIZADO DINÁMICO DE OPCIONES (ADAPTADO A MÓVIL Y TEMÁTICA VSCODE):
  const optionsContainer = $('#quizOptionsContainer');
  optionsContainer.innerHTML = '';

  current.options.forEach((optText, optIdx) => {
    const isSelected = selectedOpts.includes(optIdx);
    const letter = LETTERS[optIdx] || String(optIdx + 1);

    let cardClasses = 'group relative flex items-start gap-3 p-3.5 sm:p-4 rounded-xl sm:rounded-2xl border transition-all text-left w-full cursor-pointer select-none min-h-[48px] active:scale-[0.99] touch-manipulation ';
    let letterClasses = 'w-7 h-7 sm:w-8 sm:h-8 rounded-lg sm:rounded-xl flex items-center justify-center font-bold text-xs shrink-0 transition-colors mt-0.5 ';
    let statusIconHtml = '';

    if (quizState.mode === 'study' && isChecked) {
      const isCorrect = current.correctIndices.includes(optIdx);
      if (isCorrect) {
        cardClasses += 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-900 dark:text-emerald-200 ';
        letterClasses += 'bg-emerald-500 text-white ';
        statusIconHtml = '<i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 ml-auto"></i>';
      } else if (isSelected && !isCorrect) {
        cardClasses += 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-900 dark:text-rose-200 ';
        letterClasses += 'bg-rose-500 text-white ';
        statusIconHtml = '<i data-lucide="x-circle" class="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 ml-auto"></i>';
      } else {
        cardClasses += 'bg-white/60 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-60 ';
        letterClasses += 'bg-slate-100 dark:bg-slate-800 text-slate-500 ';
      }
    } else {
      if (isSelected) {
        cardClasses += 'bg-cyan-50 dark:bg-[#094771]/50 border-cyan-500 dark:border-[#007acc] text-cyan-950 dark:text-white font-medium shadow-sm ';
        letterClasses += 'bg-cyan-600 dark:bg-[#007acc] text-white shadow-sm ';
      } else {
        cardClasses += 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-cyan-400/60 dark:hover:border-[#007acc] hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200 ';
        letterClasses += 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-cyan-100 dark:group-hover:bg-slate-700 group-hover:text-cyan-700 dark:group-hover:text-white ';
      }
    }

    const card = document.createElement('button');
    card.type = 'button';
    card.className = cardClasses;
    if (quizState.mode === 'study' && isChecked) {
      card.disabled = true;
    } else {
      card.onclick = () => selectOption(optIdx);
    }

    card.innerHTML = `
      <span class="${letterClasses}">
        ${letter}
      </span>
      <span class="text-sm sm:text-base leading-relaxed flex-1 break-words">
        ${escapeHtml(optText)}
      </span>
      ${statusIconHtml}
    `;

    optionsContainer.appendChild(card);
  });

  // Panel de Explicación y Retroalimentación
  const explanationBox = $('#quizExplanationBox');
  const explanationText = $('#quizExplanationText');
  const explanationStatusTitle = $('#quizExplanationStatusTitle');
  const explanationStatusIcon = $('#quizExplanationStatusIcon');

  if (quizState.mode === 'study' && isChecked) {
    const isCorrect = selectedOpts.length > 0 &&
      selectedOpts.length === current.correctIndices.length &&
      selectedOpts.every(idx => current.correctIndices.includes(idx));

    explanationBox.classList.remove('hidden');
    if (isCorrect) {
      explanationBox.className = 'mt-5 sm:mt-6 p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 transition-all';
      explanationStatusTitle.textContent = '¡Respuesta correcta!';
      explanationStatusIcon.setAttribute('class', 'w-5 h-5 text-emerald-600 dark:text-emerald-400');
      explanationStatusIcon.setAttribute('data-lucide', 'check-circle');
    } else {
      explanationBox.className = 'mt-5 sm:mt-6 p-4 sm:p-5 rounded-2xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-800 text-rose-900 dark:text-rose-200 transition-all';
      explanationStatusTitle.textContent = 'Respuesta incorrecta';
      explanationStatusIcon.setAttribute('class', 'w-5 h-5 text-rose-600 dark:text-rose-400');
      explanationStatusIcon.setAttribute('data-lucide', 'alert-circle');
    }

    let explHtml = current.explanation
      ? `<p class="leading-relaxed text-xs sm:text-sm">${formatQuizExplanation(current.explanation)}</p>`
      : '<p class="text-slate-400 italic text-xs">No se especificó retroalimentación adicional para esta pregunta.</p>';

    if (current.reference) {
      explHtml += `
        <div class="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
          <span class="text-xs text-slate-500 dark:text-slate-400">¿Quieres profundizar en este tema?</span>
          <button type="button" onclick="openQuickNotes('${escapeHtml(current.reference)}')" class="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-cyan-700 dark:text-[#9cdcfe] border border-cyan-200 dark:border-slate-700 hover:bg-cyan-50 dark:hover:bg-slate-700 shadow-sm transition-all shrink-0 touch-manipulation">
            <i data-lucide="book-open" class="w-3.5 h-3.5 text-cyan-500 dark:text-[#007acc]"></i>
            <span>Consultar unidad en apuntes</span>
          </button>
        </div>
      `;
    }

    explanationText.innerHTML = explHtml;
  } else {
    explanationBox.classList.add('hidden');
  }

  // Controles de Navegación Inferiores
  const btnPrev = $('#btnQuizPrev');
  const btnNext = $('#btnQuizNext');
  const btnCheck = $('#btnQuizCheck');
  const btnFinish = $('#btnQuizFinishDirect');

  btnPrev.disabled = quizState.currentIndex === 0;

  if (quizState.mode === 'study') {
    if (!isChecked) {
      btnCheck.classList.remove('hidden');
      btnCheck.disabled = selectedOpts.length === 0;
    } else {
      btnCheck.classList.add('hidden');
    }
  } else {
    btnCheck.classList.add('hidden');
  }

  if (quizState.currentIndex === total - 1) {
    btnNext.classList.add('hidden');
    btnFinish.classList.remove('hidden');
  } else {
    btnNext.classList.remove('hidden');
    btnFinish.classList.add('hidden');
  }

  renderQuestionPalette();

  if (window.lucide) lucide.createIcons();
}

/**
 * Maneja la selección de una opción
 */
function selectOption(optIndex) {
  const current = quizState.activeQuestions[quizState.currentIndex];
  const qId = current.id;

  if (current.correctIndices.length > 1) {
    const cur = quizState.userAnswers[qId] ? [...quizState.userAnswers[qId]] : [];
    const idx = cur.indexOf(optIndex);
    if (idx !== -1) {
      cur.splice(idx, 1);
    } else {
      cur.push(optIndex);
    }
    quizState.userAnswers[qId] = cur;
  } else {
    quizState.userAnswers[qId] = [optIndex];
  }

  renderCurrentQuestion();
}

/**
 * Comprueba la respuesta en modo estudio
 */
function checkCurrentAnswer() {
  const current = quizState.activeQuestions[quizState.currentIndex];
  quizState.checkedQuestions[current.id] = true;
  renderCurrentQuestion();
}

/**
 * Navega a la pregunta anterior (-1) o siguiente (+1)
 */
function navigateQuizQuestion(delta) {
  const target = quizState.currentIndex + delta;
  if (target >= 0 && target < quizState.activeQuestions.length) {
    return navigateQuizState({ currentIndex: target, isFinished: false });
  }
}

/**
 * Salta directamente a una pregunta por su índice
 */
function jumpToQuestion(index) {
  if (index >= 0 && index < quizState.activeQuestions.length) {
    return navigateQuizState({ currentIndex: index, isFinished: false });
  }
}

/**
 * Renderiza los botones de la paleta de preguntas (1, 2, 3...)
 */
function renderQuestionPalette() {
  const container = $('#quizQuestionPalette');
  if (!container) return;

  const questions = quizState.activeQuestions;
  container.innerHTML = questions.map((q, idx) => {
    const isCurrent = idx === quizState.currentIndex;
    const answered = Boolean(quizState.userAnswers[q.id] && quizState.userAnswers[q.id].length > 0);
    const isChecked = Boolean(quizState.checkedQuestions[q.id]);

    let btnClass = 'w-9 h-9 sm:w-8 sm:h-8 rounded-xl font-bold text-xs flex items-center justify-center transition-all touch-manipulation min-w-[36px] sm:min-w-0 ';

    if (isCurrent) {
      btnClass += 'ring-2 ring-cyan-500 dark:ring-[#007acc] ring-offset-2 dark:ring-offset-[#1e1e1e] bg-cyan-600 dark:bg-[#007acc] text-white shadow-sm ';
    } else if (quizState.mode === 'study' && isChecked) {
      const isCorrect = quizState.userAnswers[q.id] &&
        quizState.userAnswers[q.id].length === q.correctIndices.length &&
        quizState.userAnswers[q.id].every(i => q.correctIndices.includes(i));
      if (isCorrect) {
        btnClass += 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 ';
      } else {
        btnClass += 'bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/40 ';
      }
    } else if (answered) {
      btnClass += 'bg-slate-200 dark:bg-[#2d2d2d] text-slate-800 dark:text-[#cccccc] font-semibold border border-slate-300 dark:border-[#3c3c3c] ';
    } else {
      btnClass += 'bg-slate-100 dark:bg-[#252526] text-slate-400 dark:text-[#858585] hover:bg-slate-200 dark:hover:bg-[#2d2d2d] border border-transparent dark:border-[#2d2d2d] ';
    }

    return `
      <button onclick="jumpToQuestion(${idx})" class="${btnClass}" title="Ir a la pregunta ${idx + 1}">
        ${idx + 1}
      </button>
    `;
  }).join('');
}

/* ==========================================================================
   FINALIZACIÓN Y EVALUACIÓN DE RESULTADOS
   ========================================================================== */

function finishQuiz({ renderOnly = false } = {}) {
  if (!renderOnly) return navigateQuizState({ isFinished: true });
  stopTimer();
  quizState.isFinished = true;

  const questions = quizState.activeQuestions;
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  const failedQuestions = [];

  questions.forEach(q => {
    const user = quizState.userAnswers[q.id] || [];
    if (user.length === 0) {
      unansweredCount++;
      failedQuestions.push(q);
    } else {
      const isCorrect = user.length === q.correctIndices.length &&
        user.every(idx => q.correctIndices.includes(idx));
      if (isCorrect) {
        correctCount++;
      } else {
        incorrectCount++;
        failedQuestions.push(q);
      }
    }
  });

  const total = questions.length;
  const grade10 = Number(((correctCount / total) * 10).toFixed(2));
  const accuracyPercent = Math.round((correctCount / total) * 100);

  $('#quizActiveContainer').classList.add('hidden');
  const resultsContainer = $('#quizResultsContainer');
  resultsContainer.classList.remove('hidden');

  $('#resultGradeNumber').textContent = grade10.toFixed(1);
  const gradeBadge = $('#resultGradeBadge');

  if (grade10 >= 9.0) {
    gradeBadge.textContent = 'Sobresaliente';
    gradeBadge.className = 'px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300';
  } else if (grade10 >= 7.0) {
    gradeBadge.textContent = 'Notable';
    gradeBadge.className = 'px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300';
  } else if (grade10 >= 5.0) {
    gradeBadge.textContent = 'Aprobado';
    gradeBadge.className = 'px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300';
  } else {
    gradeBadge.textContent = 'Suspenso';
    gradeBadge.className = 'px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300';
  }

  $('#resultCorrectCount').textContent = correctCount;
  $('#resultIncorrectCount').textContent = incorrectCount;
  $('#resultUnansweredCount').textContent = unansweredCount;
  $('#resultAccuracyPercent').textContent = `${accuracyPercent}%`;

  const m = Math.floor(quizState.timerSeconds / 60);
  const s = quizState.timerSeconds % 60;
  $('#resultTotalTime').textContent = `${m}m ${s}s`;

  const btnRetryFailed = $('#btnQuizRetryFailed');
  if (btnRetryFailed) {
    if (failedQuestions.length > 0 && failedQuestions.length < total) {
      btnRetryFailed.classList.remove('hidden');
      btnRetryFailed.onclick = () => retryFailedQuestions(failedQuestions);
    } else {
      btnRetryFailed.classList.add('hidden');
    }
  }

  renderResultsBreakdown(questions);

  if (window.lucide) lucide.createIcons();
}

/**
 * Renderiza el desglose pregunta por pregunta en la pantalla de resultados
 */
function renderResultsBreakdown(questions) {
  const container = $('#quizResultsQuestionsBreakdown');
  if (!container) return;

  container.innerHTML = questions.map((q, idx) => {
    const user = quizState.userAnswers[q.id] || [];
    const isUnanswered = user.length === 0;
    const isCorrect = !isUnanswered &&
      user.length === q.correctIndices.length &&
      user.every(i => q.correctIndices.includes(i));

    let statusPill = '';
    let cardBorder = '';

    if (isCorrect) {
      statusPill = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300"><i data-lucide="check" class="w-3.5 h-3.5"></i> Correcta</span>';
      cardBorder = 'border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/30 dark:bg-emerald-950/20';
    } else if (isUnanswered) {
      statusPill = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300"><i data-lucide="minus" class="w-3.5 h-3.5"></i> Sin responder</span>';
      cardBorder = 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900';
    } else {
      statusPill = '<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300"><i data-lucide="x" class="w-3.5 h-3.5"></i> Incorrecta</span>';
      cardBorder = 'border-rose-200 dark:border-rose-900/60 bg-rose-50/30 dark:bg-rose-950/20';
    }

    return `
      <div class="p-5 rounded-2xl border ${cardBorder} space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="text-xs font-bold text-slate-400 uppercase tracking-wider">Pregunta ${idx + 1} (${q.optionsCount} opciones)</span>
          <div class="flex items-center gap-2">
            ${q.reference ? `
              <button onclick="openQuickNotes('${escapeHtml(q.reference)}')" class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-cyan-100 dark:bg-cyan-950/80 text-cyan-800 dark:text-cyan-300 hover:bg-cyan-200 border border-cyan-200 dark:border-cyan-800 transition-colors">
                <i data-lucide="book-open" class="w-3 h-3 text-cyan-600 dark:text-cyan-400"></i>
                <span>Ver apuntes</span>
              </button>
            ` : ''}
            ${statusPill}
          </div>
        </div>
        <h4 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
          ${escapeHtml(q.question)}
        </h4>

        <div class="space-y-1.5 pt-2">
          ${q.options.map((opt, optIdx) => {
            const letter = LETTERS[optIdx] || String(optIdx + 1);
            const isSelected = user.includes(optIdx);
            const isRight = q.correctIndices.includes(optIdx);

            let optStyle = 'p-2.5 rounded-xl text-xs flex items-center justify-between gap-2 border ';
            if (isRight) {
              optStyle += 'bg-emerald-100/70 dark:bg-emerald-950/60 border-emerald-500 font-semibold text-emerald-900 dark:text-emerald-200';
            } else if (isSelected && !isRight) {
              optStyle += 'bg-rose-100/70 dark:bg-rose-950/60 border-rose-500 line-through text-rose-900 dark:text-rose-200';
            } else {
              optStyle += 'bg-white/70 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400';
            }

            return `
              <div class="${optStyle}">
                <div class="flex items-center gap-2">
                  <span class="w-5 h-5 rounded-lg flex items-center justify-center font-bold text-[10px] ${isRight ? 'bg-emerald-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200'}">
                    ${letter}
                  </span>
                  <span>${escapeHtml(opt)}</span>
                </div>
                ${isRight ? '<span class="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 uppercase">Correcta</span>' : ''}
                ${isSelected && !isRight ? '<span class="text-[10px] font-bold text-rose-700 dark:text-rose-400 uppercase">Tu respuesta</span>' : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${q.explanation ? `
          <div class="mt-3 p-3 rounded-xl bg-slate-100/80 dark:bg-slate-800/80 text-xs text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700/60 flex items-start gap-2">
            <i data-lucide="info" class="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5"></i>
            <div class="flex-1">
              <strong class="text-slate-900 dark:text-white">Explicación:</strong>
              ${formatQuizExplanation(q.explanation)}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }).join('');
}

function restartQuizFull() {
  if (!quizState.activeQuiz) return;
  return navigateQuizState({ activeQuestions: [...quizState.activeQuiz.questions], currentIndex: 0,
    userAnswers: {}, checkedQuestions: {}, isFinished: false, isReviewOnlyFailed: false, timerSeconds: 0 }, { newSession: true });
}

function retryFailedQuestions(failedQuestions) {
  return navigateQuizState({ activeQuestions: [...failedQuestions], currentIndex: 0,
    userAnswers: {}, checkedQuestions: {}, isFinished: false, isReviewOnlyFailed: true, timerSeconds: 0 }, { newSession: true });
}

/* ==========================================================================
   POPUP DE CONSULTA RÁPIDA DE APUNTES (SIN PERDER EL AVANCE DEL CUESTIONARIO)
   ========================================================================== */

/**
 * Resuelve una referencia ("asignatura/unidad#seccion" o "unidadId") y carga su Markdown
 */
async function resolveUnitReference(refPath) {
  // Caso 1: Ruta directa a markdown
  if (refPath.endsWith('.md') || refPath.startsWith('contenido/')) {
    const text = await fetchText(refPath);
    const cleanMarkdown = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
    const titleMatch = /^titulo:\s*(.+)$/m.exec(text);
    const subjMatch = /^asignatura:\s*(.+)$/m.exec(text);
    const summaryMatch = /^resumen:\s*(.+)$/m.exec(text);
    return {
      title: titleMatch ? titleMatch[1].trim() : 'Unidad de Apuntes',
      subjectTitle: subjMatch ? subjMatch[1].trim() : 'Apuntes',
      summary: summaryMatch ? summaryMatch[1].trim() : '',
      number: null,
      markdown: cleanMarkdown
    };
  }

  // Caso 2: Formato subjectId/unitId
  let subjectId = null;
  let unitId = refPath;
  if (refPath.includes('/')) {
    const parts = refPath.split('/');
    subjectId = parts[0];
    unitId = parts[1];
  }

  if (subjectId) {
    if (!quizState.subjectsCache[subjectId]) {
      try {
        quizState.subjectsCache[subjectId] = await loadSubjectDetails(subjectId);
      } catch (err) {
        console.warn(`Error cargando detalles para ${subjectId}:`, err);
      }
    }
    const sData = quizState.subjectsCache[subjectId];
    if (sData && sData.units) {
      const unit = sData.units.find(u => u.id === unitId || u.id?.endsWith(unitId) || u.id?.includes(unitId) || u.path?.includes(unitId));
      if (unit && unit.path) {
        const text = await fetchText(unit.path);
        const cleanMarkdown = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
        return {
          title: unit.title,
          subjectTitle: sData.title,
          summary: unit.summary || '',
          number: unit.number || null,
          markdown: cleanMarkdown
        };
      }
    }
  }

  // Caso 3: Búsqueda global en catálogo por unitId
  if (!state.catalog) {
    try {
      await loadApplicationCatalog();
    } catch {}
  }
  if (state.catalog && state.catalog.subjects) {
    for (const s of state.catalog.subjects) {
      if (!quizState.subjectsCache[s.id]) {
        try {
          quizState.subjectsCache[s.id] = await loadSubjectDetails(s.id);
        } catch {}
      }
      const sData = quizState.subjectsCache[s.id];
      if (sData && sData.units) {
        const unit = sData.units.find(u => u.id === unitId || u.id?.endsWith(unitId) || u.path?.includes(unitId));
        if (unit && unit.path) {
          const text = await fetchText(unit.path);
          const cleanMarkdown = text.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, '');
          return {
            title: unit.title,
            subjectTitle: sData.title,
            summary: unit.summary || '',
            number: unit.number || null,
            markdown: cleanMarkdown
          };
        }
      }
    }
  }

  return null;
}

/**
 * Resalta y subraya visualmente la sección referenciada en los apuntes
 */
function applyReferenceHighlight(container, anchor, question) {
  let targetHeading = null;

  if (anchor) {
    const rawAnchor = anchor.replace(/^#+/, '').trim();
    const slug = rawAnchor
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    // 1. Coincidencia exacta por ID de elemento
    if (slug) {
      targetHeading = container.querySelector(`[id="${slug}"]`);
    }

    // 2. Si el ancla incluye prefijo numérico de diapositiva o subsección (ej. "40-cuando...", "40", "12")
    if (!targetHeading && slug) {
      const numMatch = slug.match(/^(\d+)(?:-|$)/);
      if (numMatch) {
        const slideNum = numMatch[1];
        // Buscar heading cuyo ID empiece exactamente con ese número seguido de guión (ej: id="40-cuando-usar-article-y-cuando-section")
        targetHeading = container.querySelector(`[id^="${slideNum}-"]`) ||
                        container.querySelector(`[id="${slideNum}"]`);

        // Si aún no se halla, buscar en el texto de los encabezados (ej: "### 40. Cuando usar...")
        if (!targetHeading) {
          targetHeading = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).find(h => {
            const hText = h.textContent.trim();
            return new RegExp(`^${slideNum}[.\\s-]`).test(hText);
          });
        }
      }
    }

    // 3. Coincidencia por subcadena de ID si el slug es suficientemente representativo
    if (!targetHeading && slug.length >= 4) {
      targetHeading = container.querySelector(`[id*="${slug}"]`);
    }

    // 4. Búsqueda por texto normalizado en los encabezados (h1..h6)
    if (!targetHeading && rawAnchor) {
      const targetClean = rawAnchor
        .toLowerCase()
        .replace(/[-_]/g, ' ')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .trim();

      targetHeading = Array.from(container.querySelectorAll('h1, h2, h3, h4, h5, h6')).find(h => {
        const text = h.textContent.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        return text.includes(targetClean) || (targetClean.length > 6 && text.includes(targetClean.slice(0, 16)));
      });
    }
  }

  // 5. Fallback semántico usando palabras clave de la pregunta si no se especificó ancla o no coincidió
  if (!targetHeading && question && question.question) {
    const cleanQ = question.question
      .replace(/[¿?¡!(),."':;]/g, '')
      .split(/\s+/)
      .filter(w => w.length > 4 && !/^(cu[aá]l|como|donde|cuando|sobre|entre|seg[uú]n|indica|afirmaci[oó]n|siguiente|describe|respecto|primera|segunda)$/i.test(w));

    if (cleanQ.length > 0) {
      targetHeading = Array.from(container.querySelectorAll('h3, h2')).find(h => {
        const hText = h.textContent.toLowerCase();
        return cleanQ.some(w => hText.includes(w.toLowerCase()));
      });
    }
  }

  if (targetHeading) {
    const sectionBox = document.createElement('div');
    sectionBox.className = 'quiz-target-reference';

    const headingLevel = parseInt(targetHeading.tagName.replace(/h/i, ''), 10) || 2;
    const isSlideLevel = headingLevel >= 3;

    const badge = document.createElement('div');
    badge.className = 'quiz-reference-badge';
    badge.innerHTML = `<i data-lucide="target" class="w-3.5 h-3.5"></i> ${isSlideLevel ? 'Diapositiva o subapartado clave para la pregunta' : 'Sección de referencia para la pregunta activa'}`;

    targetHeading.parentNode.insertBefore(sectionBox, targetHeading);
    sectionBox.appendChild(badge);
    sectionBox.appendChild(targetHeading);

    // Para H3 recogemos el contenido de la diapositiva hasta el siguiente H3, H2 o H1 (hasta 15 elementos)
    // Para H2 recogemos hasta el siguiente H2/H1 o un máximo de 8 elementos para no abarcar la unidad completa
    const maxElements = isSlideLevel ? 15 : 8;
    let next = sectionBox.nextElementSibling;
    let count = 0;
    while (next && count < maxElements) {
      const isNextHeading = /^H[1-6]$/i.test(next.tagName);
      if (isNextHeading) {
        const nextLevel = parseInt(next.tagName.replace(/h/i, ''), 10);
        if (nextLevel <= headingLevel) break;
      }
      const toMove = next;
      next = next.nextElementSibling;
      sectionBox.appendChild(toMove);
      count++;
    }

    if (question && question.question) {
      const keywords = question.question
        .replace(/[¿?¡!(),."':;]/g, '')
        .split(/\s+/)
        .filter(w => w.length > 4 && !/^(cu[aá]l|como|donde|cuando|sobre|entre|seg[uú]n|indica|afirmaci[oó]n|siguiente|describe|respecto)$/i.test(w))
        .slice(0, 3);

      if (keywords.length > 0) {
        sectionBox.querySelectorAll('p, li').forEach(el => {
          keywords.forEach(kw => {
            const regex = new RegExp(`(\\b${kw}\\w*)`, 'gi');
            el.innerHTML = el.innerHTML.replace(regex, '<mark class="quiz-target-underline">$1</mark>');
          });
        });
      }
    }

    // Actualizar el breadcrumb de sección con el título exacto del apartado encontrado
    const breadcrumbSection = document.getElementById('quickNotesBreadcrumbSection');
    if (breadcrumbSection && targetHeading.textContent) {
      breadcrumbSection.textContent = targetHeading.textContent.trim();
      breadcrumbSection.classList.remove('hidden');
    }

    sectionBox.scrollIntoView({ behavior: 'instant', block: 'center' });
  }
}

/**
 * Abre la unidad de referencia en un popup modal sin perder el avance ni el cuestionario
 */
async function openQuickNotes(reference, { renderOnly = false, version } = {}) {
  if (!reference) return;
  if (!renderOnly) {
    const url = new URL(location.href);
    url.searchParams.set('referencia', reference);
    return navigateApp(url);
  }
  const modal = $('#quickNotesModal');
  if (!modal) return;

  const [refPath, anchor] = reference.split('#');
  const breadcrumbSubj = $('#quickNotesBreadcrumbSubject');
  const breadcrumbUnit = $('#quickNotesBreadcrumbUnit');
  const breadcrumbSection = $('#quickNotesBreadcrumbSection');
  const contentPill = $('#quickNotesContentPill');
  const readingTimeBadge = $('#quickNotesReadingTimeBadge');
  const lessonTitle = $('#quickNotesLessonTitle');
  const summaryBox = $('#quickNotesSummaryBox');
  const summaryContent = $('#quickNotesSummaryContent');
  const contentEl = $('#quickNotesContent');

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  $('#quickNotesScrollArea').scrollTo({ top: 0, behavior: 'instant' });

  lessonTitle.textContent = 'Cargando lección de teoría...';
  contentEl.innerHTML = `
    <div class="flex items-center justify-center py-20 text-slate-400">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-500 mr-3"></div>
      <span class="text-sm font-medium">Cargando apuntes y localizando referencia...</span>
    </div>
  `;
  if (window.lucide) lucide.createIcons();

  try {
    const resolved = await resolveUnitReference(refPath);
    if (version !== navigation.version) return;
    if (!resolved || !resolved.markdown) {
      throw new Error(`No se pudo localizar la unidad de apuntes: "${refPath}"`);
    }

    breadcrumbSubj.innerHTML = `<span class="w-2 h-2 rounded-full bg-cyan-500 inline-block"></span> ${escapeHtml(resolved.subjectTitle || 'Asignatura')}`;
    breadcrumbUnit.textContent = resolved.title || 'Unidad';
    if (anchor) {
      breadcrumbSection.textContent = anchor.replace(/[-_]/g, ' ');
      breadcrumbSection.classList.remove('hidden');
    } else {
      breadcrumbSection.textContent = 'Teoría';
    }

    const wordCount = resolved.markdown.split(/\s+/).length;
    const readMinutes = Math.max(3, Math.round(wordCount / 180));
    contentPill.innerHTML = `<i data-lucide="book-open" class="w-3.5 h-3.5"></i> Unidad ${resolved.number || ''}`;
    readingTimeBadge.innerHTML = `<i data-lucide="clock" class="w-3.5 h-3.5"></i> ${readMinutes} min de lectura`;

    lessonTitle.textContent = resolved.title || 'Apuntes';

    if (resolved.summary) {
      summaryBox.classList.remove('hidden');
      summaryContent.innerHTML = `<p class="leading-relaxed">${escapeHtml(resolved.summary)}</p>`;
    } else {
      summaryBox.classList.add('hidden');
    }

    const markdown = window.marked.marked || window.marked;
    contentEl.innerHTML = markdown.parse(resolved.markdown);
    if (typeof highlightSyntax === 'function') {
      highlightSyntax(contentEl);
    }

    const currentQ = quizState.activeQuestions[quizState.currentIndex];
    applyReferenceHighlight(contentEl, anchor, currentQ);

    if (window.lucide) lucide.createIcons();
  } catch (err) {
    if (version !== navigation.version) return;
    console.error('Error al abrir apuntes:', err);
    lessonTitle.textContent = 'Error al cargar lección';
    contentEl.innerHTML = `
      <div class="p-6 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200">
        <h4 class="font-bold mb-1">No se pudo cargar la unidad referenciada</h4>
        <p class="text-xs">${escapeHtml(err.message)}</p>
        <p class="text-xs text-slate-500 mt-2">Referencia solicitada: <code>${escapeHtml(reference)}</code></p>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }
}

function closeQuickNotes({ renderOnly = false } = {}) {
  if (!renderOnly) return closeNavigationOverlay(['referencia']);
  const modal = $('#quickNotesModal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

// Atajo de teclado Esc para cerrar el popup de apuntes
if (typeof window !== 'undefined') {
  window.addEventListener('keydown', (e) => {
    const hub = typeof $ === 'function' ? $('#quizSelectModal') : null;
    if (e.key === 'Tab' && hub && !hub.classList.contains('hidden')) {
      const controls = [...hub.querySelectorAll('button, a[href], input:not([type="file"]), select')].filter(el => !el.disabled && el.getClientRects().length);
      const first = controls[0], last = controls[controls.length - 1];
      if (e.shiftKey && (document.activeElement === first || !hub.contains(document.activeElement))) { e.preventDefault(); last?.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !hub.contains(document.activeElement))) { e.preventDefault(); first?.focus(); }
    }
    if (e.key === 'Escape') {
      const quickModal = typeof $ === 'function' ? $('#quickNotesModal') : null;
      if (quickModal && !quickModal.classList.contains('hidden')) {
        closeQuickNotes();
      } else if (typeof $ === 'function' && !$('#quizSelectModal')?.classList.contains('hidden')) {
        closeQuizModal();
      }
    }
  });
}

/* ==========================================================================
   UTILIDADES
   ========================================================================== */

function escapeHtml(str) {
  if (!str) return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Cada afirmación combinada puede abrir su apartado sin abandonar el test.
function formatQuizExplanation(value) {
  return escapeHtml(value).replace(/Referencia: ([a-z0-9-]+\/[a-z0-9-]+#[a-z0-9-]+)\./g,
    (_, reference) => `<button type="button" class="quiz-inline-reference" onclick="openQuickNotes('${reference}')">Ver apartado</button>.`);
}
