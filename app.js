const STORAGE_KEY = "bitacora_cine_azul_cards_2026_v1";
const LANG_STORAGE_KEY = "bitacora_cine_lang_2026_v1";

const CATEGORIES = [
  { id: "ALL", es: "Todas", en: "All" },
  { id: "Cine de Culto y Drama", es: "Culto y Drama", en: "Cult & Drama" },
  { id: "Acción, Sci-Fi y Superhéroes", es: "Acción y Sci-Fi", en: "Action & Sci-Fi" },
  { id: "Terror y Suspenso", es: "Terror y Suspenso", en: "Horror & Thriller" },
  { id: "Thrillers y Crimen", es: "Thrillers y Crimen", en: "Crime & Suspense" },
  { id: "Comedia y Animación", es: "Comedia y Animación", en: "Comedy & Animation" }
];

const SAMPLE_MOVIES = [
  {
    id: "sample-1",
    title: "Dune: Parte Dos",
    year: 2024,
    watchedYear: 2026,
    director: "Denis Villeneuve",
    type: "Película",
    category: "Acción, Sci-Fi y Superhéroes",
    rating: 5,
    notes: "Diseño sonoro monumental y fotografía impecable en Arrakis.",
    dateAdded: "2026-02-14"
  },
  {
    id: "sample-2",
    title: "Oppenheimer",
    year: 2023,
    watchedYear: 2026,
    director: "Christopher Nolan",
    type: "Película",
    category: "Cine de Culto y Drama",
    rating: 5,
    notes: "Montaje frenético y gran actuación de Cillian Murphy.",
    dateAdded: "2026-03-02"
  },
  {
    id: "sample-3",
    title: "Severance",
    year: 2022,
    watchedYear: 2026,
    director: "Dan Erickson / Ben Stiller",
    type: "Serie",
    category: "Thrillers y Crimen",
    rating: 5,
    notes: "Tensión psicológica sostenida y un cierre de temporada inolvidable.",
    dateAdded: "2026-04-18"
  },
  {
    id: "sample-4",
    title: "Nosferatu",
    year: 2024,
    watchedYear: 2026,
    director: "Robert Eggers",
    type: "Película",
    category: "Terror y Suspenso",
    rating: 4,
    notes: "Atmósfera gótica hipnótica y excelente trabajo de iluminación.",
    dateAdded: "2026-05-09"
  },
  {
    id: "sample-5",
    title: "Spider-Man: Across the Spider-Verse",
    year: 2023,
    watchedYear: 2026,
    director: "Joaquim Dos Santos",
    type: "Saga",
    category: "Comedia y Animación",
    rating: 5,
    notes: "Cada universo tiene identidad visual propia.",
    dateAdded: "2026-06-21"
  }
];

