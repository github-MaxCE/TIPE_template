#!/bin/bash
# Installe LaTeX dans une session cloud (Ubuntu/Debian, environ une minute). Ne fait rien s'il est déjà là.
set -euo pipefail
command -v latexmk >/dev/null && command -v pdflatex >/dev/null && command -v pdftoppm >/dev/null && exit 0
command -v apt-get >/dev/null || { echo "Ce script est prévu pour Ubuntu/Debian." >&2; exit 1; }
SUDO=""; [ "$(id -u)" -eq 0 ] || SUDO="sudo"
$SUDO apt-get update -q || true   # un dépôt tiers injoignable ne doit pas bloquer l'installation
$SUDO env DEBIAN_FRONTEND=noninteractive apt-get install -y -q --no-install-recommends \
  latexmk lmodern cm-super texlive-latex-extra texlive-pictures \
  texlive-science texlive-lang-french texlive-fonts-recommended poppler-utils
