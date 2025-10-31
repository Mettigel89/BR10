# Bereitstellungsraum – Scanner (v22b)
- **Nur QR-Scannen** (kein Erstellen). Für die QR-Erstellung gibt es ein eigenes Tool (zweite ZIP).
- **PDF-Export**: Lagemeldung, Abschlussbericht, Auftrag.
- **Einstellungen**: Dark Mode. iPad: Wake-Lock & Schließschutz.

## GitHub Pages Deploy
1. Ordner als Repo pushen.
2. Settings → Pages → Deploy from a branch → `main` → Root.
3. **GitHub Actions** lädt automatisch **jsQR** in `assets/vendor/jsQR.min.js`.
4. Seite 1× online öffnen (2–5 s) → SW cached → danach offline nutzbar.
