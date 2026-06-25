# mietkauf-angebote.de – Projektkontext für Claude Code

Statische Website + Mitgliederbereich für ein Mietkauf-Immobilienportal.
Reines HTML/CSS/JS, kein Build-Schritt, keine Frameworks. Sprache: Deutsch.

## Schnellstart
```bash
python3 dev-server.py      # lokaler Vorschau-Server auf http://localhost:8000
```
Alternativ: `npx serve` oder `python3 -m http.server 8000`.

## Projektstruktur
```
index.html                       Startseite (Angebote, FAQ, Lead-Formular)
bl-niedersachsen.html            Bundesland-Seite (Landkreis-Auswahl)
handeloh.html                    Orts-/Stadtseite (Listings + lokales SEO)
detail-28092043.html            Objekt-Detailseite (Galerie gesperrt + Lead)
ratgeber/                        SEO-Ratgeberartikel (Content-Hub)
mitglieder/                      Mitgliederbereich (hinter Login, noindex)
  dashboard.html                 Übersicht
  anfragen.html                  Immobilien-Anfragen + "Neue Anfrage"-Modal
  premium-tool.html              3-Schritt-Tool: Fremd-Inserat eintragen
  downloads.html                 Vertragsdokumente / Checklisten
  infobereich.html               Themen-FAQ
assets/
  style.css                      Design-System (CSS-Variablen, Komponenten)
  member.css                     App-Shell des Mitgliederbereichs
  app.js                         Öffentlich: Nav, 2-Schritt-Form, Exit-Intent
  member.js                      Mitglieder: Sidebar, Modals, Stepper
  fonts/                         Inter woff2 (selbst gehostet, DSGVO)
robots.txt, sitemap.xml          SEO
sitemap_generator.py             Sitemap aus DB erzeugen (anzupassen)
```

## Design-System
Alle Farben/Radien/Schatten sind CSS-Variablen in `assets/style.css` (`:root`).
Wichtigste: `--blue-900..50`, `--green-700..100`, `--cta` (Orange).
`member.css` und `ratgeber` bauen darauf auf – Variablen nicht duplizieren,
sondern wiederverwenden. Schrift: Inter, lokal via `@font-face`.

## Konventionen
- Jede Seite: genau eine `<h1>`, Meta-Title + -Description, Canonical.
- Öffentliche Seiten: `index,follow`. Mitgliederbereich: `noindex,nofollow`.
- Strukturierte Daten (JSON-LD) im `<head>`: Organization/FAQ/Breadcrumb/Article.
- Pfade relativ. Seiten in Unterordnern nutzen `../assets/...`.
- Mobil-first: Breakpoints bei 900/860/760 px. Immer mit testen.

## Bekannte TODOs / nicht umgesetzt (bewusst)
- Inhalte im Mitgliederbereich sind statische Platzhalter -> Backend muss sie
  dynamisch füllen; Bereiche gehören hinter echten Login.
- Formular-`action`-Pfade (`/lead/`, `/premium/...`) ans Backend anschließen.
- `sitemap_generator.py`: Funktionen `load_orte()`/`load_objekte()` an echte
  Datenquelle anbinden; nur Orte MIT Angeboten aufnehmen (kein Thin Content).
- Bildpfade (`anzeigen/...`, `locked.png`) existieren noch nicht real.
- Logo ist aktuell CSS-Platzhalter "MK" -> finales SVG/PNG einsetzen.
- Vor Livegang: Tracking/Pixel erst nach Cookie-Consent laden (rechtlich prüfen).

## Aufgaben, bei denen Hilfe wahrscheinlich gebraucht wird
- Weitere Ratgeberartikel nach Muster `ratgeber/ratgeber-mietkauf-trotz-schufa.html`.
- Weitere Orts-/Bundeslandseiten generieren (Muster: `handeloh.html` / `bl-niedersachsen.html`).
- Login-/Registrierungsseite + Anfrage-Detailansicht (Konversationsverlauf).
- Anbindung an ein CMS/Backend.
