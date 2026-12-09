/* app/js/12_calendar.js — calendrier SCEI (CAL_STEPS, renderCalendar)
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   13. Render orchestration & boot
   ============================================================ */
/* ---- Calendrier officiel SCEI : informations + dates modifiables (stockées dans workspace.json > calendar) ---- */
const CAL_STEPS = [
  { id: 'e1', n: 1, title: 'Titre et MCOT', start: '', end: '', items: [
    'Titre du TIPE et déclaration du professeur encadrant',
    'Motivations du choix du sujet (max 50 mots) et ancrage au thème de l\'année (max 50 mots)',
    'MCOT : positionnements thématiques et mots-clés FR/EN, bibliographie commentée, problématique, objectifs, références',
    'Travail en groupe : déclaration des membres par numéro d\'identification de candidat'] },
  { id: 'e2', n: 2, title: 'Présentation', start: '', end: '', items: [
    'Téléversement du support de présentation (PDF, format 4/3 paysage, 5 Mo maximum)',
    'Saisie en ligne du DOT (4 à 8 jalons)',
    'Ajustements éventuels : positionnements thématiques, mots-clés, références complémentaires',
    'Enregistrement éventuel d\'un changement de composition du groupe'] },
  { id: 'e3', n: 3, title: 'Validation des livrables', start: '', end: '', items: [
    'Validation par le professeur encadrant (MCOT étendue + présentation), depuis lycees.scei-concours.fr',
    'Elle atteste un travail personnel constaté (et que le TIPE 3/2 n\'est pas repris en 5/2)',
    'Le candidat vérifie que ses livrables sont lisibles après téléversement'] }
];
const CAL_INFO = [
  { title: 'Présentation orale (15 min)', items: [
    'PDF uniquement, 4/3 paysage, 5 Mo maximum ; ni vidéo, ni audio, ni animation',
    'Numéroter toutes les diapositives (indispensable pour l\'échange avec les examinateurs)',
    'Conseil : 10 lignes maximum par diapositive, pas de phrases, iconographie adaptée',
    'Référencer toute illustration externe en bas de diapositive (URL ou source)',
    'Première page : nom, prénom, numéro d\'inscription, composition du groupe s\'il y a lieu',
    'Ne pas mentionner le nom du lycée',
    'Programmes informatiques : listings en annexe après la conclusion (fond blanc) + 2 exemplaires papier',
    'Aucun support numérique le jour de l\'oral (clé USB, téléphone…) ; documents papier complémentaires possibles'] },
  { title: 'MCOT : plafonds et règles', items: [
    'Bibliographie commentée : 650 mots maximum, avec renvois numérotés',
    'Problématique : 50 mots ; objectifs : 100 mots ; ancrage au thème : 50 mots ; motivation : 50 mots',
    'Références : 2 à 10, numérotées comme dans la bibliographie commentée',
    'Mots-clés : 5 en français et 5 en anglais, par ordre d\'importance décroissante',
    'Positionnements thématiques : 1 à 3 par ordre décroissant ; le premier relève de la filière MP (Mathématiques, Physique ou Informatique)',
    'Groupe : bibliographie et problématique communes, objectifs et support de présentation propres à chacun'] },
  { title: 'DOT : déroulé opérationnel', items: [
    '4 à 8 jalons, 50 mots maximum chacun, strictement factuels et datés',
    'Y inscrire difficultés, échecs et inflexions de démarche ; ni plan, ni résultats, ni interprétations',
    'Relier certains jalons aux objectifs de la MCOT'] },
  { title: 'Évaluation : 6 critères', items: [
    'Potentiel scientifique : pertinence et justesse scientifiques ; appropriation et capacité à apprendre ; ouverture et curiosité',
    'Démarche scientifique : questionnement et méthode ; résolution de problèmes ; communication, présentation, échange'] },
  { title: 'Conseils pratiques', items: [
    'Ne pas attendre la date limite pour téléverser ; revérifier l\'affichage depuis le serveur SCEI',
    'En cas d\'anomalie, prévenir au plus vite via la messagerie SCEI',
    'Rigueur sur les ordres de grandeur, unités, hypothèses et incertitudes expérimentales',
    'Répéter l\'exposé devant un public critique et devant une personne « candide »'] }
];
const calGet = id => {
  const s = CAL_STEPS.find(x => x.id === id), o = (ws.calendar && ws.calendar[id]) || {};
  return { start: o.start || s.start, end: o.end || s.end };
};
function calFmt(v) {
  const d = new Date(v);
  if (isNaN(d)) return '—';
  const t = d.toLocaleString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  return t.charAt(0).toUpperCase() + t.slice(1);
}
function calStatus(start, end) {
  const now = Date.now(), s = +new Date(start), e = +new Date(end), DAY = 864e5;
  if (now < s) return { cls: '', label: `Ouvre dans ${Math.ceil((s - now) / DAY)} j` };
  if (now <= e) return { cls: 'accent', label: `Ouverte · ${Math.ceil((e - now) / DAY)} j restants` };
  return { cls: '', label: isNaN(e) ? 'Dates inconnues' : 'Clôturée' };
}
function renderCalendar() {
  const host = $('#calSteps'); if (!host) return;
  host.innerHTML = CAL_STEPS.map(s => {
    const cur = calGet(s.id), modified = cur.start !== s.start || cur.end !== s.end, st = calStatus(cur.start, cur.end);
    return `<div class="card">
      <div class="card-title">
        <div class="row"><span class="badge accent">Étape ${s.n}</span><strong>${esc(s.title)}</strong>${modified ? '<span class="badge warn" title="Différente de la date officielle (.claude/THEME.md)">modifiée</span>' : ''}</div>
        <span class="badge ${st.cls}">${esc(st.label)}</span>
      </div>
      <div class="row" style="gap:16px; align-items:flex-end; margin-bottom:6px">
        <div class="field" style="margin:0"><label>Ouverture</label><input type="datetime-local" data-cal="${s.id}" data-edge="start" value="${esc(cur.start)}" style="width:210px"></div>
        <div class="field" style="margin:0"><label>Clôture</label><input type="datetime-local" data-cal="${s.id}" data-edge="end" value="${esc(cur.end)}" style="width:210px"></div>
        ${modified ? `<button class="btn xs" data-cal-reset="${s.id}" title="Officiel : ${esc(calFmt(s.start))} → ${esc(calFmt(s.end))}">↺ Date officielle</button>` : ''}
      </div>
      <div class="small muted" style="margin-bottom:8px">${esc(calFmt(cur.start))} → ${esc(calFmt(cur.end))}</div>
      <ul style="margin:0; padding-left:18px; line-height:1.55">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`;
  }).join('');
  $('#calInfo').innerHTML = CAL_INFO.map(c => `<div class="card">
      <div class="card-title"><h2>${esc(c.title)}</h2></div>
      <ul style="margin:0; padding-left:18px; line-height:1.55">${c.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>
    </div>`).join('') + `<p class="small faint" style="margin:10px 2px">Résumé du document « TIPE ${esc(TIPE_YEAR)} – Attendus pédagogiques » (SCEI, ${esc(CAL_SOURCE || 'voir THEME.md')}). Le texte officiel fait foi.</p>`;
}
function calSet(id, val) {
  const def = CAL_STEPS.find(x => x.id === id);
  ws.calendar = ws.calendar || {};
  if (!val || (val.start === def.start && val.end === def.end)) delete ws.calendar[id];
  else ws.calendar[id] = { start: val.start, end: val.end };
  markDirty(); renderCalendar();
  if (!dirHandle) toast('Date gardée en mémoire seulement : ouvrez un workspace pour l\'enregistrer', 'warn');
}
function bindCalendar() {
  $('#calSteps').addEventListener('change', e => {
    const inp = e.target.closest('input[data-cal]'); if (!inp) return;
    const id = inp.dataset.cal, next = { ...calGet(id), [inp.dataset.edge]: inp.value };
    if (!inp.value) { renderCalendar(); return; }
    if (new Date(next.end) <= new Date(next.start)) { toast('La clôture doit être postérieure à l\'ouverture', 'warn'); renderCalendar(); return; }
    calSet(id, next);
  });
  $('#calSteps').addEventListener('click', e => { const b = e.target.closest('[data-cal-reset]'); if (b) calSet(b.dataset.calReset, null); });
  $('#btnCalReset').addEventListener('click', () => {
    if (!Object.keys(ws.calendar || {}).length) { toast('Toutes les dates sont déjà celles du calendrier officiel', 'info'); return; }
    ws.calendar = {}; markDirty(); renderCalendar();
    toast('Dates officielles rétablies', 'ok');
  });
}

