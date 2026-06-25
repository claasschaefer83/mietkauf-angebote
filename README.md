# mietkauf-angebote.de – SEO- & Conversion-Update

## Was neu ist

### 1. Self-hosted Fonts (DSGVO + Performance)
- `assets/fonts/inter-*.woff2` (400/600/700/800, zusammen ~96 KB)
- `@font-face` steht oben in `style.css`, kein Google-Fonts-Request mehr
- Font-Preload + `fetchpriority="high"` aufs LCP-Bild in jeder Seite
- **To-do:** Tracking/Pixel erst nach Cookie-Consent laden (rechtlich prüfen)

### 2. Zwei-Schritt-Lead-Formular (A/B-testbar)
- Schritt 1: 1-Klick-Auswahl (Haus/Wohnung/…) → erzeugt Commitment
- Schritt 2: Name, PLZ, E-Mail
- Auswahl landet im Hidden-Feld `interesse`; Detailseite zusätzlich `objekt`
- Logik in `app.js` (`.lead-steps`)
- **A/B-Test:** Variante B = altes 1-Schritt-Formular gegen dieses testen.
  Messt die Abschlussrate (Submit / Sichtkontakt Formular).

### 3. Exit-Intent-Layer
- Auf Startseite, Bundesland- und Ortsseiten
- Feuert einmal pro Session (sessionStorage), nur Desktop (mouseout nach oben)
- Nur E-Mail → niedrigste Hürde für Soft-Leads

### 4. robots.txt + sitemap.xml
- `robots.txt` mit Sitemap-Verweis und Disallow für Funktionsseiten
- `sitemap.xml` = Beispiel; **`sitemap_generator.py` an eure DB anbinden**
  (Funktionen `load_orte()`, `load_objekte()` etc.) und per Cron täglich erzeugen
- Wichtig: Nur Orte MIT aktiven Angeboten in die Sitemap → kein Thin Content

### 5. Ratgeber-Template
- `ratgeber-mietkauf-trotz-schufa.html` als Muster für den Content-Hub
- Article- + FAQ-Schema, Inhaltsverzeichnis, interne Verlinkung zu Angeboten,
  Inline-CTA, Related-Posts
- Liegt unter `/ratgeber/<slug>/` → Pfade zu assets sind `../assets/...`
- Weitere Artikel nach diesem Muster: „Mietkauf vs. Kredit", „Vertrags-Checkliste"

## Deployment-Hinweise
- Pfade sind relativ (`assets/...`); Ratgeber nutzt `../assets/...`
- Form-`action="/lead/"` an euer Backend anpassen
- Bildpfade (`anzeigen/...`, `locked.png`) an euer System anpassen
- Logo: aktuell CSS-Platzhalter „MK" – finales SVG/PNG einsetzbar

## Noch offene Empfehlungen (nicht umgesetzt)
- AggregateRating-Schema, sobald ihr Bewertungen sammelt (Sterne im Snippet)
- Trust-Siegel am Formular (Proven Expert / Trusted Shops), falls vorhanden
- Core Web Vitals nach Livegang in der Search Console beobachten