const I18N = {
  es: {
    docTitle: "Bitácora de Cine y Series | Movie & TV Watchlist Tracker",
    linkGithub: "GitHub Folder",
    linkLinkedin: "LinkedIn",
    linkAuthorHome: "Author Page",
    eyebrow: "Bitácora personal · Cine & Series 2026",
    pageTitle: "Bitácora de Cine y Series",
    subtitle: "Explora tu colección de películas, series y sagas en tarjetas azul moderno, filtra por categoría o calificación y gestiona respaldos en CSV y JSON.",
    statResults: "Resultados",
    statFormat: "Películas / Series",
    statRecent: "Estrenos {span}",
    searchPlaceholder: "Buscar título, director, año o nota... ( / )",
    searchAria: "Buscar título, director, año o nota",
    clearSearchAria: "Limpiar búsqueda",
    filtersBtn: "Filtros",
    quickFavBtn: "★ Solo 5★",
    exportCsv: "Exportar CSV",
    importCsv: "Importar CSV",
    exportJson: "Respaldo JSON",
    importJson: "Cargar JSON",
    copyList: "Copiar lista",
    addTitleBtn: "+ Nuevo título",
    loadSampleBtn: "Cargar ejemplo",
    typeAll: "Todos los formatos",
    typeMovie: "Solo Películas",
    typeSeries: "Solo Series",
    typeSaga: "Solo Sagas",
    ratingAll: "Todas las puntuaciones",
    rating4Up: "4 ★ o más",
    rating3Up: "3 ★ o más",
    ratingUnrated: "Sin puntuar",
    noteAll: "Con y sin nota",
    noteOnly: "Solo con nota",
    sortRecent: "Agregados: más recientes",
    sortYearDesc: "Estreno: más nuevas primero",
    sortYearAsc: "Estreno: clásicos primero",
    sortRatingDesc: "Puntuación: mayor a menor",
    sortTitleAsc: "Título: A → Z",
    clearFilters: "Limpiar filtros",
    resetData: "Vaciar bitácora",
    emptyEmptyTitle: "La bitácora está vacía",
    emptyEmptySub: "Importa un archivo CSV/JSON, carga ejemplos o añade tu primer título.",
    emptyFilteredTitle: "No se encontraron resultados",
    emptyFilteredSub: "Prueba con otro término, restablece los filtros o añade un título.",
    aboutHeading: "Sobre Bitácora de Cine y Series · Movie & TV Watchlist Tracker",
    aboutBody: "Herramienta web gratuita y sin registro para organizar películas vistas, series y sagas por categoría, año de estreno, calificación de 1 a 5 estrellas y notas personales. Toda tu información se almacena de forma privada en el navegador mediante localStorage y puede exportarse o restaurarse en cualquier momento en formato CSV o JSON.",
    footerNote: "Guardado local automático en <code>localStorage</code> · Atajos: <code>/</code> buscar · <code>N</code> nuevo título · Haz clic en cualquier tarjeta para abrir el inspector.",
    inspectorBtn: "Inspector",
    copyBtn: "Copiar",
    copiedBtn: "Copiado ✓",
    editBtn: "Editar",
    deleteBtn: "Eliminar",
    undoBtn: "Deshacer",
    noteBtn: "✎ Nota",
    directorFallback: "Director por confirmar",
    watchedLabel: "Vista",
    resultSingular: "resultado",
    resultPlural: "resultados",
    starAria: "{n} de 5 estrellas",
    ratingAria: "Puntuación",
    inspectorDirector: "Director / Creador:",
    inspectorRelease: "Año de estreno:",
    inspectorWatched: "Año vista:",
    inspectorAdded: "Registrado:",
    inspectorEdit: "Editar ficha",
    inspectorCopy: "Copiar título",
    modalAddTitle: "Registrar película o serie",
    modalEditTitle: "Editar título",
    modalSaveAdd: "Guardar título",
    modalSaveEdit: "Guardar cambios",
    labelTitle: "Título de la obra",
    placeholderTitle: "Ej. Dune: Parte Dos",
    labelYear: "Año de estreno",
    labelWatchedYear: "Año vista",
    labelDirector: "Director / Creador",
    placeholderDirector: "Ej. Denis Villeneuve",
    labelCategory: "Categoría",
    labelType: "Formato",
    labelRating: "Puntuación (1 a 5)",
    clearRating: "Quitar",
    labelNotes: "Nota escrita (opcional)",
    placeholderNotes: "Impresiones, escena favorita, comentario...",
    cancelBtn: "Cancelar",
    saveBtn: "Guardar título",
    toastNoExport: "No hay títulos para exportar",
    toastExported: "Exportados {n} títulos a CSV",
    toastExportedJson: "Respaldo JSON descargado ({n} títulos)",
    toastEmptyCsv: "El archivo CSV no contiene filas válidas",
    toastMissingTitleCol: "El CSV debe incluir una columna 'title' o 'título'",
    toastImportedCount: "Importados {n} títulos",
    toastUpdatedCsv: "Bitácora actualizada ({n} títulos)",
    toastMergedCsv: "Importación completa: {n} títulos nuevos",
    toastCsvError: "Error al procesar el archivo CSV",
    toastJsonError: "El archivo JSON no tiene un formato válido",
    confirmCsvReplace: "Se detectaron {n} títulos en el archivo.\n\nAceptar: REEMPLAZAR la bitácora actual.\nCancelar: FUSIONAR añadiendo títulos nuevos.",
    toastSampleLoaded: "Cargados {n} títulos de ejemplo",
    toastSampleAlready: "Los títulos de ejemplo ya están en la bitácora",
    toastNoCopy: "No hay títulos para copiar",
    toastCopiedList: "Copiados {n} títulos al portapapeles",
    toastCopyFailed: "No se pudo copiar la lista",
    toastCopyItemFailed: "No se pudo copiar",
    toastCopiedItem: "Copiado: {text}",
    toastUpdatedTitle: "Título actualizado",
    toastAddedTitle: "Nuevo título añadido",
    toastRatingSet: "Puntuación: {n} ★",
    toastRatingCleared: "Puntuación eliminada",
    toastDeleted: "Eliminado: \"{title}\"",
    toastRestored: "Restaurado: \"{title}\"",
    toastAlreadyEmpty: "La bitácora ya está vacía",
    confirmReset: "¿Vaciar toda la bitácora? Asegúrate de haber exportado un respaldo antes.",
    toastResetDone: "Bitácora vaciada"
  },
  en: {
    docTitle: "Movie & TV Watchlist Tracker | Bitácora de Cine y Series",
    linkGithub: "GitHub Folder",
    linkLinkedin: "LinkedIn",
    linkAuthorHome: "Author Page",
    eyebrow: "Personal watchlist · Movies & Series 2026",
    pageTitle: "Movie & TV Watchlist Tracker",
    subtitle: "Browse your collection of movies, series, and sagas in modern blue cards, filter by category or rating, and manage CSV & JSON backups.",
    statResults: "Results",
    statFormat: "Movies / Series",
    statRecent: "{span} Releases",
    searchPlaceholder: "Search title, director, year, or note... ( / )",
    searchAria: "Search title, director, year, or note",
    clearSearchAria: "Clear search",
    filtersBtn: "Filters",
    quickFavBtn: "★ 5★ Only",
    exportCsv: "Export CSV",
    importCsv: "Import CSV",
    exportJson: "JSON Backup",
    importJson: "Load JSON",
    copyList: "Copy list",
    addTitleBtn: "+ Add title",
    loadSampleBtn: "Load sample",
    typeAll: "All formats",
    typeMovie: "Movies only",
    typeSeries: "Series only",
    typeSaga: "Sagas only",
    ratingAll: "All ratings",
    rating4Up: "4 ★ and up",
    rating3Up: "3 ★ and up",
    ratingUnrated: "Unrated",
    noteAll: "With & without notes",
    noteOnly: "With notes only",
    sortRecent: "Added: newest first",
    sortYearDesc: "Release: newest first",
    sortYearAsc: "Release: oldest first",
    sortRatingDesc: "Rating: highest first",
    sortTitleAsc: "Title: A → Z",
    clearFilters: "Clear filters",
    resetData: "Clear log",
    emptyEmptyTitle: "Your log is empty",
    emptyEmptySub: "Import a CSV/JSON file, load sample titles, or add your first entry.",
    emptyFilteredTitle: "No matching titles found",
    emptyFilteredSub: "Try another search term, reset filters, or add a new title.",
    aboutHeading: "About Movie & TV Watchlist Tracker · Bitácora de Cine y Series",
    aboutBody: "A free, sign-up-free web tool to organize watched movies, TV series, and sagas by category, release year, 1-to-5 star ratings, and personal notes. All your data is stored privately in your browser using localStorage and can be exported or restored anytime in CSV or JSON format.",
    footerNote: "Automatic local saving in <code>localStorage</code> · Shortcuts: <code>/</code> search · <code>N</code> add title · Click any card to open the inspector.",
    inspectorBtn: "Inspector",
    copyBtn: "Copy",
    copiedBtn: "Copied ✓",
    editBtn: "Edit",
    deleteBtn: "Delete",
    undoBtn: "Undo",
    noteBtn: "✎ Note",
    directorFallback: "Director TBA",
    watchedLabel: "Watched",
    resultSingular: "result",
    resultPlural: "results",
    starAria: "{n} out of 5 stars",
    ratingAria: "Rating",
    inspectorDirector: "Director / Creator:",
    inspectorRelease: "Release year:",
    inspectorWatched: "Year watched:",
    inspectorAdded: "Added:",
    inspectorEdit: "Edit entry",
    inspectorCopy: "Copy title",
    modalAddTitle: "Add movie or series",
    modalEditTitle: "Edit title",
    modalSaveAdd: "Save title",
    modalSaveEdit: "Save changes",
    labelTitle: "Title",
    placeholderTitle: "e.g. Dune: Part Two",
    labelYear: "Release year",
    labelWatchedYear: "Year watched",
    labelDirector: "Director / Creator",
    placeholderDirector: "e.g. Denis Villeneuve",
    labelCategory: "Category",
    labelType: "Format",
    labelRating: "Rating (1 to 5)",
    clearRating: "Clear",
    labelNotes: "Written note (optional)",
    placeholderNotes: "Thoughts, favorite scene, review...",
    cancelBtn: "Cancel",
    saveBtn: "Save title",
    toastNoExport: "No titles to export",
    toastExported: "Exported {n} titles to CSV",
    toastExportedJson: "JSON backup downloaded ({n} titles)",
    toastEmptyCsv: "The CSV file has no valid rows",
    toastMissingTitleCol: "CSV must include a 'title' or 'título' column",
    toastImportedCount: "Imported {n} titles",
    toastUpdatedCsv: "Log updated ({n} titles)",
    toastMergedCsv: "Import complete: {n} new titles added",
    toastCsvError: "Error processing CSV file",
    toastJsonError: "Invalid JSON file format",
    confirmCsvReplace: "Found {n} titles in file.\n\nOK: REPLACE current log.\nCancel: MERGE and add new titles.",
    toastSampleLoaded: "Loaded {n} sample titles",
    toastSampleAlready: "Sample titles are already in your log",
    toastNoCopy: "No titles to copy",
    toastCopiedList: "Copied {n} titles to clipboard",
    toastCopyFailed: "Could not copy list",
    toastCopyItemFailed: "Could not copy",
    toastCopiedItem: "Copied: {text}",
    toastUpdatedTitle: "Title updated",
    toastAddedTitle: "New title added",
    toastRatingSet: "Rating: {n} ★",
    toastRatingCleared: "Rating cleared",
    toastDeleted: "Deleted: \"{title}\"",
    toastRestored: "Restored: \"{title}\"",
    toastAlreadyEmpty: "The log is already empty",
    confirmReset: "Clear the entire log? Make sure you exported a backup first.",
    toastResetDone: "Log cleared"
  }
};

