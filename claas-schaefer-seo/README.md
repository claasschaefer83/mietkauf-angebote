# claas-schaefer.de/seo

Eigenständiges Projekt (liegt vorerst in diesem Repo). Statisches HTML/CSS, kein Build.

```
seo/index.html        Landingpage SEO-Beratung (Leistungen, Ablauf, Projekt, FAQ, Kontakt)
seo/assets/seo.css    Design-System (CSS-Variablen in :root)
seo/assets/fonts/     Inter woff2, selbst gehostet
```

Deployment: Inhalt von `seo/` nach `claas-schaefer.de/seo/` hochladen.
Vorschau: `python3 -m http.server 8000` in diesem Ordner, dann http://localhost:8000/seo/

## Offen
- Formular-`action` (`/seo/anfrage/`) an Backend/Mail-Handler anschließen.
- `/impressum/` und `/datenschutz/` auf claas-schaefer.de müssen existieren.
- Echte Referenzen/Kennzahlen ergänzen (bewusst keine erfundenen Zahlen).
- Optional: Foto, Preise/Pakete, `og:image`.
