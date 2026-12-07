# Afnane.lu — site du Centre islamique et culturel Afnane (Differdange)

Site vitrine de la mosquée Afnane, en cinq langues (français, arabe, anglais, bosniaque, luxembourgeois), construit avec **Next.js** et exporté en **pages statiques** : aucune base de données, aucun formulaire, aucun serveur à maintenir. Il est conforme au cahier des charges de décembre 2026.

## Démarrer

```bash
npm install
npm run dev        # http://localhost:3000/fr/
npm run build      # génère le site statique dans out/ et affiche sa taille
```

Node.js 22.6 ou plus récent est nécessaire.

## Où modifier quoi

| Je veux changer… | Fichier |
|---|---|
| E-mail, adresse, téléphone, liens WhatsApp / Facebook, IBAN, infos légales | `src/config/site.ts` |
| Le texte d'une page (français) | `content/fr/<page>.md` |
| Une traduction de page | `content/<langue>/<page>.md` (même nom que la version française) |
| Les textes de l'accueil, du menu, des boutons | `src/i18n/dictionaries/<langue>.ts` |
| Domaines d'action, activités | `src/data/domaines.yaml`, `src/data/activites.yaml` |
| FAQ | `src/data/faq.yaml` |
| Liste des documents PDF | `src/data/documents.yaml` + fichier dans `public/documents/<catégorie>/` |
| Photos du slider | `assets/slider/slide-1.jpg` … (voir `assets/slider/SOURCES.md`) |
| Menu, pages masquées | `src/config/navigation.ts` |
| Langues affichées dans le sélecteur | `src/i18n/config.ts` (`enabled`) |
| Couleurs, mise en page | `src/styles/globals.css` |

Tous ces fichiers se modifient directement depuis l'interface web de GitHub (icône crayon).

Les valeurs marquées **À COMPLÉTER** attendent les contenus du centre.

### Pages et traductions

- Les adresses sont identiques dans toutes les langues : `/fr/le-centre/`, `/ar/le-centre/`, etc.
- Une page Markdown absente dans une langue est affichée en français, avec un bandeau « pas encore traduit ».
- Si une langue n'est pas prête au moment de la mise en ligne, passez `enabled: false` dans `src/i18n/config.ts` : elle disparaît du sélecteur.
- Les traductions des menus (`src/i18n/dictionaries/`) sont des **brouillons** à faire relire par un bénévole natif.
- Dans le Markdown, un lien `~/nous-soutenir/faire-un-don` pointe vers la page dans la langue courante ; `{email}` et `{whatsapp}` sont remplacés dans les boutons d'action.

### Documents PDF

- Rangement : `public/documents/association/`, `adhesion/`, `education/`, `dons/`, `mosquee/`, `presentation/`, avec les noms prévus dans `src/data/documents.yaml` (ex. `adhesion/bulletin-adhesion.pdf`).
- Pour mettre à jour un document, remplacez le fichier **sans changer son nom** : les liens partagés sur WhatsApp restent valides.
- Un document absent n'apparaît pas sur le site. La page Documents et la taille de chaque fichier sont générées automatiquement.
- PDF texte (pas de scan), titre renseigné, moins de 1 Mo, jamais de données personnelles.

### Polices

Poppins et Tajawal sont hébergées dans le dépôt (`src/styles/fonts/`), sans appel à Google Fonts. Pour les régénérer : `npm run fonts`.

**Arabswell** (titres arabes) n'est pas incluse : sa licence doit être vérifiée. Une fois validée, ajoutez ses fichiers woff2 dans `src/styles/fonts/` et une règle `@font-face` « Arabswell » dans `src/styles/fonts.css` ; le site l'utilisera automatiquement. Sinon, Tajawal sert de remplacement (ou Bouazzi Maghribi, licence MIT).

## Publication

### Recette sur GitHub Pages

Le workflow `.github/workflows/recette-pages.yml` publie le site à chaque push sur `main`, avec une balise `noindex`.

Avec un compte GitHub gratuit, **GitHub Pages ne publie pas depuis un dépôt privé**. Trois options (point « à trancher » du cahier des charges) : passer en GitHub Pro, rendre le dépôt public (il ne contient aucun secret), ou publier le site compilé dans un second dépôt public. Puis activer Pages : Settings → Pages → Source : **GitHub Actions**.

### Production chez LWS

Le workflow `.github/workflows/production-lws.yml` se lance à la main (onglet Actions → « Production LWS » → Run workflow). Il compile le site et l'envoie par FTPS. Secrets à créer dans Settings → Secrets and variables → Actions : `LWS_FTP_HOST`, `LWS_FTP_USER`, `LWS_FTP_PASSWORD` et, si besoin, `LWS_FTP_DIR` (par défaut `/htdocs/`). Les identifiants ne sont jamais écrits dans le code.

Le fichier `public/.htaccess` force le HTTPS et sert la page 404.

## Choix techniques

- **Next.js 16**, App Router, `output: "export"` : le dossier `out/` contient du HTML pur, hébergeable partout.
- Arabe en miroir complet (`dir="rtl"`, propriétés CSS logiques, slider inversé).
- Horaires : widget **Mawaqit** (`afnane-differdange`), dans la langue de la page.
- Carte : **Leaflet + OpenStreetMap**, sans clé d'API ni cookie.
- QR codes (virement SEPA au format EPC, chaîne WhatsApp) générés à la compilation depuis `src/config/site.ts`.
- Aucun cookie ; seule la langue choisie est mémorisée dans le navigateur.