const TYPE_LABELS = {
  "Película": { es: "Película", en: "Movie" },
  "Serie": { es: "Serie", en: "Series" },
  "Saga": { es: "Saga", en: "Saga" }
};

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === "en" || saved === "es") return saved;
  } catch (_) {}
  return "es";
}

let currentLang = loadLang();

function t(key, vars = {}) {
  const dict = I18N[currentLang] || I18N.es;
  let str = dict[key] ?? I18N.es[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  if (!found) return catId;
  return found[currentLang] || found.es;
}

function getTypeLabel(typeVal) {
  const mapped = TYPE_LABELS[typeVal];
  if (!mapped) return typeVal;
  return mapped[currentLang] || typeVal;
}

function clampRating(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return 0;
  return Math.min(5, Math.max(0, Math.round(num)));
}

function normalizeMovie(item, idx = 0) {
  return {
    id: String(item?.id || `mov-${idx + 1}`),
    title: String(item?.title || "Sin título").trim(),
    year: Number(item?.year) || 2026,
    watchedYear: Number(item?.watchedYear) || 2026,
    director: String(item?.director || "").trim(),
    type: String(item?.type || "Película").trim(),
    category: String(item?.category || "Cine de Culto y Drama").trim(),
    rating: clampRating(item?.rating),
    notes: String(item?.notes ?? "").trim(),
    dateAdded: String(item?.dateAdded || new Date().toISOString().slice(0, 10)).trim()
  };
}

function loadCatalog() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      const list = Array.isArray(parsed) ? parsed : parsed?.movies;
      if (Array.isArray(list)) {
        return list.map(normalizeMovie);
      }
    }
  } catch (err) {
    console.error("Error cargando localStorage:", err);
  }
  return [];
}

function saveCatalog(items = catalog) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch (err) {
    console.error("Error guardando localStorage:", err);
  }
}

let catalog = loadCatalog();
let activeCategory = "ALL";
let onlyFiveStars = false;
let editingId = null;
let inspectorId = null;
let draftRating = 0;
let openNotes = new Set();
let toastTimer = null;
let lastDeleted = null;

