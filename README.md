# LouageGo — landing page officielle

Page d'accueil publique de **LouageGo** (« Le louage, simplifié. ») : React 19 + Vite 7 +
Tailwind CSS 4, compilée en **un seul fichier HTML** (`vite-plugin-singlefile`).

## Développement

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # génère dist/ (index.html autonome + fichiers de public/)
npm run preview   # sert dist/ localement
```

## Déploiement sur Vercel

1. Vercel → **Add New… → Project** → *Import Git Repository* → `louagego-landing`.
   (Si le dépôt n'apparaît pas : GitHub → Settings → Applications → Vercel →
   *Configure* → *Repository access* → ajouter `louagego-landing`.)
2. Réglages détectés automatiquement, à confirmer :
   - Framework preset : **Vite**
   - Build command : `npm run build`
   - Output directory : `dist`
   - Install command : `npm install` (défaut)
3. **Deploy**. Chaque `git push` sur `main` redéploie ensuite automatiquement.

Aucune variable d'environnement n'est nécessaire.

## Identité visuelle

Le logo officiel est la seule source de vérité : `public/logo-louagego-officiel.png`
(fichier fourni par la marque, fond sombre). Il a été **vectorisé** pour être net à toutes
les tailles ; la géométrie vit dans `src/components/ui.tsx` (composant `LogoMark`) et dans
`public/favicon.svg`.

| Fichier | Usage |
| --- | --- |
| `src/components/ui.tsx` → `LogoMark` | marque affichée (navbar, pied de page, maquette téléphone) |
| `public/favicon.svg` | favicon vectoriel (Chrome, Firefox, Safari 16+) |
| `public/favicon.ico` (16/32/48) | favicon de repli |
| `public/favicon-16.png`, `favicon-32.png` | favicons PNG |
| `public/apple-touch-icon.png` (180, pleine surface) | écran d'accueil iOS |
| `public/icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | manifeste / Android |
| `public/manifest.webmanifest` | installation « écran d'accueil » |
| `public/og-image.png` (1200 × 630) | aperçu lors des partages (Open Graph / Twitter) |

Couleurs de la marque : dégradé `#FFC349` → `#F49C14`, glyphe blanc, fond de page `#071014`.

Pour régénérer les icônes après un changement de logo : remplacer `public/favicon.svg`
puis relancer `node scripts/build-icons.mjs` (voir ce script).
