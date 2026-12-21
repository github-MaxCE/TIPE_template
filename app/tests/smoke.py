"""Test rapide de l'interface : python app/tests/smoke.py (depuis n'importe où).

Ouvre une copie de index.html dans Chrome, Chromium ou Edge en mode headless, joue le scénario
de smoke.js sur un dossier simulé en mémoire, et affiche PASS/FAIL. Code de sortie 1 en cas d'échec.
"""
import html, os, pathlib, re, shutil, subprocess, sys, tempfile

ROOT = pathlib.Path(__file__).resolve().parents[2]


def find_browser():
    env = os.environ.get
    candidates = [
        env("CHROME_PATH"),
        *(shutil.which(n) for n in ("chromium", "chromium-browser", "google-chrome", "chrome", "msedge")),
        pathlib.Path(env("LOCALAPPDATA", "")) / "Chromium/Application/chrome.exe",
        pathlib.Path(env("PROGRAMFILES", "")) / "Google/Chrome/Application/chrome.exe",
        pathlib.Path(env("PROGRAMFILES(X86)", "")) / "Microsoft/Edge/Application/msedge.exe",
        pathlib.Path("/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"),
        pathlib.Path("/Applications/Chromium.app/Contents/MacOS/Chromium"),
    ]
    for c in candidates:
        if c and pathlib.Path(c).is_file():
            return str(c)
    sys.exit("Aucun navigateur Chromium trouvé : définissez CHROME_PATH.")


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    page = (ROOT / "index.html").read_text(encoding="utf-8")
    page = page.replace("<head>", f'<head><base href="{ROOT.as_uri()}/">'
                        "<script>localStorage.setItem('tipe-tutorial-seen', '1')</script>", 1)  # pas de tutoriel
    page = page.replace("</body>", '<script src="app/tests/smoke.js"></script></body>', 1)
    with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
        tmp = pathlib.Path(tmp)
        (tmp / "smoke.html").write_text(page, encoding="utf-8")
        out, err = tmp / "out.html", tmp / "err.txt"
        with open(out, "w", encoding="utf-8") as fo, open(err, "w", encoding="utf-8") as fe:
            subprocess.run([find_browser(), "--headless=new", "--disable-gpu", "--no-first-run",
                            f"--user-data-dir={tmp / 'profile'}", "--enable-logging=stderr", "--v=0",
                            "--virtual-time-budget=120000", "--dump-dom", (tmp / "smoke.html").as_uri()],
                           stdout=fo, stderr=fe, timeout=180)
        dom, log = out.read_text(encoding="utf-8", errors="replace"), err.read_text(encoding="utf-8", errors="replace")
    m = re.search(r'<pre id="smoke-result">(.*?)</pre>', dom, re.S)
    lines = html.unescape(m.group(1)).splitlines() if m else ["FAIL le scénario n'a pas abouti (aucun résultat)"]
    lines += [f"FAIL console : {l.strip()}" for l in log.splitlines() if "Uncaught" in l]
    print("\n".join(lines))
    sys.exit(1 if any(l.startswith("FAIL") for l in lines) else 0)


if __name__ == "__main__":
    main()