const els = {
  gridView: document.getElementById("gridView"),
  searchInput: document.getElementById("searchInput"),
  clearSearchBtn: document.getElementById("clearSearchBtn"),
  categoryTabs: document.getElementById("categoryTabs"),
  toggleFiltersBtn: document.getElementById("toggleFiltersBtn"),
  quickFavBtn: document.getElementById("quickFavBtn"),
  activeFiltersBadge: document.getElementById("activeFiltersBadge"),
  filtersDrawer: document.getElementById("filtersDrawer"),
  exportCsvBtn: document.getElementById("exportCsvBtn"),
  importCsvBtn: document.getElementById("importCsvBtn"),
  csvFileInput: document.getElementById("csvFileInput"),
  exportJsonBtn: document.getElementById("exportJsonBtn"),
  importJsonBtn: document.getElementById("importJsonBtn"),
  jsonFileInput: document.getElementById("jsonFileInput"),
  copyListBtn: document.getElementById("copyListBtn"),
  typeFilter: document.getElementById("typeFilter"),
  ratingFilter: document.getElementById("ratingFilter"),
  noteFilter: document.getElementById("noteFilter"),
  sortOrder: document.getElementById("sortOrder"),
  loadSampleBtn: document.getElementById("loadSampleBtn"),
  clearFiltersBtn: document.getElementById("clearFiltersBtn"),
  resetDataBtn: document.getElementById("resetDataBtn"),
  openAddModalBtn: document.getElementById("openAddModalBtn"),
  emptySampleBtn: document.getElementById("emptySampleBtn"),
  emptyImportBtn: document.getElementById("emptyImportBtn"),
  emptyAddBtn: document.getElementById("emptyAddBtn"),
  emptyTitle: document.getElementById("emptyTitle"),
  emptySub: document.getElementById("emptySub"),
  inspectorDrawer: document.getElementById("inspectorDrawer"),
  closeInspectorBtn: document.getElementById("closeInspectorBtn"),
  inspectorKind: document.getElementById("inspectorKind"),
  inspectorCategory: document.getElementById("inspectorCategory"),
  inspectorTitle: document.getElementById("inspectorTitle"),
  inspectorRating: document.getElementById("inspectorRating"),
  inspectorMeta: document.getElementById("inspectorMeta"),
  inspectorNotes: document.getElementById("inspectorNotes"),
  inspectorActions: document.getElementById("inspectorActions"),
  addModal: document.getElementById("addModal"),
  modalTitle: document.getElementById("modalTitle"),
  submitMovieBtn: document.getElementById("submitMovieBtn"),
  closeAddModalBtn: document.getElementById("closeAddModalBtn"),
  cancelAddBtn: document.getElementById("cancelAddBtn"),
  movieForm: document.getElementById("movieForm"),
  editMovieId: document.getElementById("editMovieId"),
  inputTitle: document.getElementById("inputTitle"),
  inputYear: document.getElementById("inputYear"),
  inputWatchedYear: document.getElementById("inputWatchedYear"),
  inputDirector: document.getElementById("inputDirector"),
  inputCategory: document.getElementById("inputCategory"),
  inputType: document.getElementById("inputType"),
  ratingPicker: document.getElementById("ratingPicker"),
  clearRatingBtn: document.getElementById("clearRatingBtn"),
  inputNotes: document.getElementById("inputNotes"),
  resultCount: document.getElementById("resultCount"),
  emptyState: document.getElementById("emptyState"),
  statTotal: document.getElementById("statTotal"),
  statFormat: document.getElementById("statFormat"),
  statRecent: document.getElementById("statRecent"),
  toast: document.getElementById("toast"),
  toastText: document.getElementById("toastText"),
  toastUndoBtn: document.getElementById("toastUndoBtn")
};

function applyLanguage(lang) {
  currentLang = lang === "en" ? "en" : "es";
  document.documentElement.lang = currentLang;
  document.title = t("docTitle");

  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch (_) {}

  document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
    const active = btn.dataset.lang === currentLang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  const recentSpan = getRecentRangeLabel();
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    el.textContent = key === "statRecent" ? t(key, { span: recentSpan }) : t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  els.searchInput.placeholder = t("searchPlaceholder");
  els.searchInput.setAttribute("aria-label", t("searchAria"));
  els.clearSearchBtn.setAttribute("aria-label", t("clearSearchAria"));
  els.inputTitle.placeholder = t("placeholderTitle");
  els.inputDirector.placeholder = t("placeholderDirector");
  els.inputNotes.placeholder = t("placeholderNotes");

  [...els.inputCategory.options].forEach((opt) => {
    opt.textContent = getCategoryLabel(opt.value);
  });
  [...els.inputType.options].forEach((opt) => {
    opt.textContent = getTypeLabel(opt.value);
  });

  if (!els.addModal.hidden) {
    els.modalTitle.textContent = editingId ? t("modalEditTitle") : t("modalAddTitle");
    els.submitMovieBtn.textContent = editingId ? t("modalSaveEdit") : t("modalSaveAdd");
  }

  render();
  if (!els.inspectorDrawer.hidden && inspectorId) {
    openInspector(inspectorId);
  }
}

function normalizeForCompare(str = "") {
  return String(str).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

function escapeHtml(text = "") {
  const div = document.createElement("div");
  div.textContent = String(text);
  return div.innerHTML;
}

function showToast(message, { canUndo = false } = {}) {
  if (!els.toast) return;
  els.toastText.textContent = message;
  els.toastUndoBtn.hidden = !canUndo;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
    els.toastUndoBtn.hidden = true;
    lastDeleted = null;
  }, canUndo ? 4500 : 2500);
}

function renderStarsHtml(rating, movieId = null) {
  const safeRating = clampRating(rating);
  const idAttr = movieId !== null ? `data-rate-id="${escapeHtml(movieId)}"` : "";
  return [1, 2, 3, 4, 5]
    .map((star) => {
      const filled = star <= safeRating ? "is-filled" : "";
      return `<button type="button" class="star-btn ${filled}" ${idAttr} data-star-value="${star}" aria-label="${escapeHtml(t("starAria", { n: star }))}">★</button>`;
    })
    .join("");
}

function syncDraftRatingPicker() {
  for (const btn of els.ratingPicker.querySelectorAll("[data-rating-value]")) {
    const val = Number(btn.dataset.ratingValue);
    btn.classList.toggle("is-filled", val <= draftRating);
  }
}

function updateActiveFiltersBadge() {
  let count = 0;
  if (els.typeFilter.value !== "ALL") count++;
  if (els.ratingFilter.value !== "ALL") count++;
  if (els.noteFilter.value !== "ALL") count++;
  if (els.sortOrder.value !== "recent") count++;
  if (onlyFiveStars) count++;
  els.activeFiltersBadge.textContent = String(count);
  els.activeFiltersBadge.hidden = count === 0;
  els.quickFavBtn.classList.toggle("is-active", onlyFiveStars);
  els.quickFavBtn.setAttribute("aria-pressed", String(onlyFiveStars));
}

function renderCategoryTabs() {
  els.categoryTabs.innerHTML = CATEGORIES.map((cat) => {
    const count = cat.id === "ALL"
      ? catalog.length
      : catalog.filter((m) => m.category === cat.id).length;
    const active = activeCategory === cat.id ? "is-active" : "";
    return `
      <button type="button" class="tab-btn ${active}" data-category="${escapeHtml(cat.id)}">
        <span>${escapeHtml(getCategoryLabel(cat.id))}</span>
        <span class="tab-badge">${count}</span>
      </button>
    `;
  }).join("");
}

