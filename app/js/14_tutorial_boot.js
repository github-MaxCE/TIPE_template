/* app/js/14_tutorial_boot.js — §14 tutoriel + boot() (doit rester le dernier fichier)
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* ============================================================
   14. Quick Launch Interactive Tutorial
   ============================================================ */
const TUTORIAL_STEPS = [
    {
    badge: 'Étape 1 / 3 · Stockage local',
    title: 'Le Dossier de Travail (Bureau)',
    content: () => h('div', {},
      h('p', {}, 'Bienvenue dans votre espace de travail TIPE. Pour commencer, placez ce fichier HTML dans un dossier dédié sur votre Bureau (ex. "TIPE"). C\'est dans ce même dossier que tous vos fichiers et sous-dossiers seront enregistrés localement.'),
      h('div', { class: 'hint' },
        h('strong', {}, 'Source unique de vérité : '),
        'vos textes longs ne sont jamais dupliqués dans le navigateur. Ils vivent directement sur votre Bureau dans ', h('code', {}, 'tex/mcot.json'), ', ', h('code', {}, 'tex/dot.json'), ', ', h('code', {}, 'experiences/*.tex'), ' et ', h('code', {}, 'notes/*.txt'), '.'
      ),
      h('div', { class: 'card', style: 'margin-top:10px; background:var(--surface-2)' },
        h('h3', { style: 'margin-bottom:6px' }, 'Première action recommandée'),
        h('p', { class: 'small muted' }, 'Cliquez sur le bouton ci-dessous pour sélectionner le dossier de votre Bureau où se trouve ce fichier HTML. L\'application y créera ses sous-dossiers.'),
        h('div', { class: 'row', style: 'margin-top:8px' },
          h('button', { class: 'btn sm primary', onclick: () => { openWorkspace(); } }, icon('i-folder'), 'Sélectionner mon dossier TIPE maintenant'),
          h('span', { class: 'small muted' }, 'Raccourci sauvegarde globale : '), h('span', { class: 'kbd' }, 'Ctrl+S')
        )
      )
    )
  },
  {
    badge: 'Étape 2 / 3 · Cadrage & SCEI',
    title: 'Sujet, MCOT & DOT (Onglets 1 & 2)',
    content: () => h('div', {},
      h('p', {}, `Les deux premiers onglets structurent votre dossier administratif SCEI autour du thème officiel de l'année${THEME ? ` « ${THEME} »` : ' (fichier .claude/THEME.md)'} :`),
      h('div', { class: 'card', style: 'background:var(--surface-2); margin-bottom:8px' },
        h('strong', {}, '1. Onglet Sujet : '),
        h('span', { class: 'muted' }, 'Choisissez 1 à 3 domaines SCEI par ordre de priorité, saisissez vos 5 mots-clés FR/EN et stockez vos DOI/liens bruts avant de les promouvoir dans la bibliographie.')
      ),
      h('div', { class: 'card', style: 'background:var(--surface-2); margin-bottom:8px' },
        h('strong', {}, '2. Onglet MCOT / DOT : '),
        h('span', { class: 'muted' }, 'Rédigez chaque rubrique avec contrôle strict des plafonds SCEI (Bibliographie ≤ 650 mots, Problématique ≤ 50 mots, Objectifs ≤ 100 mots, 2 à 10 sources annotées) et gérez votre planning opérationnel (DOT).')
      ),
      h('div', { class: 'hint' },
        'Astuce : Cliquez à tout moment sur la pastille ', h('strong', {}, '0/13 Incomplet'),
        ' en haut à droite pour ouvrir la checklist interactive de conformité SCEI et sauter directement aux rubriques manquantes.'
      )
    )
  },
  {
    badge: 'Étape 3 / 3 · Paillasse & Présentation',
    title: 'Cahier d\'Expériences & Viewer PDF (Onglets 3 & 4)',
    content: () => h('div', {},
      h('div', { class: 'card', style: 'background:var(--surface-2); margin-bottom:8px' },
        h('strong', {}, '3. Onglet Expériences (Cahier de labo) : '),
        h('p', { class: 'small muted', style: 'margin-top:4px' }, 'Chaque expérience crée un fichier individuel dans experiences/exp_XX.tex. Liez vos courbes (.png, .csv), cochez vos checkpoints de paillasse et basculez sur « Aperçu » pour le rendu mathématique KaTeX.')
      ),
      h('div', { class: 'card', style: 'background:var(--surface-2); margin-bottom:8px' },
        h('strong', {}, '4. Onglet Viewer (Le Showroom Beamer) : '),
        h('p', { class: 'small muted', style: 'margin-top:4px' }, 'La rédaction et la compilation de la présentation sont déléguées à Claude Code. Le viewer détecte chaque nouvelle compilation toutes les 2 secondes et rafraîchit la diapo active sans clignotement.')
      ),
      h('div', { class: 'hint' },
        'Pendant vos passages devant le professeur, utilisez le panneau latéral ', h('strong', {}, 'Notes'),
        ' et le bouton horodatage pour noter les remarques directement sur la diapo affichée.'
      )
    )
  }
];

