# Afnane.lu : site du Centre islamique et culturel Afnane (Differdange)

Site vitrine de la mosquée Afnane, en cinq langues (français, arabe, anglais, bosniaque, luxembourgeois), conforme au cahier des charges de décembre 2026 :

- **site statique** généré par **Astro** à partir de fichiers Markdown, sans base de données ni formulaire ;
- contenus **modifiables depuis l'interface web de GitHub** ;
- **recette** sur GitHub Pages, **production** chez LWS (formule gratuite, 1 Go).

Recette : https://ayoubzahri.github.io/afnane-site/

## Modifier le site (sans rien installer)

1. Ouvrez le fichier sur github.com, puis cliquez sur l'icône **crayon** (Edit).
2. Modifiez le texte, puis cliquez sur **Commit changes**.
3. Environ deux minutes plus tard, la recette est à jour.

| Je veux changer… | Fichier |
|---|---|
| E-mail, téléphone, adresse, position sur la carte, bus, parking | `src/data/site.yaml` |
| Liens WhatsApp, Facebook, Shoura, Waqf | `src/data/site.yaml` (rubrique `liens`) |
| IBAN, BIC, référence de virement | `src/data/site.yaml` (rubrique `banque`), puis régénérer le QR code (voir plus bas) |
| Mentions légales (RCS, responsable) | `src/data/site.yaml` (rubrique `legal`) et `src/content/pages/<langue>/mentions-legales.md` |
| Le texte d'une page | `src/content/pages/<langue>/<page>.md` |
| Les textes de l'accueil, du menu, des boutons | `src/i18n/<langue>.yaml` |
| Domaines d'action | `src/data/domaines.yaml` |
| Activités | `src/data/activites.yaml` |
| FAQ | `src/data/faq.yaml` |
| Documents PDF | `public/documents/<catégorie>/` et `src/data/documents.yaml` |
| Photos du slider | `src/assets/slider/` (voir plus bas) |
| Masquer ou afficher une page du menu | `src/data/menu.yaml` (`masquee: true`) |
| Masquer une langue | `src/data/site.yaml` (rubrique `langues`, `false`) |

Les valeurs marquées **À COMPLÉTER** attendent les informations du centre.

### Les pages (Markdown)

Chaque page existe une fois par langue, sous le même nom : `src/content/pages/fr/contact.md`, `src/content/pages/ar/contact.md`… Le nom reprend l'adresse de la page, avec `--` à la place de `/` (la page `/fr/le-centre/qui-sommes-nous/` est le fichier `le-centre--qui-sommes-nous.md`).

En haut de chaque fichier, entre les lignes `---` :

```yaml
---
title: "Titre de la page"
intro: "Paragraphe d'introduction, sous le titre."
action: { label: "Texte du bouton en bas de page", href: "~/nous-soutenir/devenir-adherent" }
---
```

Puis le texte en Markdown : `## Sous-titre`, `**gras**`, `- liste`, `[lien](~/contact)`.

- `~/contact` renvoie vers la page Contact dans la langue de la page.
- `{email}` et `{whatsapp}` sont remplacés par l'adresse e-mail et le lien WhatsApp de `site.yaml`.
- Le français est la langue de référence : on écrit d'abord en français, puis un bénévole natif traduit et relit (pas de traduction automatique). Si un fichier manque dans une langue, la version française s'affiche avec un bandeau « pas encore traduit ».
- Les termes récurrents (salat, Jumu'a, maqraa, zakat, sadaqa, adhérent, ASBL) ont une traduction fixée dans `src/data/glossaire.yaml` : utilisez toujours ces formes.
- Si une langue n'est pas prête pour la mise en ligne, passez-la à `false` dans `site.yaml` : elle disparaît du sélecteur.

### Les documents PDF

- Rangement : `public/documents/association/`, `adhesion/`, `education/`, `dons/`, `mosquee/`, `presentation/`, avec les noms prévus dans `src/data/documents.yaml` (par exemple `adhesion/bulletin-adhesion.pdf`).
- Pour mettre à jour un document, remplacez le fichier **sans changer son nom** (Add file → Upload files, même nom) : les liens partagés sur WhatsApp restent valides.
- Un document absent n'apparaît pas sur le site. La page Documents et la taille de chaque fichier sont générées à la compilation.
- Les PDF sont en français uniquement ; dans les autres langues, chaque lien porte la mention « en français ».
- PDF texte (pas de scan), titre renseigné, moins de 1 Mo, jamais de données personnelles.

### Les photos du slider

Déposez dans `src/assets/slider/` des photos de La Mecque ou de lieux saints nommées `slide-1.jpg`, `slide-2.jpg`, `slide-3.jpg`, `slide-4.jpg` (au moins 1920 × 800 px, libres de droits ou sous licence). Elles sont converties en WebP de 1600 px à la compilation. Notez leur source dans `src/assets/slider/SOURCES.md`. Tant qu'une photo manque, la diapositive affiche l'arche dorée du logo.

### QR codes

Le QR code de virement SEPA et celui de la chaîne WhatsApp sont des images générées une fois (`public/images/qr/`). Après un changement d'IBAN ou de lien WhatsApp, lancez `npm run qr` sur un ordinateur (ou demandez au responsable du site) et validez les nouvelles images.

## Pour les développeurs

```bash
npm install
npm run dev      # http://localhost:4321/fr/
npm run build    # site statique dans dist/, taille affichée à la fin
npm run check    # vérification des types
```

Node.js 22.23 ou plus récent.

- **Astro 7**, pages générées depuis `src/pages/[lang]/` ; aucun framework côté navigateur, seulement de petits scripts (slider, menu, langue, carte, copie de l'IBAN).
- Arabe en miroir complet (`dir="rtl"`, propriétés CSS logiques, slider inversé).
- Horaires : widget **Mawaqit** (`afnane-differdange`) dans la langue de la page.
- Carte : **Leaflet + OpenStreetMap**, sans clé d'API ni cookie, chargée à l'approche.
- Polices **Poppins** et **Tajawal** hébergées dans le dépôt (`src/styles/fonts/`), sans Google Fonts (`npm run fonts` pour les régénérer). **Arabswell** n'est pas incluse tant que sa licence n'est pas vérifiée : ajoutez ses fichiers woff2 et une règle `@font-face` « Arabswell » dans `src/styles/fonts.css`, les titres arabes l'utiliseront automatiquement.
- Aucun cookie ; seule la langue choisie est mémorisée dans le navigateur.

## Publication

### Recette (GitHub Pages)

`.github/workflows/recette-pages.yml` publie le site à chaque modification de `main`, avec une balise `noindex` et un `robots.txt` qui interdit le référencement.

### Production (LWS)

`.github/workflows/production-lws.yml` se lance à la main (onglet **Actions** → « Production LWS » → **Run workflow**) : il compile le site et l'envoie par FTPS. Secrets à créer dans Settings → Secrets and variables → Actions : `LWS_FTP_HOST`, `LWS_FTP_USER`, `LWS_FTP_PASSWORD` et, si besoin, `LWS_FTP_DIR` (par défaut `/htdocs/`). Les identifiants ne sont jamais écrits dans le code.

`public/.htaccess` force le HTTPS et sert la page 404 chez LWS.