function getFilteredAndSorted() {
  const query = normalizeForCompare(els.searchInput.value.trim());
  const typeVal = els.typeFilter.value;
  const ratingVal = els.ratingFilter.value;
  const noteVal = els.noteFilter.value;
  const order = els.sortOrder.value;
  const locale = currentLang === "en" ? "en" : "es";

  const list = catalog.filter((item) => {
    if (activeCategory !== "ALL" && item.category !== activeCategory) return false;
    if (typeVal !== "ALL" && item.type !== typeVal) return false;
    if (onlyFiveStars && clampRating(item.rating) !== 5) return false;
    if (noteVal === "WITH_NOTE" && !(item.notes && item.notes.trim())) return false;

    if (ratingVal !== "ALL") {
      const minRating = Number(ratingVal);
      const itemRating = clampRating(item.rating);
      if (minRating === 0 && itemRating !== 0) return false;
      if (minRating > 0 && itemRating < minRating) return false;
    }

    if (!query) return true;
    const haystack = normalizeForCompare(
      `${item.title} ${item.director} ${item.year} ${item.category} ${getCategoryLabel(item.category)} ${item.type} ${getTypeLabel(item.type)} ${item.notes}`
    );
    return haystack.includes(query);
  });

  const sorted = [...list];
  if (order === "year-desc") {
    sorted.sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title, locale));
  } else if (order === "year-asc") {
    sorted.sort((a, b) => (a.year || 0) - (b.year || 0) || a.title.localeCompare(b.title, locale));
  } else if (order === "rating-desc") {
    sorted.sort((a, b) => clampRating(b.rating) - clampRating(a.rating) || (b.year || 0) - (a.year || 0));
  } else if (order === "title-asc") {
    sorted.sort((a, b) => a.title.localeCompare(b.title, locale, { sensitivity: "base" }));
  } else {
    sorted.reverse();
  }
  return sorted;
}

function getRecentRangeBounds() {
  const endYear = new Date().getFullYear();
  const startYear = endYear - 1;
  const shortEnd = String(endYear).slice(-2);
  return {
    startYear,
    endYear,
    label: `${startYear}–${shortEnd}`
  };
}

function getRecentRangeLabel() {
  return getRecentRangeBounds().label;
}

function updateStats(list) {
  const { startYear } = getRecentRangeBounds();
  const moviesCount = catalog.filter((m) => m.type === "Película").length;
  const seriesCount = catalog.filter((m) => m.type === "Serie").length;
  const recentCount = catalog.filter((m) => Number(m.year) >= startYear).length;

  els.statTotal.textContent = String(list.length);
  els.statFormat.textContent = `${moviesCount} / ${seriesCount}`;
  els.statRecent.textContent = String(recentCount);
  const label = list.length === 1 ? t("resultSingular") : t("resultPlural");
  els.resultCount.textContent = `${list.length} ${label}`;
}

function renderRowActions(item) {
  const safeId = escapeHtml(item.id);
  return `
    <div class="row-actions">
      <button type="button" class="open-btn" data-inspect-id="${safeId}">${escapeHtml(t("inspectorBtn"))}</button>
      <button type="button" class="copy-btn" data-copy-title="${escapeHtml(item.title)}" data-copy-year="${escapeHtml(item.year)}">${escapeHtml(t("copyBtn"))}</button>
      <button type="button" class="edit-btn" data-edit-id="${safeId}">${escapeHtml(t("editBtn"))}</button>
      <button type="button" class="delete-btn" data-delete-id="${safeId}">${escapeHtml(t("deleteBtn"))}</button>
    </div>
  `;
}

function renderGrid(list) {
  els.gridView.innerHTML = list.map((item) => {
    const isTop = clampRating(item.rating) === 5;
    const hasNote = Boolean(item.notes && item.notes.trim());
    const isNoteOpen = hasNote && openNotes.has(item.id);
    const noteTriggerHtml = hasNote
      ? `<button type="button" class="note-trigger ${isNoteOpen ? "is-open" : ""}" data-toggle-note="${escapeHtml(item.id)}" aria-expanded="${isNoteOpen}">${escapeHtml(t("noteBtn"))}</button>`
      : "";
    const noteBoxHtml = isNoteOpen
      ? `<div class="card-note-box">${escapeHtml(item.notes)}</div>`
      : "";

    return `
      <article class="entry-card ${isTop ? "is-top-rated" : ""}" data-card-id="${escapeHtml(item.id)}">
        <div>
          <div class="card-top">
            <span class="cat-badge">${escapeHtml(getCategoryLabel(item.category))}</span>
            <div class="meta-pills">
              <span class="year-pill">${escapeHtml(item.year)}</span>
              ${item.type !== "Película" ? `<span class="type-pill">${escapeHtml(getTypeLabel(item.type))}</span>` : ""}
            </div>
          </div>
          <h2 class="card-title">${escapeHtml(item.title)}</h2>
          <p class="card-director">${escapeHtml(item.director || t("directorFallback"))}</p>
          <div class="card-meta-row">
            <span class="card-meta">${escapeHtml(t("watchedLabel"))} ${escapeHtml(item.watchedYear)}</span>
            <div class="rating-bar" aria-label="${escapeHtml(t("ratingAria"))}">${renderStarsHtml(item.rating, item.id)}</div>
            ${noteTriggerHtml}
          </div>
          ${noteBoxHtml}
        </div>
        <div class="card-footer">
          ${renderRowActions(item)}
        </div>
      </article>
    `;
  }).join("");
}

function render() {
  updateActiveFiltersBadge();
  renderCategoryTabs();
  const list = getFilteredAndSorted();
  updateStats(list);

  if (list.length === 0) {
    els.gridView.innerHTML = "";
    els.emptyState.hidden = false;
    if (catalog.length === 0) {
      els.emptyTitle.textContent = t("emptyEmptyTitle");
      els.emptySub.textContent = t("emptyEmptySub");
    } else {
      els.emptyTitle.textContent = t("emptyFilteredTitle");
      els.emptySub.textContent = t("emptyFilteredSub");
    }
    return;
  }

  els.emptyState.hidden = true;
  renderGrid(list);
}

