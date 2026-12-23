"""Génère tex/mcot.tex et tex/dot.tex sans ouvrir l'interface : python app/export_tex.py

Charge index.html dans un navigateur Chromium headless, lui donne les JSON du dossier et écrit ce que produisent
ses propres générateurs (app/js/05_tex.js). Affiche aussi les règles SCEI non respectées, comme l'interface.
Les JSON existants ne sont jamais modifiés.

  --init   crée d'abord les JSON et les notes qui manquent (comme la première ouverture de l'interface)
"""
import base64, json, pathlib, re, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "app" / "tests"))
from smoke import find_browser  # noqa: E402

JSONS = ("workspace.json", "tex/mcot.json", "tex/dot.json")
SCRIPT = """(async () => {
  const files = __FILES__, out = {};
  const dir = (name, pre) => ({
    kind: 'directory', name,
    async getDirectoryHandle(n) { return dir(n, pre + n + '/'); },
    async getFileHandle(n, { create } = {}) {
      const k = pre + n;
      if (!(k in files)) { if (!create) throw new DOMException(n, 'NotFoundError'); files[k] = ''; }
      return {
        kind: 'file', name: n,
        async getFile() { return { name: n, size: files[k].length, lastModified: 0, async text() { return files[k]; } }; },
        async createWritable() { let s = ''; return { async write(c) { s += c; }, async close() { files[k] = s; } }; }
      };
    },
    async removeEntry() {}, async *entries() {}
  });
  try {
    dirHandle = dir('ws', '');
    await mountWorkspace();
    out.invalid = [...blockedJson];
    out.tex = { 'tex/mcot.tex': buildMcotTex(), 'tex/dot.tex': buildDotTex() };
    out.issues = { MCOT: sceiValidation().B.map(x => x.msg), DOT: dotValidation().DB.map(x => x.msg) };
    out.files = files;
  } catch (e) { out.error = String(e.stack || e); }
  const bytes = new TextEncoder().encode(JSON.stringify(out));
  let bin = ''; for (const b of bytes) bin += String.fromCharCode(b);
  document.body.append(Object.assign(document.createElement('pre'), { id: 'export-result', textContent: btoa(bin) }));
})();"""


def run_interface(files):
    data = json.dumps(files).replace("<", "\\u003c")
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    page = page.replace("<head>", f'<head><base href="{ROOT.as_uri()}/">'
                        "<script>localStorage.setItem('tipe-tutorial-seen', '1')</script>", 1)
    page = page.replace("</body>", "<script>" + SCRIPT.replace("__FILES__", data) + "</script></body>", 1)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        tmp = pathlib.Path(tmp)
        (tmp / "export.html").write_text(page, encoding="utf-8")
        with open(tmp / "out.html", "wb") as fo:
            subprocess.run([find_browser(), "--headless=new", "--disable-gpu", "--no-first-run",
                            f"--user-data-dir={tmp / 'profile'}", "--virtual-time-budget=20000", "--dump-dom",
                            (tmp / "export.html").as_uri()], stdout=fo, stderr=subprocess.DEVNULL, timeout=120)
        dom = (tmp / "out.html").read_text(encoding="utf-8", errors="replace")
    m = re.search(r'<pre id="export-result">([A-Za-z0-9+/=]+)</pre>', dom)
    if not m:
        sys.exit("Échec : l'interface n'a rien renvoyé. Lancez python app/tests/smoke.py pour diagnostiquer.")
    out = json.loads(base64.b64decode(m.group(1)))
    if out.get("error"):
        sys.exit("Échec dans l'interface : " + out["error"])
    if out["invalid"]:
        sys.exit("JSON invalide, rien n'est écrit : " + ", ".join(out["invalid"]))
    return out


def write(rel, text):
    path = ROOT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(text, encoding="utf-8", newline="\n")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    init = "--init" in sys.argv[1:]
    missing = [p for p in JSONS if not (ROOT / p).is_file()]
    if missing and not init:
        sys.exit("Absent : " + ", ".join(missing) + ". Relancez avec --init pour le créer.")
    known = [p for p in (*JSONS, ".claude/THEME.md") if (ROOT / p).is_file()]
    out = run_interface({p: (ROOT / p).read_text(encoding="utf-8") for p in known})
    if init:
        for rel, text in out["files"].items():
            if not (ROOT / rel).exists():
                write(rel, text)
                print("créé :", rel)
    for rel, text in out["tex"].items():
        path = ROOT / rel
        old = path.read_text(encoding="utf-8") if path.is_file() else ""
        if old.split("\n")[1:] == text.split("\n")[1:]:   # la 1re ligne ne contient que la date
            print("inchangé :", rel)
        else:
            write(rel, text)
            print("écrit :", rel)
    for doc, issues in out["issues"].items():
        print(f"{doc} : " + ("conforme SCEI" if not issues else "BROUILLON, règles non respectées :"))
        for i in issues:
            print("  -", i)


if __name__ == "__main__":
    main()
