/**
 * Conector para Faith Comes By Hearing (FCBH) - Bible Brain API v4 (https://4.dbt.io)
 * Substitui os motores locais anteriores (Piper TTS / Web Speech) por streaming de áudio bíblico real.
 */
(function (global) {
  'use strict';

  const API_BASE = 'https://4.dbt.io/api';
  const STORAGE_KEY = 'fcbh_api_key';
  const STORAGE_FILESET = 'fcbh_fileset_id';
  const DEFAULT_FILESET = 'PORNLHN1DA'; // Português (pode ser alterado pelo usuário)

  let currentAudio = null;

  // Mapeamento básico de nomes em português para códigos USFM da Bible Brain API
  const BOOK_TO_USFM = {
    'genesis': 'GEN', 'gênesis': 'GEN', 'exodo': 'EXO', 'êxodo': 'EXO', 'levitico': 'LEV', 'levítico': 'LEV',
    'numeros': 'NUM', 'números': 'NUM', 'deuteronomio': 'DEU', 'deuteronômio': 'DEU', 'josue': 'JOS', 'josué': 'JOS',
    'juizes': 'JDG', 'juízes': 'JDG', 'rute': 'RUT', '1 samuel': '1SA', '2 samuel': '2SA',
    '1 reis': '1KI', '2 reis': '2KI', '1 cronicas': '1CH', '1 crônicas': '1CH', '2 cronicas': '2CH', '2 crônicas': '2CH',
    'esdras': 'EZR', 'neemias': 'NEH', 'ester': 'EST', 'jo': 'JOB', 'jó': 'JOB',
    'salmos': 'PSA', 'salmo': 'PSA', 'proverbios': 'PRO', 'provérbios': 'PRO', 'eclesiastes': 'ECC',
    'canticos': 'SNG', 'cânticos': 'SNG', 'cantares': 'SNG', 'isaias': 'ISA', 'isaías': 'ISA',
    'jeremias': 'JER', 'lamentacoes': 'LAM', 'lamentações': 'LAM', 'ezequiel': 'EZK', 'daniel': 'DAN',
    'oseias': 'HOS', 'oséias': 'HOS', 'joel': 'JOL', 'amos': 'AMO', 'amós': 'AMO', 'obadias': 'OBA',
    'jonas': 'JON', 'miqueias': 'MIC', 'miquéias': 'MIC', 'naum': 'NAM', 'habacuque': 'HAB',
    'sofonias': 'ZEP', 'ageu': 'HAG', 'zacarias': 'ZEC', 'malaquias': 'MAL',
    'mateus': 'MAT', 'marcos': 'MRK', 'lucas': 'LUK', 'joao': 'JHN', 'joão': 'JHN',
    'atos': 'ACT', 'romanos': 'ROM', '1 corintios': '1CO', '1 coríntios': '1CO',
    '2 corintios': '2CO', '2 coríntios': '2CO', 'galatas': 'GAL', 'gálatas': 'GAL',
    'efesios': 'EPH', 'efésios': 'EPH', 'filipenses': 'PHP', 'colossenses': 'COL',
    '1 tessalonicenses': '1TH', '2 tessalonicenses': '2TH', '1 timoteo': '1TI', '1 timóteo': '1TI',
    '2 timoteo': '2TI', '2 timóteo': '2TI', 'tito': 'TIT', 'filemom': 'PHM', 'filemon': 'PHM',
    'hebreus': 'HEB', 'tiago': 'JAS', '1 pedro': '1PE', '2 pedro': '2PE',
    '1 joao': '1JN', '1 joão': '1JN', '2 joao': '2JN', '2 joão': '2JN', '3 joao': '3JN', '3 joão': '3JN',
    'judas': 'JUD', 'apocalipse': 'REV'
  };

  function getApiKey() {
    return (localStorage.getItem(STORAGE_KEY) || '').trim();
  }

  function setApiKey(key) {
    if (key && typeof key === 'string') {
      localStorage.setItem(STORAGE_KEY, key.trim());
    }
  }

  function getFilesetId() {
    return (localStorage.getItem(STORAGE_FILESET) || DEFAULT_FILESET).trim();
  }

  function setFilesetId(id) {
    if (id && typeof id === 'string') {
      localStorage.setItem(STORAGE_FILESET, id.trim());
    }
  }

  function resolveBookCode(bookName) {
    if (!bookName) return 'GEN';
    const norm = String(bookName).toLowerCase().trim();
    if (BOOK_TO_USFM[norm]) return BOOK_TO_USFM[norm];
    if (/^[A-Z0-9]{3}$/.test(bookName.trim())) return bookName.trim();
    return 'GEN';
  }

  function stop() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
        currentAudio.src = '';
      } catch (_) {}
      currentAudio = null;
    }
  }

  function pause() {
    if (currentAudio && !currentAudio.paused) {
      currentAudio.pause();
    }
  }

  function resume() {
    if (currentAudio && currentAudio.paused) {
      return currentAudio.play();
    }
    return Promise.resolve();
  }

  async function fetchChapterAudioUrl(bookName, chapter) {
    let apiKey = getApiKey();
    if (!apiKey) {
      const input = global.prompt(
        'Informe sua API Key gratuita da Bible Brain (Faith Comes By Hearing - https://4.dbt.io):'
      );
      if (!input || !input.trim()) {
        throw new Error('API Key da Bible Brain (FCBH) não configurada.');
      }
      apiKey = input.trim();
      setApiKey(apiKey);
    }

    const usfm = resolveBookCode(bookName);
    const filesetId = getFilesetId();
    const url = `${API_BASE}/bibles/filesets/${encodeURIComponent(filesetId)}/${encodeURIComponent(usfm)}/${encodeURIComponent(chapter)}?v=4&key=${encodeURIComponent(apiKey)}`;

    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`Erro ao consultar Bible Brain API (${res.status})`);
    }
    const json = await res.json();
    const item = Array.isArray(json.data) ? json.data[0] : null;
    if (!item || !item.path) {
      throw new Error('Áudio não encontrado para este capítulo na Bible Brain API.');
    }
    return item.path;
  }

  async function playChapter(bookName, chapter, callbacks = {}) {
    stop();
    const audioUrl = await fetchChapterAudioUrl(bookName, chapter);
    const audio = new Audio(audioUrl);
    currentAudio = audio;

    if (typeof callbacks.onPlay === 'function') {
      audio.addEventListener('play', callbacks.onPlay);
    }
    if (typeof callbacks.onEnded === 'function') {
      audio.addEventListener('ended', callbacks.onEnded);
    }
    if (typeof callbacks.onError === 'function') {
      audio.addEventListener('error', callbacks.onError);
    }

    await audio.play();
    return audio;
  }

  global.FCBH_AUDIO = {
    API_BASE,
    getApiKey,
    setApiKey,
    getFilesetId,
    setFilesetId,
    resolveBookCode,
    playChapter,
    pause,
    resume,
    stop
  };
})(window);