/* --- Inspector lateral --- */
function openInspector(id) {
  const item = catalog.find((m) => m.id === id);
  if (!item) return;
  inspectorId = id;

  els.inspectorKind.textContent = `${getTypeLabel(item.type)} · ${item.year}`;
  els.inspectorCategory.textContent = getCategoryLabel(item.category);
  els.inspectorTitle.textContent = item.title;
  els.inspectorRating.innerHTML = renderStarsHtml(item.rating, item.id);
  els.inspectorMeta.innerHTML = `
    <div><strong>${escapeHtml(t("inspectorDirector"))}</strong> ${escapeHtml(item.director || t("directorFallback"))}</div>
    <div><strong>${escapeHtml(t("inspectorRelease"))}</strong> ${escapeHtml(item.year)}</div>
    <div><strong>${escapeHtml(t("inspectorWatched"))}</strong> ${escapeHtml(item.watchedYear)}</div>
    <div><strong>${escapeHtml(t("inspectorAdded"))}</strong> ${escapeHtml(item.dateAdded)}</div>
  `;

  const noteText = (item.notes || "").trim();
  els.inspectorNotes.textContent = noteText;
  els.inspectorNotes.hidden = !noteText;

  els.inspectorActions.innerHTML = `
    <button type="button" class="primary-btn" data-edit-id="${escapeHtml(item.id)}">${escapeHtml(t("inspectorEdit"))}</button>
    <button type="button" class="copy-btn" data-copy-title="${escapeHtml(item.title)}" data-copy-year="${escapeHtml(item.year)}">${escapeHtml(t("inspectorCopy"))}</button>
    <button type="button" class="delete-btn" data-delete-id="${escapeHtml(item.id)}">${escapeHtml(t("deleteBtn"))}</button>
  `;

  els.inspectorDrawer.hidden = false;
}

function closeInspector() {
  inspectorId = null;
  els.inspectorDrawer.hidden = true;
}

/* --- Modal Añadir / Editar --- */
function openModal(id = null) {
  editingId = id;
  els.movieForm.reset();

  if (id) {
    const item = catalog.find((m) => m.id === id);
    if (!item) return;
    els.modalTitle.textContent = t("modalEditTitle");
    els.submitMovieBtn.textContent = t("modalSaveEdit");
    els.editMovieId.value = item.id;
    els.inputTitle.value = item.title;
    els.inputYear.value = item.year;
    els.inputWatchedYear.value = item.watchedYear || 2026;
    els.inputDirector.value = item.director || "";
    els.inputCategory.value = item.category;
    els.inputType.value = item.type || "Película";
    els.inputNotes.value = item.notes || "";
    draftRating = clampRating(item.rating);
  } else {
    els.modalTitle.textContent = t("modalAddTitle");
    els.submitMovieBtn.textContent = t("modalSaveAdd");
    els.editMovieId.value = "";
    els.inputYear.value = "2026";
    els.inputWatchedYear.value = "2026";
    els.inputCategory.value = activeCategory !== "ALL" ? activeCategory : "Cine de Culto y Drama";
    els.inputType.value = "Película";
    draftRating = 0;
  }

  syncDraftRatingPicker();
  els.addModal.hidden = false;
  els.inputTitle.focus();
}

function closeModal() {
  editingId = null;
  draftRating = 0;
  els.addModal.hidden = true;
}

/* --- Cargar ejemplos --- */
function loadSampleData() {
  const existingIds = new Set(catalog.map((m) => m.id));
  const existingKeys = new Set(catalog.map((m) => `${normalizeForCompare(m.title)}|${m.year}`));
  let added = 0;

  for (const raw of SAMPLE_MOVIES) {
    const item = normalizeMovie(raw);
    const key = `${normalizeForCompare(item.title)}|${item.year}`;
    if (!existingIds.has(item.id) && !existingKeys.has(key)) {
      catalog.push(item);
      existingIds.add(item.id);
      existingKeys.add(key);
      added++;
    }
  }

  if (added === 0) {
    showToast(t("toastSampleAlready"));
    return;
  }

  saveCatalog();
  render();
  showToast(t("toastSampleLoaded", { n: added }));
}

/* --- Exportar / Importar JSON --- */
function exportToJson() {
  if (catalog.length === 0) {
    showToast(t("toastNoExport"));
    return;
  }
  const payload = {
    app: "BitacoraCinematografica",
    version: 1,
    exportedAt: new Date().toISOString(),
    movies: catalog
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `Bitacora_Cine_Backup_${stamp}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(t("toastExportedJson", { n: catalog.length }));
}

function mergeOrReplaceImported(imported) {
  if (catalog.length === 0) {
    catalog = imported;
    openNotes.clear();
    saveCatalog();
    render();
    showToast(t("toastImportedCount", { n: catalog.length }));
    return;
  }

  const replaceAll = window.confirm(t("confirmCsvReplace", { n: imported.length }));
  if (replaceAll) {
    catalog = imported;
    openNotes.clear();
    saveCatalog();
    render();
    showToast(t("toastUpdatedCsv", { n: catalog.length }));
  } else {
    const existingIds = new Set(catalog.map((m) => m.id));
    const existingTitles = new Set(catalog.map((m) => `${normalizeForCompare(m.title)}|${m.year}`));
    let added = 0;
    for (const item of imported) {
      const tKey = `${normalizeForCompare(item.title)}|${item.year}`;
      if (!existingIds.has(item.id) && !existingTitles.has(tKey)) {
        catalog.push(item);
        existingIds.add(item.id);
        existingTitles.add(tKey);
        added++;
      }
    }
    saveCatalog();
    render();
    showToast(t("toastMergedCsv", { n: added }));
  }
}

function importFromJsonText(text) {
  try {
    const parsed = JSON.parse(text);
    const list = Array.isArray(parsed) ? parsed : parsed?.movies;
    if (!Array.isArray(list) || list.length === 0) {
      showToast(t("toastJsonError"));
      return;
    }
    const imported = list.map((item, idx) =>
      normalizeMovie({ ...item, id: item?.id || `json-${Date.now()}-${idx + 1}` }, idx)
    );
    mergeOrReplaceImported(imported);
  } catch (err) {
    console.error(err);
    showToast(t("toastJsonError"));
  }
}

/* --- Exportar / Importar CSV --- */
function escapeCsvCell(value) {
  const str = String(value ?? "");
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

function exportToCsv() {
  if (catalog.length === 0) {
    showToast(t("toastNoExport"));
    return;
  }
  const headers = ["id", "title", "year", "watchedYear", "director", "type", "category", "rating", "notes", "dateAdded"];
  const rows = [
    headers.join(","),
    ...catalog.map((item) => headers.map((key) => escapeCsvCell(item[key])).join(","))
  ];
  const csvContent = "\uFEFF" + rows.join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `Peliculas_Vistas_${stamp}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast(t("toastExported", { n: catalog.length }));
}

function parseCsvRows(text) {
  const clean = text.replace(/^\uFEFF/, "");
  const rows = [];
  let row = [];
  let cell = "";
  let inQuotes = false;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    const next = clean[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        cell += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        cell += ch;
      }
    } else {
      if (ch === '"') {
        inQuotes = true;
      } else if (ch === ",") {
        row.push(cell);
        cell = "";
      } else if (ch === "\r" && next === "\n") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
        i++;
      } else if (ch === "\n" || ch === "\r") {
        row.push(cell);
        rows.push(row);
        row = [];
        cell = "";
      } else {
        cell += ch;
      }
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ""));
}

