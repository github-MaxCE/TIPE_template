/* app/js/00_utils.js — §0 utilitaires : $, $$, h, icon, toast, modales, slide-over, copyText, busy, countWords, debounce, uid…
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
'use strict';
/* ============================================================
   0. Utilities
   ============================================================ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const countWords = s => { const t = (s || '').trim(); return t ? t.split(/\s+/).length : 0; };
const debounce = (fn, ms) => { let t; return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); }; };
const uid = p => p + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const todayISO = () => new Date().toISOString().slice(0, 10);
const nowStamp = () => { const d = new Date(); const p = n => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`; };
const slugify = s => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '').slice(0, 30) || 'exp';
const sleep = ms => new Promise(r => setTimeout(r, ms));

function h(tag, attrs = {}, ...children) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'dataset') Object.assign(e.dataset, v);
    else if (v === true) e.setAttribute(k, '');
    else e.setAttribute(k, v);
  }
  for (const c of children.flat()) if (c != null) e.append(c.nodeType ? c : document.createTextNode(c));
  return e;
}
const icon = name => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); s.setAttribute('class', 'ico'); const u = document.createElementNS('http://www.w3.org/2000/svg', 'use'); u.setAttribute('href', '#' + name); s.append(u); return s; };

/* Toasts */
function toast(msg, type = 'info', ms = 3200) {
  const t = h('div', { class: 'toast ' + type }, msg);
  $('#toasts').append(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .25s'; setTimeout(() => t.remove(), 260); }, ms);
}

/* Modal */
function openModal({ title, body, wide = false, actions = [] }) {
  closeModal();
  const close = h('button', { class: 'btn ghost sm', onclick: closeModal }, icon('i-x'));
  const foot = actions.length ? h('div', { class: 'modal-foot' }, ...actions.map(a => h('button', { class: 'btn ' + (a.cls || ''), onclick: () => { const r = a.onClick?.(); if (r !== false) closeModal(); } }, a.label))) : null;
  const modal = h('div', { class: 'modal' + (wide ? ' wide' : '') },
    h('div', { class: 'modal-head' }, h('h2', {}, title), close),
    h('div', { class: 'modal-body' }, body),
    foot);
  const overlay = h('div', { class: 'overlay', onclick: e => { if (e.target === overlay) closeModal(); } }, modal);
  $('#modalRoot').append(overlay);
  const first = modal.querySelector('input, textarea'); if (first) setTimeout(() => first.focus(), 30);
  return modal;
}
function closeModal() { $('#modalRoot').innerHTML = ''; }
function promptModal(title, label, value = '', placeholder = '') {
  return new Promise(resolve => {
    const input = h('input', { value, placeholder });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { resolve(input.value.trim()); closeModal(); } if (e.key === 'Escape') { resolve(null); closeModal(); } });
    openModal({ title, body: h('div', { class: 'field' }, h('label', {}, label), input), actions: [
      { label: 'Annuler', onClick: () => resolve(null) },
      { label: 'Valider', cls: 'primary', onClick: () => resolve(input.value.trim()) }
    ] });
  });
}
function confirmModal(title, text, okLabel = 'Confirmer') {
  return new Promise(resolve => {
    openModal({ title, body: h('p', { style: 'white-space:pre-line' }, text), actions: [
      { label: 'Annuler', onClick: () => resolve(false) },
      { label: okLabel, cls: 'danger', onClick: () => resolve(true) }
    ] });
  });
}

/* Slide-over */
function openSlideover(title, body) {
  closeSlideover();
  const so = h('aside', { class: 'slideover' },
    h('div', { class: 'panel-head' }, h('h3', {}, title), h('button', { class: 'btn ghost sm', onclick: closeSlideover }, icon('i-x'))),
    h('div', { class: 'panel-body' }, body));
  $('#slideRoot').append(so);
}
function closeSlideover() { $('#slideRoot').innerHTML = ''; }

/* Clipboard */
async function copyText(text, label = 'Copié dans le presse-papiers') {
  try { await navigator.clipboard.writeText(text); toast(label, 'ok'); return true; }
  catch {
    const ta = h('textarea', { style: 'position:fixed;opacity:0' }, text); document.body.append(ta); ta.select();
    const ok = document.execCommand('copy'); ta.remove();
    toast(ok ? label : 'Copie impossible : copiez manuellement', ok ? 'ok' : 'danger'); return ok;
  }
}
function busy(btn, on) { if (!btn) return; btn.classList.toggle('busy', on); btn.disabled = on; }

