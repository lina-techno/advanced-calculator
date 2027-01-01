# Calculatrice scientifique

**[Voir l’application sur Vercel](https://scientific-calculator-lina-a760.vercel.app)**
**[Dépôt GitHub](https://github.com/lina-techno/advanced-calculator)**

Calculatrice avec trigonométrie DEG/RAD, logarithmes, puissances, factorielle et mémoire.

## Stack

HTML5, CSS3, JavaScript ES2022, Web Storage, Service Worker et Web App Manifest. Aucun serveur ni compte requis.

## Installation et utilisation

```bash
python -m http.server 8000
```

Ouvrir http://localhost:8000. L’installation PWA est proposée selon le navigateur ; le mode hors ligne est disponible après la première visite. Les données personnelles restent dans le navigateur.

## Structure

- `index.html` : interface responsive.
- `style.css` : design et accessibilité.
- `app.js` : logique métier.
- `pwa.js`, `sw.js`, `manifest.webmanifest` : installation et cache hors ligne.
- `vercel.json` : hébergement statique.

## Déploiement

Projet statique, sans commande de build, sur Vercel.

## Version du 1er janvier 2027

Sources et interface mises à jour à partir de l’archive fournie. Les dépendances générées, caches et secrets locaux sont exclus du dépôt.