function importFromCsvText(text) {
  try {
    const rows = parseCsvRows(text);
    if (rows.length < 2) {
      showToast(t("toastEmptyCsv"));
      return;
    }

    const headers = rows[0].map((h) => normalizeForCompare(h.trim()));
    const colIndex = (aliases) => headers.findIndex((h) => aliases.includes(h));

    const idxId = colIndex(["id"]);
    const idxTitle = colIndex(["title", "titulo", "nombre", "obra"]);
    const idxYear = colIndex(["year", "ano", "estreno"]);
    const idxWatched = colIndex(["watchedyear", "anovista", "vista"]);
    const idxDirector = colIndex(["director", "creador"]);
    const idxType = colIndex(["type", "tipo", "formato"]);
    const idxCategory = colIndex(["category", "categoria", "genero"]);
    const idxRating = colIndex(["rating", "puntuacion", "estrellas", "calificacion"]);
    const idxNotes = colIndex(["notes", "nota", "notas", "comentario"]);
    const idxDate = colIndex(["dateadded", "fecha"]);

    if (idxTitle === -1) {
      showToast(t("toastMissingTitleCol"));
      return;
    }

    const imported = rows.slice(1).map((cols, idx) => normalizeMovie({
      id: idxId !== -1 && cols[idxId] ? cols[idxId] : `csv-${Date.now()}-${idx + 1}`,
      title: cols[idxTitle] || "Sin título",
      year: idxYear !== -1 ? cols[idxYear] : 2026,
      watchedYear: idxWatched !== -1 ? cols[idxWatched] : 2026,
      director: idxDirector !== -1 ? cols[idxDirector] : "",
      type: idxType !== -1 && cols[idxType] ? cols[idxType] : "Película",
      category: idxCategory !== -1 && cols[idxCategory] ? cols[idxCategory] : "Cine de Culto y Drama",
      rating: idxRating !== -1 ? cols[idxRating] : 0,
      notes: idxNotes !== -1 ? cols[idxNotes] : "",
      dateAdded: idxDate !== -1 && cols[idxDate] ? cols[idxDate] : new Date().toISOString().slice(0, 10)
    }, idx));

    mergeOrReplaceImported(imported);
  } catch (err) {
    console.error(err);
    showToast(t("toastCsvError"));
  }
}

/* --- Eventos --- */
document.querySelectorAll(".lang-btn[data-lang]").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
});

els.quickFavBtn.addEventListener("click", () => {
  onlyFiveStars = !onlyFiveStars;
  render();
});

els.ratingPicker.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-rating-value]");
  if (!btn) return;
  const clicked = Number(btn.dataset.ratingValue);
  draftRating = draftRating === clicked ? 0 : clicked;
  syncDraftRatingPicker();
});

els.clearRatingBtn.addEventListener("click", () => {
  draftRating = 0;
  syncDraftRatingPicker();
});

els.toggleFiltersBtn.addEventListener("click", () => {
  const isOpen = !els.filtersDrawer.hidden;
  els.filtersDrawer.hidden = isOpen;
  els.toggleFiltersBtn.setAttribute("aria-expanded", String(!isOpen));
});

els.exportCsvBtn.addEventListener("click", exportToCsv);
els.exportJsonBtn.addEventListener("click", exportToJson);

const triggerCsvImport = () => {
  els.csvFileInput.value = "";
  els.csvFileInput.click();
};

const triggerJsonImport = () => {
  els.jsonFileInput.value = "";
  els.jsonFileInput.click();
};

els.importCsvBtn.addEventListener("click", triggerCsvImport);
els.emptyImportBtn.addEventListener("click", triggerCsvImport);
els.importJsonBtn.addEventListener("click", triggerJsonImport);
els.loadSampleBtn.addEventListener("click", loadSampleData);
els.emptySampleBtn.addEventListener("click", loadSampleData);
els.emptyAddBtn.addEventListener("click", () => openModal(null));

els.csvFileInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  importFromCsvText(await file.text());
});

els.jsonFileInput.addEventListener("change", async (event) => {
  const file = event.target.files?.[0];
  if (!file) return;
  importFromJsonText(await file.text());
});

els.toastUndoBtn.addEventListener("click", () => {
  if (!lastDeleted) return;
  const { item, index } = lastDeleted;
  catalog.splice(Math.min(index, catalog.length), 0, item);
  lastDeleted = null;
  saveCatalog();
  render();
  showToast(t("toastRestored", { title: item.title }));
});

els.copyListBtn.addEventListener("click", async () => {
  const list = getFilteredAndSorted();
  if (list.length === 0) {
    showToast(t("toastNoCopy"));
    return;
  }
  const lines = list.map((m, i) => {
    const stars = clampRating(m.rating) > 0 ? ` [${"★".repeat(clampRating(m.rating))}]` : "";
    return `${i + 1}. ${m.title} (${m.year}) — ${m.director || "N/A"}${stars}`;
  });
  try {
    await navigator.clipboard.writeText(lines.join("\n"));
    showToast(t("toastCopiedList", { n: list.length }));
  } catch {
    showToast(t("toastCopyFailed"));
  }
});

els.openAddModalBtn.addEventListener("click", () => openModal(null));
els.closeAddModalBtn.addEventListener("click", closeModal);
els.cancelAddBtn.addEventListener("click", closeModal);
els.closeInspectorBtn.addEventListener("click", closeInspector);

