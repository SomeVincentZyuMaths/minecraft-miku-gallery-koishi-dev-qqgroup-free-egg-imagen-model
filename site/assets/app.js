(() => {
  'use strict';

  const PERSPECTIVE = { first: '第一人称', second: '第二人称', third: '第三人称' };
  const PERSP_KEYS = ['all', 'first', 'second', 'third'];

  const state = {
    data: null,
    all: [],
    byName: new Map(),
    batch: 'all',
    persp: 'all',
    q: '',
    visible: [],
    lbOpen: false,
    lbList: [],
    lbIndex: -1,
    lastFocus: null,
    lbHideTimer: null,
    copyTimer: null,
  };

  const ui = {};

  function esc(value) {
    return String(value ?? '').replace(/[&<>"']/g, (c) => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
    ));
  }

  function cacheEls() {
    [
      'repoLink', 'heroSub', 'modelSource', 'stats', 'batchNav', 'perspTabs',
      'searchInput', 'clearSearch', 'gallery', 'emptyState', 'resetFilters',
      'footerSource', 'footerRepo', 'lightbox', 'lbBatch', 'lbCounter', 'lbClose',
      'lbPrev', 'lbNext', 'lbStage', 'lbImage', 'lbLoading', 'lbCaption', 'lbName',
      'lbPersp', 'lbModel', 'lbOriginal', 'lbCopyPrompt', 'lbPromptBox', 'lbPrompt',
    ].forEach((id) => { ui[id] = document.getElementById(id); });
  }

  function readUrlState() {
    const params = new URLSearchParams(location.search);
    state.batch = params.get('batch') || 'all';
    state.persp = params.get('persp') || 'all';
    state.q = params.get('q') || '';
  }

  function normalizeUrlState() {
    const validBatches = new Set(state.data.batches.map((b) => String(b.batch)));
    if (state.batch !== 'all' && !validBatches.has(state.batch)) state.batch = 'all';
    if (!PERSP_KEYS.includes(state.persp)) state.persp = 'all';
    state.q = state.q.slice(0, 120);
    ui.searchInput.value = state.q;
    ui.clearSearch.hidden = !state.q;
  }

  function hashImageName() {
    const match = location.hash.match(/^#img=(.+)$/);
    if (!match) return null;
    try {
      return decodeURIComponent(match[1]);
    } catch {
      return null;
    }
  }

  function syncUrl() {
    const params = new URLSearchParams();
    if (state.batch !== 'all') params.set('batch', state.batch);
    if (state.persp !== 'all') params.set('persp', state.persp);
    const q = state.q.trim();
    if (q) params.set('q', q);
    let hash = '';
    if (state.lbOpen && state.lbList[state.lbIndex]) {
      hash = '#img=' + encodeURIComponent(state.lbList[state.lbIndex].name);
    }
    const query = params.toString();
    history.replaceState(null, '', location.pathname + (query ? '?' + query : '') + hash);
  }

  function prepareData() {
    const data = state.data;
    data.batches.forEach((batch) => {
      batch.items.forEach((item) => {
        item.batch = batch.batch;
        item.batchTitle = batch.title;
        item.batchEmoji = batch.emoji;
        item.batchIntro = batch.intro;
        state.all.push(item);
        state.byName.set(item.name, item);
      });
    });
    const counts = { first: 0, second: 0, third: 0 };
    state.all.forEach((item) => { counts[item.perspective] = (counts[item.perspective] || 0) + 1; });
    data.perspectiveCounts = counts;
  }

  function renderChrome() {
    const data = state.data;
    document.title = data.title;
    ui.heroSub.textContent = `AI 生图画廊 · ${data.total} 张方块世界里的初音未来`;
    ui.modelSource.textContent = `模型来源：${data.modelSource}`;
    ui.footerSource.textContent = `生成模型 ${data.model}`;
    ui.repoLink.href = data.repo;
    ui.footerRepo.href = data.repo;

    const c = data.perspectiveCounts;
    ui.stats.innerHTML = [
      `<div class="stat"><b>${data.total}</b><span>张图片</span></div>`,
      `<div class="stat"><b>${data.batchCount}</b><span>个 Batch</span></div>`,
      `<div class="stat"><b>${c.first || 0}</b><span>第一人称</span></div>`,
      `<div class="stat pink"><b>${c.second || 0}</b><span>第二人称</span></div>`,
      `<div class="stat purple"><b>${c.third || 0}</b><span>第三人称</span></div>`,
      `<div class="stat"><b>${esc(data.model)}</b><span>生成模型</span></div>`,
    ].join('');

    const batchButtons = [
      `<button class="chip" type="button" role="tab" data-batch="all" aria-selected="false">全部 <small>${data.total}</small></button>`,
      ...data.batches.map((b) => (
        `<button class="chip" type="button" role="tab" data-batch="${b.batch}" aria-selected="false" ` +
        `title="Batch ${b.batch} · ${esc(b.title)}"><span class="emoji" aria-hidden="true">${esc(b.emoji)}</span>` +
        `Batch ${b.batch} <small>${b.count}</small></button>`
      )),
    ];
    ui.batchNav.innerHTML = batchButtons.join('');

    const pDefs = [
      ['all', '全部视角', data.total],
      ['first', PERSPECTIVE.first, c.first || 0],
      ['second', PERSPECTIVE.second, c.second || 0],
      ['third', PERSPECTIVE.third, c.third || 0],
    ];
    ui.perspTabs.innerHTML = pDefs.map(([key, label, count]) => (
      `<button class="ptab" type="button" data-persp="${key}" aria-pressed="false">${label} <small>${count}</small></button>`
    )).join('');
  }

  function updateActiveControls() {
    ui.batchNav.querySelectorAll('[data-batch]').forEach((btn) => {
      const active = btn.dataset.batch === state.batch;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    ui.perspTabs.querySelectorAll('[data-persp]').forEach((btn) => {
      const active = btn.dataset.persp === state.persp;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function applyFilters(options = {}) {
    const { skipSync = false } = options;
    const tokens = state.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    state.visible = state.all.filter((item) => {
      if (state.batch !== 'all' && String(item.batch) !== state.batch) return false;
      if (state.persp !== 'all' && item.perspective !== state.persp) return false;
      if (tokens.length) {
        const hay = `${item.caption} ${item.name} ${item.prompt} ${item.batchTitle} ${item.perspectiveLabel}`.toLowerCase();
        if (!tokens.every((t) => hay.includes(t))) return false;
      }
      return true;
    });
    renderGallery();
    updateActiveControls();
    if (!skipSync) syncUrl();
  }

  function cardHtml(item) {
    return (
      `<article class="card">` +
      `<button class="card-btn" type="button" data-name="${esc(item.name)}" ` +
      `aria-label="查看单张：${esc(item.caption)}（${esc(item.perspectiveLabel)}）">` +
      `<div class="thumb-wrap">` +
      `<img src="${esc(item.thumb)}" data-full="${esc(item.file)}" alt="${esc(item.caption)}" ` +
      `loading="lazy" decoding="async" width="640" height="360">` +
      `<span class="persp-badge ${esc(item.perspective)}">${esc(item.perspectiveLabel)}</span>` +
      `<span class="zoom-hint">点击查看单张</span>` +
      `</div>` +
      `<div class="card-body">` +
      `<span class="card-title">${esc(item.caption)}</span>` +
      `<div class="card-meta">` +
      `<span class="card-code">${esc(item.name)}</span>` +
      `<span class="batch-tag">Batch ${item.batch}</span>` +
      `</div>` +
      `</div>` +
      `</button>` +
      `</article>`
    );
  }

  function renderGallery() {
    const isFiltered = state.batch !== 'all' || state.persp !== 'all' || Boolean(state.q.trim());
    if (!state.visible.length) {
      ui.gallery.hidden = true;
      ui.gallery.innerHTML = '';
      ui.emptyState.hidden = false;
      return;
    }
    ui.emptyState.hidden = true;
    ui.gallery.hidden = false;

    const groups = new Map();
    state.visible.forEach((item) => {
      if (!groups.has(item.batch)) {
        groups.set(item.batch, {
          batch: item.batch,
          title: item.batchTitle,
          emoji: item.batchEmoji,
          intro: item.batchIntro,
          items: [],
        });
      }
      groups.get(item.batch).items.push(item);
    });

    let html = '';
    if (isFiltered) {
      const parts = [];
      if (state.batch !== 'all') parts.push(`Batch ${state.batch}`);
      if (state.persp !== 'all') parts.push(PERSPECTIVE[state.persp]);
      if (state.q.trim()) parts.push(`关键词「${state.q.trim()}」`);
      html += `<div class="filter-summary">当前筛选：${parts.map(esc).join(' · ')} — 共 <b>${state.visible.length}</b> / ${state.data.total} 张</div>`;
    }

    groups.forEach((group) => {
      const totalInBatch = state.data.batches.find((b) => b.batch === group.batch).count;
      const countLabel = isFiltered ? `${group.items.length} / ${totalInBatch} 张` : `${group.items.length} 张`;
      html += (
        `<section class="batch-section" id="batch-${group.batch}">` +
        `<div class="batch-head">` +
        `<div class="batch-emoji" aria-hidden="true">${esc(group.emoji)}</div>` +
        `<div class="batch-head-main">` +
        `<div class="batch-title-row">` +
        `<span class="batch-label">BATCH ${String(group.batch).padStart(2, '0')}</span>` +
        `<h2 class="batch-title">${esc(group.title)}</h2>` +
        `<span class="batch-count">${countLabel}</span>` +
        `</div>` +
        `<p class="batch-intro">${esc(group.intro)}</p>` +
        `</div>` +
        `</div>` +
        `<div class="grid">${group.items.map(cardHtml).join('')}</div>` +
        `</section>`
      );
    });

    ui.gallery.innerHTML = html;
  }

  function scrollToGallery() {
    const toolbar = document.querySelector('.toolbar-wrap');
    const sticky = toolbar && getComputedStyle(toolbar).position === 'sticky';
    const offset = sticky ? toolbar.offsetHeight + 14 : 10;
    const top = ui.gallery.getBoundingClientRect().top + window.scrollY - offset;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
  }

  function formatBatchLabel(item) {
    return `${item.batchEmoji} Batch ${item.batch} · ${item.batchTitle}`;
  }

  function showLbItem() {
    const item = state.lbList[state.lbIndex];
    if (!item) return;
    ui.lbBatch.textContent = formatBatchLabel(item);
    ui.lbCounter.textContent = `${state.lbIndex + 1} / ${state.lbList.length}`;
    ui.lbCaption.textContent = item.caption;
    ui.lbName.textContent = item.name;
    ui.lbPersp.textContent = item.perspectiveLabel;
    ui.lbPersp.className = 'pill' + (item.perspective === 'second' ? ' second' : item.perspective === 'third' ? ' third' : '');
    ui.lbModel.textContent = item.model;
    ui.lbOriginal.href = item.file;
    ui.lbPrompt.textContent = item.prompt;
    ui.lbPromptBox.open = false;
    ui.lbCopyPrompt.textContent = '复制提示词';

    ui.lbPrev.disabled = state.lbList.length <= 1;
    ui.lbNext.disabled = state.lbList.length <= 1;

    ui.lbImage.classList.remove('loaded');
    ui.lbImage.alt = item.caption;
    ui.lbLoading.hidden = false;
    ui.lbLoading.classList.remove('error');
    ui.lbLoading.textContent = '加载原图中…';
    ui.lbImage.src = item.file;
  }

  function onLbImageLoaded() {
    ui.lbLoading.hidden = true;
    ui.lbImage.classList.add('loaded');
  }

  function onLbImageError() {
    ui.lbImage.classList.remove('loaded');
    ui.lbLoading.hidden = false;
    ui.lbLoading.classList.add('error');
    ui.lbLoading.textContent = '原图加载失败，请点击「打开原图」';
  }

  function openLightbox(name) {
    const item = state.byName.get(name);
    if (!item) return;
    let list = state.visible;
    if (!list.some((x) => x.name === name)) {
      list = state.all.filter((x) => x.batch === item.batch);
    }
    clearTimeout(state.lbHideTimer);
    state.lbList = list;
    state.lbIndex = list.findIndex((x) => x.name === name);
    if (state.lbIndex < 0) {
      state.lbList = [item];
      state.lbIndex = 0;
    }
    if (!state.lbOpen) state.lastFocus = document.activeElement;
    state.lbOpen = true;
    ui.lightbox.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => ui.lightbox.classList.add('open'));
    showLbItem();
    ui.lbClose.focus({ preventScroll: true });
    syncUrl();
  }

  function closeLightbox(options = {}) {
    if (!state.lbOpen) return;
    const { skipSync = false } = options;
    state.lbOpen = false;
    ui.lightbox.classList.remove('open');
    document.body.classList.remove('no-scroll');
    if (!skipSync) syncUrl();
    const focusTarget = state.lastFocus;
    state.lastFocus = null;
    if (focusTarget && typeof focusTarget.focus === 'function') {
      try { focusTarget.focus({ preventScroll: true }); } catch { /* ignore */ }
    }
    clearTimeout(state.lbHideTimer);
    state.lbHideTimer = setTimeout(() => {
      if (!state.lbOpen) {
        ui.lightbox.hidden = true;
        ui.lbImage.removeAttribute('src');
        ui.lbImage.classList.remove('loaded');
      }
    }, 220);
  }

  function stepLightbox(delta) {
    if (!state.lbOpen || state.lbList.length <= 1) return;
    state.lbIndex = (state.lbIndex + delta + state.lbList.length) % state.lbList.length;
    showLbItem();
    syncUrl();
  }

  async function copyPrompt() {
    const item = state.lbList[state.lbIndex];
    if (!item) return;
    const text = item.prompt;
    let ok = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        ok = true;
      }
    } catch { ok = false; }
    if (!ok) {
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand('copy');
        document.body.removeChild(ta);
      } catch { ok = false; }
    }
    ui.lbCopyPrompt.textContent = ok ? '已复制 ✓' : '复制失败';
    clearTimeout(state.copyTimer);
    state.copyTimer = setTimeout(() => { ui.lbCopyPrompt.textContent = '复制提示词'; }, 1500);
  }

  function handleHash() {
    const name = hashImageName();
    if (name) {
      const item = state.byName.get(name);
      if (!item) { syncUrl(); return; }
      const current = state.lbList[state.lbIndex];
      if (!state.lbOpen || !current || current.name !== name) openLightbox(name);
    } else if (state.lbOpen) {
      closeLightbox({ skipSync: true });
    }
  }

  function trapFocus(event) {
    const focusables = Array.from(ui.lightbox.querySelectorAll(
      'a[href], button:not([disabled]), summary, [tabindex]:not([tabindex="-1"])'
    )).filter((el) => el.offsetParent !== null || el === document.activeElement);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey) {
      if (document.activeElement === first || !ui.lightbox.contains(document.activeElement)) {
        event.preventDefault();
        last.focus();
      }
    } else if (document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function bindEvents() {
    ui.batchNav.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-batch]');
      if (!btn) return;
      state.batch = btn.dataset.batch;
      applyFilters();
      scrollToGallery();
    });

    ui.perspTabs.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-persp]');
      if (!btn) return;
      state.persp = btn.dataset.persp;
      applyFilters();
      scrollToGallery();
    });

    let searchTimer;
    ui.searchInput.addEventListener('input', () => {
      state.q = ui.searchInput.value;
      ui.clearSearch.hidden = !state.q;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => applyFilters(), 130);
    });

    ui.searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && ui.searchInput.value) {
        event.preventDefault();
        clearSearch();
      }
    });

    function clearSearch() {
      clearTimeout(searchTimer);
      state.q = '';
      ui.searchInput.value = '';
      ui.clearSearch.hidden = true;
      applyFilters();
      ui.searchInput.focus();
    }
    ui.clearSearch.addEventListener('click', clearSearch);

    ui.resetFilters.addEventListener('click', () => {
      state.batch = 'all';
      state.persp = 'all';
      state.q = '';
      ui.searchInput.value = '';
      ui.clearSearch.hidden = true;
      applyFilters();
      scrollToGallery();
    });

    ui.gallery.addEventListener('click', (event) => {
      const btn = event.target.closest('.card-btn');
      if (!btn) return;
      openLightbox(btn.dataset.name);
    });

    document.addEventListener('error', (event) => {
      const img = event.target;
      if (img instanceof HTMLImageElement && img.dataset.full && img.src !== img.dataset.full) {
        img.src = img.dataset.full;
      }
    }, true);

    ui.lbImage.addEventListener('load', onLbImageLoaded);
    ui.lbImage.addEventListener('error', onLbImageError);

    ui.lbClose.addEventListener('click', () => closeLightbox());
    ui.lightbox.addEventListener('click', (event) => {
      if (event.target.closest('[data-close]')) closeLightbox();
    });
    ui.lbPrev.addEventListener('click', () => stepLightbox(-1));
    ui.lbNext.addEventListener('click', () => stepLightbox(1));
    ui.lbCopyPrompt.addEventListener('click', copyPrompt);

    document.addEventListener('keydown', (event) => {
      if (state.lbOpen) {
        if (event.key === 'Escape') { event.preventDefault(); closeLightbox(); }
        else if (event.key === 'ArrowLeft') { event.preventDefault(); stepLightbox(-1); }
        else if (event.key === 'ArrowRight') { event.preventDefault(); stepLightbox(1); }
        else if (event.key === 'Tab') trapFocus(event);
        return;
      }
      if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName) || '';
        if (tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
          event.preventDefault();
          ui.searchInput.focus();
        }
      }
    });

    let touchStart = null;
    ui.lbStage.addEventListener('touchstart', (event) => {
      if (event.touches.length !== 1) { touchStart = null; return; }
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    }, { passive: true });
    ui.lbStage.addEventListener('touchend', (event) => {
      if (!touchStart || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStart.x;
      const dy = event.changedTouches[0].clientY - touchStart.y;
      touchStart = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        stepLightbox(dx < 0 ? 1 : -1);
      }
    }, { passive: true });

    window.addEventListener('hashchange', handleHash);
  }

  function renderLoadError(error) {
    const message = String(error && error.message ? error.message : error);
    ui.gallery.hidden = false;
    ui.gallery.innerHTML = (
      `<div class="empty">` +
      `<div class="empty-icon" aria-hidden="true">📡</div>` +
      `<p>无法加载画廊数据（${esc(message)}）。</p>` +
      `<p>请通过 HTTP 访问本页面，而不是直接双击打开 index.html。</p>` +
      `</div>`
    );
  }

  async function init() {
    cacheEls();
    document.querySelector('.toolbar-wrap').hidden = false;
    readUrlState();
    bindEvents();
    try {
      const response = await fetch('data.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      state.data = await response.json();
    } catch (error) {
      renderLoadError(error);
      return;
    }
    prepareData();
    normalizeUrlState();
    renderChrome();
    const initialImage = hashImageName();
    applyFilters({ skipSync: true });
    if (initialImage) {
      const item = state.byName.get(initialImage);
      if (item) {
        const visibleItem = state.visible.find((x) => x.name === initialImage);
        if (!visibleItem) {
          state.batch = String(item.batch);
          state.persp = 'all';
          state.q = '';
          ui.searchInput.value = '';
          ui.clearSearch.hidden = true;
          applyFilters({ skipSync: true });
        }
        openLightbox(initialImage);
      } else {
        syncUrl();
      }
    } else {
      syncUrl();
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