function openQuickTutorial(startStep = 0) {
  let step = startStep;
  const bodyWrap = h('div', {});
  const dontShowChk = h('input', {
    type: 'checkbox',
    style: 'width:auto',
    checked: localStorage.getItem('tipe-tutorial-seen') === '1',
    onchange: e => localStorage.setItem('tipe-tutorial-seen', e.target.checked ? '1' : '')
  });

  function renderStep() {
    const cur = TUTORIAL_STEPS[step];
    bodyWrap.innerHTML = '';
    const dots = h('div', { class: 'row', style: 'gap:6px' },
      ...TUTORIAL_STEPS.map((_, i) => h('span', {
        style: `width:22px;height:6px;border-radius:3px;cursor:pointer;background:${i === step ? 'var(--accent)' : 'var(--border-strong)'}`,
        onclick: () => { step = i; renderStep(); }
      }))
    );
    const nav = h('div', { class: 'row between', style: 'margin-top:16px; padding-top:12px; border-top:1px solid var(--border)' },
      h('label', { class: 'row small muted', style: 'margin:0; cursor:pointer; gap:6px' }, dontShowChk, 'Ne plus afficher au démarrage'),
      h('div', { class: 'row', style: 'gap:8px' },
        step > 0 ? h('button', { class: 'btn sm', onclick: () => { step--; renderStep(); } }, icon('i-left'), 'Précédent') : null,
        step < TUTORIAL_STEPS.length - 1
          ? h('button', { class: 'btn sm primary', onclick: () => { step++; renderStep(); } }, 'Suivant', icon('i-right'))
          : h('button', { class: 'btn sm primary', onclick: () => { localStorage.setItem('tipe-tutorial-seen', '1'); closeModal(); } }, icon('i-check'), 'Commencer')
      )
    );
    bodyWrap.append(
      h('div', { class: 'row between', style: 'margin-bottom:10px' }, h('span', { class: 'badge accent' }, cur.badge), dots),
      h('h2', { style: 'margin-bottom:10px' }, cur.title),
      cur.content(),
      nav
    );
  }

  renderStep();
  openModal({ title: 'Guide de démarrage rapide · TIPE Workspace', body: bodyWrap });
}
async function boot() {
  if (!fsSupported || !window.isSecureContext) {
    const b = $('#capBanner'); b.hidden = false;
    b.textContent = !fsSupported
      ? 'Ce navigateur ne propose pas la File System Access API. Ouvrez cette page dans Chromium, Chrome ou Edge.'
      : 'Contexte non sécurisé : servez la page via http://localhost (ex. python -m http.server 8000) ou ouvrez-la directement en file://.';
  }
  bindGlobal(); bindTitleStudent(); bindRubrics(); bindSourceForm(); bindExpEditor(); bindViewer(); bindNotes(); bindCalendar();
  renderAll();
  if (fsSupported && await idbGet('dir')) $('#btnReopen').hidden = false;
  $('#btnHelp')?.addEventListener('click', () => openQuickTutorial(0));
  if (localStorage.getItem('tipe-tutorial-seen') !== '1') openQuickTutorial(0);

}
boot();