els.addModal.addEventListener("click", (event) => {
  if (event.target === els.addModal) closeModal();
});

els.inspectorDrawer.addEventListener("click", (event) => {
  if (event.target === els.inspectorDrawer) {
    closeInspector();
  }
});

els.movieForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = els.inputTitle.value.trim();
  if (!title) return;

  const year = Number(els.inputYear.value) || 2026;
  const watchedYear = Number(els.inputWatchedYear.value) || 2026;
  const director = els.inputDirector.value.trim();
  const category = els.inputCategory.value;
  const type = els.inputType.value;
  const notes = els.inputNotes.value.trim();
  const rating = clampRating(draftRating);

  if (editingId) {
    const idx = catalog.findIndex((m) => m.id === editingId);
    if (idx !== -1) {
      catalog[idx] = { ...catalog[idx], title, year, watchedYear, director, category, type, rating, notes };
      saveCatalog();
      render();
      if (inspectorId === editingId) openInspector(editingId);
      showToast(t("toastUpdatedTitle"));
    }
  } else {
    const newItem = normalizeMovie({
      id: `mov-${Date.now()}`,
      title,
      year,
      watchedYear,
      director,
      type,
      category,
      rating,
      notes,
      dateAdded: new Date().toISOString().slice(0, 10)
    });
    catalog.push(newItem);
    saveCatalog();
    render();
    showToast(t("toastAddedTitle"));
  }

  closeModal();
});

document.addEventListener("click", async (event) => {
  const noteBtn = event.target.closest("[data-toggle-note]");
  if (noteBtn) {
    event.stopPropagation();
    const id = noteBtn.dataset.toggleNote;
    if (openNotes.has(id)) openNotes.delete(id);
    else openNotes.add(id);
    render();
    return;
  }

  const starBtn = event.target.closest("[data-rate-id][data-star-value]");
  if (starBtn) {
    event.stopPropagation();
    const id = starBtn.dataset.rateId;
    const val = clampRating(starBtn.dataset.starValue);
    const item = catalog.find((m) => m.id === id);
    if (!item) return;

    item.rating = clampRating(item.rating) === val ? 0 : val;
    saveCatalog();
    render();
    if (inspectorId === id) openInspector(id);
    showToast(item.rating ? t("toastRatingSet", { n: item.rating }) : t("toastRatingCleared"));
    return;
  }

  const inspectBtn = event.target.closest("[data-inspect-id]");
  if (inspectBtn) {
    event.stopPropagation();
    openInspector(inspectBtn.dataset.inspectId);
    return;
  }

  const editBtn = event.target.closest("[data-edit-id]");
  if (editBtn) {
    event.stopPropagation();
    openModal(editBtn.dataset.editId);
    return;
  }

  const deleteBtn = event.target.closest("[data-delete-id]");
  if (deleteBtn) {
    event.stopPropagation();
    const id = deleteBtn.dataset.deleteId;
    const index = catalog.findIndex((m) => m.id === id);
    if (index === -1) return;
    const target = catalog[index];

    lastDeleted = { item: target, index };
    catalog.splice(index, 1);
    openNotes.delete(id);
    if (inspectorId === id) closeInspector();
    saveCatalog();
    render();
    showToast(t("toastDeleted", { title: target.title }), { canUndo: true });
    return;
  }

  const copyBtn = event.target.closest("[data-copy-title]");
  if (copyBtn) {
    event.stopPropagation();
    const text = `${copyBtn.dataset.copyTitle} (${copyBtn.dataset.copyYear})`;
    try {
      await navigator.clipboard.writeText(text);
      const prev = copyBtn.textContent;
      copyBtn.textContent = t("copiedBtn");
      copyBtn.classList.add("is-copied");
      setTimeout(() => {
        copyBtn.textContent = prev;
        copyBtn.classList.remove("is-copied");
      }, 1300);
      showToast(t("toastCopiedItem", { text }));
    } catch {
      showToast(t("toastCopyItemFailed"));
    }
    return;
  }

  const card = event.target.closest("[data-card-id]");
  if (card && !event.target.closest("a, button")) {
    openInspector(card.dataset.cardId);
  }
});

document.addEventListener("keydown", (event) => {
  const tag = document.activeElement?.tagName;
  const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

  if (event.key === "Escape") {
    if (!els.addModal.hidden) closeModal();
    else if (!els.inspectorDrawer.hidden) closeInspector();
    return;
  }

  if (isTyping || event.ctrlKey || event.metaKey || event.altKey) return;

  if (event.key === "/") {
    event.preventDefault();
    els.searchInput.focus();
  } else if (event.key.toLowerCase() === "n" && els.addModal.hidden) {
    event.preventDefault();
    openModal(null);
  }
});

els.categoryTabs.addEventListener("click", (event) => {
  const btn = event.target.closest("[data-category]");
  if (!btn) return;
  activeCategory = btn.dataset.category;
  render();
});

els.searchInput.addEventListener("input", () => {
  els.clearSearchBtn.hidden = els.searchInput.value.length === 0;
  render();
});

els.clearSearchBtn.addEventListener("click", () => {
  els.searchInput.value = "";
  els.clearSearchBtn.hidden = true;
  els.searchInput.focus();
  render();
});

els.typeFilter.addEventListener("change", render);
els.ratingFilter.addEventListener("change", render);
els.noteFilter.addEventListener("change", render);
els.sortOrder.addEventListener("change", render);

els.clearFiltersBtn.addEventListener("click", () => {
  els.searchInput.value = "";
  els.clearSearchBtn.hidden = true;
  els.typeFilter.value = "ALL";
  els.ratingFilter.value = "ALL";
  els.noteFilter.value = "ALL";
  els.sortOrder.value = "recent";
  onlyFiveStars = false;
  activeCategory = "ALL";
  render();
});

els.resetDataBtn.addEventListener("click", () => {
  if (catalog.length === 0) {
    showToast(t("toastAlreadyEmpty"));
    return;
  }
  if (!window.confirm(t("confirmReset"))) return;
  catalog = [];
  openNotes.clear();
  closeInspector();
  saveCatalog();
  render();
  showToast(t("toastResetDone"));
});

applyLanguage(currentLang);
