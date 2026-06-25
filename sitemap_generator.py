#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
sitemap_generator.py – erzeugt sitemap.xml für mietkauf-angebote.de

Anpassen: Die Funktionen load_*() unten mit euren echten Datenquellen
(DB-Query, CSV, API) füllen. Aktuell liefern sie Beispieldaten.

Aufruf:  python3 sitemap_generator.py > sitemap.xml
Empfehlung: per Cronjob täglich neu erzeugen.
"""
import sys
from datetime import date
from xml.sax.saxutils import escape

BASE = "https://www.mietkauf-angebote.de"
TODAY = date.today().isoformat()

# --- Datenquellen (HIER an euer System anbinden) ---------------------------
def load_static():
    # (pfad, changefreq, priority)
    return [
        ("/",                 "daily",   "1.0"),
        ("/mietkauf-haus",    "weekly",  "0.8"),
        ("/mietkauf-wohnung", "weekly",  "0.8"),
        ("/ratgeber/",        "weekly",  "0.7"),
    ]

def load_bundeslaender():
    bl = ["baden-wuerttemberg","bayern","berlin","brandenburg","bremen","hamburg",
          "hessen","mecklenburg-vorpommern","niedersachsen","nordrhein-westfalen",
          "rheinland-pfalz","saarland","sachsen","sachsen-anhalt","schleswig-holstein","thueringen"]
    return [(f"/bl/{x}", "weekly", "0.7") for x in bl]

def load_orte():
    # TODO: aus DB ziehen – nur Orte MIT aktiven Angeboten (Thin Content vermeiden!)
    beispiel = ["handeloh","hannover","hamburg","leipzig","muenchen"]
    return [(f"/{x}/", "daily", "0.7") for x in beispiel]

def load_objekte():
    # TODO: aus DB – jedes aktive Objekt; lastmod = letzte Änderung
    beispiel = [("28092043", TODAY), ("28030303", TODAY)]
    return [(f"/detail/?show={oid}", "daily", "0.6", lm) for oid, lm in beispiel]

def load_ratgeber():
    # TODO: aus CMS
    beispiel = ["ratgeber-mietkauf-trotz-schufa","mietkauf-vs-kredit","mietkaufvertrag-checkliste"]
    return [(f"/ratgeber/{x}/", "monthly", "0.6") for x in beispiel]

# --- XML-Ausgabe -----------------------------------------------------------
def url(loc, changefreq, priority, lastmod=TODAY):
    return (f"  <url>\n"
            f"    <loc>{escape(BASE+loc)}</loc>\n"
            f"    <lastmod>{lastmod}</lastmod>\n"
            f"    <changefreq>{changefreq}</changefreq>\n"
            f"    <priority>{priority}</priority>\n"
            f"  </url>")

def main():
    out = ['<?xml version="1.0" encoding="UTF-8"?>',
           '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for loc, cf, pr in load_static():        out.append(url(loc, cf, pr))
    for loc, cf, pr in load_bundeslaender(): out.append(url(loc, cf, pr))
    for loc, cf, pr in load_orte():          out.append(url(loc, cf, pr))
    for loc, cf, pr in load_ratgeber():      out.append(url(loc, cf, pr))
    for loc, cf, pr, lm in load_objekte():   out.append(url(loc, cf, pr, lm))
    out.append('</urlset>')
    sys.stdout.write("\n".join(out) + "\n")

if __name__ == "__main__":
    main()
