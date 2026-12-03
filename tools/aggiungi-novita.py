#!/usr/bin/env python3
"""Adds a changelog entry to js/novita.js with the current date and time.

Usage (from the project folder):
    python3 tools/aggiungi-novita.py 1.0.1 "Aggiunta pagina login"
"""
import json
import sys
from datetime import datetime
from pathlib import Path

MARKER = "  // NUOVE VOCI: lo script inserisce qui sotto.\n"
FILE = Path(__file__).resolve().parent.parent / "js" / "novita.js"


def main():
    if len(sys.argv) != 3 or not sys.argv[1].strip() or not sys.argv[2].strip():
        print('Uso: python3 tools/aggiungi-novita.py <versione> "<descrizione>"')
        sys.exit(1)

    versione = sys.argv[1].strip()
    descrizione = sys.argv[2].strip()
    # Local time with UTC offset, e.g. 2026-12-03T19:55+01:00
    data = datetime.now().astimezone().isoformat(timespec="minutes")

    testo = FILE.read_text(encoding="utf-8")
    if MARKER not in testo:
        print("Segnaposto non trovato in js/novita.js: nessuna modifica fatta.")
        sys.exit(1)

    voce = (
        "  {\n"
        f"    versione: {json.dumps(versione, ensure_ascii=False)},\n"
        f"    descrizione: {json.dumps(descrizione, ensure_ascii=False)},\n"
        f'    data: "{data}",\n'
        "  },\n"
    )

    FILE.write_text(testo.replace(MARKER, MARKER + voce, 1), encoding="utf-8")
    print(f"Aggiunta: {versione} - {descrizione} ({data})")


main()
