/* app/js/05_tex.js — §7b buildMcotTex / buildDotTex, exports .tex, aperçu A4, Overleaf
   Script classique (pas de module) : portée globale partagée, chargé dans l'ordre par index.html. Carte : app/README.md */
/* LaTeX generation */
/* Symboles Unicode que pdfLaTeX ignore (dans le texte ou entre $...$), donc absents du PDF sans cela : buildMcotTex et buildDotTex déclarent dans
   le préambule ceux que le texte utilise. « {} » évite un double indice : f₁₀. */
const UNICODE_TEX = (() => {
  const m = {
    'α': '\\alpha', 'β': '\\beta', 'γ': '\\gamma', 'δ': '\\delta', 'ε': '\\varepsilon', 'ϵ': '\\epsilon', 'ζ': '\\zeta', 'η': '\\eta',
    'θ': '\\theta', 'ϑ': '\\vartheta', 'ι': '\\iota', 'κ': '\\kappa', 'λ': '\\lambda', 'μ': '\\mu', 'ν': '\\nu', 'ξ': '\\xi', 'π': '\\pi',
    'ρ': '\\rho', 'ς': '\\varsigma', 'σ': '\\sigma', 'τ': '\\tau', 'υ': '\\upsilon', 'φ': '\\varphi', 'ϕ': '\\phi', 'χ': '\\chi',
    'ψ': '\\psi', 'ω': '\\omega', 'Γ': '\\Gamma', 'Δ': '\\Delta', '∆': '\\Delta', 'Θ': '\\Theta', 'Λ': '\\Lambda', 'Ξ': '\\Xi',
    'Π': '\\Pi', 'Σ': '\\Sigma', 'Φ': '\\Phi', 'Ψ': '\\Psi', 'Ω': '\\Omega', '\u2126': '\\Omega',
    '≈': '\\approx', '≃': '\\simeq', '≅': '\\cong', '∼': '\\sim', '≡': '\\equiv', '≠': '\\neq', '≤': '\\leq', '≥': '\\geq',
    '⩽': '\\leqslant', '⩾': '\\geqslant', '≲': '\\lesssim', '≳': '\\gtrsim', '≪': '\\ll', '≫': '\\gg', '∝': '\\propto', '∞': '\\infty',
    '±': '\\pm', '×': '\\times', '·': '\\cdot', '°': '{}^\\circ', '¹': '{}^1', '²': '{}^2', '³': '{}^3',
    '−': '-', '∓': '\\mp', '⋅': '\\cdot', '∙': '\\cdot', '∘': '\\circ', '√': '\\surd', '∂': '\\partial', '∇': '\\nabla', '∫': '\\int',
    '∑': '\\sum', '∏': '\\prod', '∈': '\\in', '∉': '\\notin', '⊂': '\\subset', '∪': '\\cup', '∩': '\\cap', '∅': '\\emptyset',
    '∀': '\\forall', '∃': '\\exists', '∧': '\\wedge', '⊥': '\\perp', '∥': '\\parallel', '‖': '\\Vert', '⟨': '\\langle', '⟩': '\\rangle',
    '→': '\\rightarrow', '←': '\\leftarrow', '↔': '\\leftrightarrow', '↦': '\\mapsto', '⇒': '\\Rightarrow', '⇔': '\\Leftrightarrow',
    'ℓ': '\\ell', 'ℏ': '\\hbar', 'ℝ': '\\mathbb{R}', 'ℂ': '\\mathbb{C}', 'ℕ': '\\mathbb{N}', 'ℤ': '\\mathbb{Z}', 'ℚ': '\\mathbb{Q}',
    '′': "{}'", '″': "{}''", '⁺': '{}^+', '⁻': '{}^-', 'ⁿ': '{}^n', 'ⁱ': '{}^i', '₊': '{}_+', '₋': '{}_-',
    'ₐ': '{}_a', 'ₑ': '{}_e', 'ₘ': '{}_m', 'ₙ': '{}_n', 'ₓ': '{}_x', 'ᵢ': '{}_i'
  };
  [...'⁰⁴⁵⁶⁷⁸⁹'].forEach((c, i) => { m[c] = `{}^${[0, 4, 5, 6, 7, 8, 9][i]}`; });
  [...'₀₁₂₃₄₅₆₇₈₉'].forEach((c, i) => { m[c] = `{}_${i}`; });
  for (const c in m) m[c] = `\\ensuremath{${m[c]}}`;
  return Object.assign(m, { 'µ': '\\ifmmode\\mu\\else\\textmu\\fi', '\u202f': '\\,', '\u2009': '\\,', '\u2011': '\\mbox{-}' });
})();
/* Insère les déclarations utiles juste avant \begin{document}. */
function withUnicode(tex) {
  const decl = [...new Set(tex)].filter(c => c in UNICODE_TEX)
    .map(c => `\\DeclareUnicodeCharacter{${c.codePointAt(0).toString(16).toUpperCase().padStart(4, '0')}}{${UNICODE_TEX[c]}}\n`).join('');
  return tex.replace('\\begin{document}', () => decl + '\\begin{document}');
}
function texEscape(s) {
  // escape outside $...$ math segments only
  return String(s ?? '').split('$').map((seg, i) => i % 2 ? '$' + seg + '$' : seg.replace(/\\(?![a-zA-Z])/g, '\\textbackslash{}').replace(/([&%#_])/g, '\\$1').replace(/~/g, '\\textasciitilde{}').replace(/\^/g, '\\textasciicircum{}')).join('');
}
function paras(s) { return texEscape(s).trim().split(/\n{2,}/).join('\n\n'); }
function buildMcotTex() {
  const m = mcotModel();   // same projection as tex/mcot.json: the .tex is generated from the persisted state
  const v = sceiValidation();
  const draft = v.B.length ? `% BROUILLON — non conforme au standard SCEI :\n${v.B.map(x => '%   - ' + x.msg).join('\n')}\n` : '';
  // SCEI export: [N] Champ 1, Champ 2, Champ 3 — internal annotations (niveau, résumé, apport, critique) are never exported
  const refs = m.sources.map((s, i) => `  \\item[{[${i + 1}]}] ${texEscape(formatRef(s))}`).join('\n');
  const pos = m.positionnement.filter(posValid);
  const kwRows = [0, 1, 2, 3, 4].map(i => `  ${i + 1} & ${texEscape(m.keywords.fr[i] || '---')} & ${texEscape(m.keywords.en[i] || '---')} \\\\`).join('\n');
  const wc = k => countWords(m.texts[k]);
  return withUnicode(`% mcot.tex — généré par TIPE Workspace le ${nowStamp()}
% Les données source sont dans tex/mcot.json ; fichier généré par l'interface, ne pas l'éditer à la main.
${draft}\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage[margin=2.2cm]{geometry}
\\usepackage{amsmath,amssymb}
\\usepackage{enumitem}
\\usepackage{hyperref}
\\setlength{\\parindent}{0pt}
\\setlength{\\parskip}{4pt}
\\title{\\textbf{MCOT — ${texEscape(ws.title || 'Titre à définir')}}}
\\author{${texEscape(ws.student || 'Candidat')}}
\\date{TIPE ${texEscape(TIPE_YEAR.replace('-', '--'))} \\\\ Thème : \\emph{${texEscape(THEME)}}}
\\begin{document}
\\maketitle

\\section*{Positionnement thématique}
${pos.length ? '\\begin{enumerate}[nosep]\n' + pos.map(p => `  \\item ${texEscape(posLabel(p))}`).join('\n') + '\n\\end{enumerate}' : '\\emph{À compléter (1 à 3 thèmes SCEI).}'}

\\section*{Mots-clés}
\\begin{tabular}{rll}
  & \\textbf{Français} & \\textbf{Anglais} \\\\
${kwRows}
\\end{tabular}

\\section*{Bibliographie commentée}
\\marginpar{\\footnotesize ${wc('bibliographie')}/650 mots}
${paras(m.texts.bibliographie) || '\\emph{À rédiger (650 mots max).}'}

\\section*{Problématique retenue}
\\marginpar{\\footnotesize ${wc('problematique')}/50 mots}
${paras(m.texts.problematique) || '\\emph{À rédiger (50 mots max).}'}

\\section*{Objectifs du TIPE}
\\marginpar{\\footnotesize ${wc('objectifs')}/100 mots}
${paras(m.texts.objectifs) || '\\emph{À rédiger (100 mots max).}'}

\\section*{Liste des références bibliographiques}
${refs ? '\\begin{itemize}[leftmargin=2.2em]\n' + refs + '\n\\end{itemize}' : '\\emph{Entre 2 et 10 références attendues.}'}
${m.groupe?.actif ? `\n\\section*{Liste des membres du groupe}\n${texEscape(m.groupe.membres.join(', ')) || '\\emph{À compléter.}'}\n` : ''}
\\end{document}
`);
}
/* dot.tex exports the SCEI DOT only ([n] : [période] : texte); internal planning (dotMilestones) is never exported */
function buildDotTex() {
  const d = dotModel().dotScei;   // same projection as tex/dot.json
  const v = dotValidation();
  const draft = v.DB.length ? `% BROUILLON — non conforme au standard SCEI :\n${v.DB.map(x => '%   - ' + x.msg).join('\n')}\n` : '';
  const list = d.map((j, i) => `  \\item[{[${i + 1}]}] \\textbf{[${texEscape(j.periode || '?')}]} : ${texEscape(j.texte)}`).join('\n');
  return withUnicode(`% dot.tex — généré par TIPE Workspace le ${nowStamp()}
% Source : tex/dot.json (dotScei). Le planning interne (dotMilestones) n'est jamais exporté.
${draft}\\documentclass[11pt,a4paper]{article}
\\usepackage[utf8]{inputenc}
\\usepackage[T1]{fontenc}
\\usepackage[french]{babel}
\\usepackage[margin=2cm]{geometry}
\\usepackage{amsmath,amssymb}
\\usepackage{enumitem}
\\title{\\textbf{DOT — Déroulé Opérationnel du TIPE}\\\\\\large ${texEscape(ws.title || '')}}
\\author{${texEscape(ws.student || 'Candidat')}}
\\date{TIPE ${texEscape(TIPE_YEAR.replace('-', '--'))}}
\\begin{document}
\\maketitle

${list ? '\\begin{itemize}[leftmargin=2.2em, itemsep=4pt]\n' + list + '\n\\end{itemize}' : '\\emph{4 à 8 faits marquants attendus.}'}

\\end{document}
`);
}
async function confirmNonConforming(issues, what) {
  if (!issues.length) return true;
  return confirmModal(`Export ${what} non conforme`,
    `${issues.length} règle(s) SCEI non respectée(s) :\n• ${issues.map(x => x.msg).join('\n• ')}\n\nExporter quand même en brouillon (en-tête « BROUILLON » dans le fichier) ?`, 'Exporter en brouillon');
}
async function exportMcotTex() {
  if (!dirHandle) { toast('Ouvrez d\'abord un workspace', 'warn'); return; }
  const v = sceiValidation();
  if (!(await confirmNonConforming(v.B, 'mcot.tex'))) return;
  if (!(await saveWorkspaceIndex())) { toast('Export annulé : fichier modifié hors de l\'interface, réessayez après son rechargement', 'warn'); return; }   // tex/mcot.json d'abord : le .tex vient du même état
  await writeWorkspaceFile('tex/mcot.tex', buildMcotTex());
  ws.mcotStatus.lastExport = new Date().toISOString(); markDirty();
  toast(v.B.length ? 'mcot.tex exporté (brouillon)' : 'mcot.tex exporté — conforme SCEI', v.B.length ? 'warn' : 'ok');
}
async function exportDotTex(silent = false) {
  if (!dirHandle) { if (!silent) toast('Ouvrez d\'abord un workspace', 'warn'); return; }
  const v = dotValidation();
  if (!silent && !(await confirmNonConforming(v.DB, 'dot.tex'))) return;
  if (!(await saveWorkspaceIndex())) { if (!silent) toast('Export annulé : fichier modifié hors de l\'interface, réessayez après son rechargement', 'warn'); return; }   // tex/dot.json d'abord
  await writeWorkspaceFile('tex/dot.tex', buildDotTex());
  if (!silent) toast(v.DB.length ? 'dot.tex exporté (brouillon)' : 'dot.tex exporté — conforme SCEI', v.DB.length ? 'warn' : 'ok');
}
const scheduleDotExport = debounce(() => exportDotTex(true), 2500);

function openA4Preview() {
  const page = h('div', { class: 'a4' },
    h('h1', {}, 'Mise en Cohérence des Objectifs du TIPE'),
    h('div', { class: 'sub' }, `${ws.student || 'Candidat'} · TIPE ${TIPE_YEAR} · Thème : « ${THEME} »`),
    h('h2', {}, 'Titre'), h('p', {}, ws.title || '—'),
    h('h2', {}, 'Positionnement thématique'), h('p', {}, posList().map((p, i) => `${i + 1}. ${posLabel(p)}`).join('   ') || '—'),
    h('h2', {}, 'Mots-clés'), h('p', {}, h('b', {}, 'FR : '), ws.keywords.fr.filter(Boolean).join(', ') || '—'), h('p', {}, h('b', {}, 'EN : '), ws.keywords.en.filter(Boolean).join(', ') || '—'),
    h('h2', {}, 'Bibliographie commentée'), ...(texts.bibliographie.trim() ? texts.bibliographie.trim().split(/\n{2,}/).map(p => h('p', {}, p)) : [h('p', {}, '—')]),
    h('h2', {}, 'Problématique retenue'), h('p', {}, texts.problematique || '—'),
    h('h2', {}, 'Objectifs du TIPE'), ...(texts.objectifs.trim() ? texts.objectifs.trim().split(/\n{2,}/).map(p => h('p', {}, p)) : [h('p', {}, '—')]),
    h('h2', {}, 'Liste des références bibliographiques'),
    ...(ws.sources.length ? ws.sources.map((s, i) => h('p', {}, `[${i + 1}] ${formatRef(s)}`)) : [h('p', {}, '—')]),
    ...(ws.groupe.actif ? [h('h2', {}, 'Liste des membres du groupe'), h('p', {}, ws.groupe.membres.join(', ') || '—')] : []),
    h('h2', {}, 'DOT — Déroulé opérationnel'),
    ...(ws.dotScei.length ? ws.dotScei.map((j, i) => h('p', {}, `[${i + 1}] : [${j.periode || '?'}] : ${j.texte}`)) : [h('p', {}, '—')]));
  const wrap = h('div', { style: 'background:#555; padding:16px; overflow:auto' }, page);
  openModal({ title: 'Aperçu A4 (Computer Modern)', body: wrap, wide: true, actions: [{ label: 'Copier le LaTeX', onClick: () => { copyText(buildMcotTex(), 'mcot.tex copié'); return false; } }, { label: 'Fermer', cls: 'primary' }] });
}
function openInOverleaf() {
  $('#overleafSnip').value = encodeURIComponent(buildMcotTex());
  $('#overleafForm').submit();
  toast('Ouverture d\'Overleaf dans un nouvel onglet…');
}

