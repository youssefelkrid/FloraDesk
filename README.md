# 🌿 FloraDesk — Gestion d'inventaire de pépinière

Application web **100 % Vanilla JS** (sans framework) pour digitaliser la gestion quotidienne du stock de la pépinière **FloraDesk** : suivi de l'inventaire, alertes de stock critique, météo en temps réel et indicateurs clés.

🔗 **Démo en ligne** : [https://VOTRE-LIEN-DEPLOIEMENT](https://VOTRE-LIEN-DEPLOIEMENT)
📦 **Dépôt GitHub** : [https://github.com/VOTRE-USER/floradesk](https://github.com/VOTRE-USER/floradesk)
📋 **Tableau de suivi (Jira / GitHub Projects)** : [LIEN]

![Aperçu de l'application](./assets/screenshots/desktop.png)

---

## 📌 Contexte

Le suivi des stocks se faisait sur papier, ce qui entraînait des erreurs de comptage, des ruptures imprévues et une difficulté à anticiper l'arrosage selon la météo locale. FloraDesk répond à ces problèmes avec une interface simple, rapide et accessible.

## ✨ Fonctionnalités

### 📊 Tableau de bord & KPIs
Calculés dynamiquement avec `reduce` et `filter` :
- Nombre total de **références**
- **Quantité globale** d'unités en stock
- **Valeur financière** totale de l'inventaire (en DH)

### 🌦️ Widget météo par ville
- Sélection ou saisie d'une ville (Rabat, Casablanca, Agadir, Marrakech, Safi, Nador, Youssoufia, Meknès…)
- Température actuelle, vitesse du vent, précipitations
- **Conseil d'entretien automatique** (ex. : « Risque de pluie : réduire l'arrosage extérieur »)
- États gérés : **loader**, **message d'erreur** (échec réseau / ville introuvable) via `try / catch`
- API : [Open-Meteo](https://open-meteo.com/) (gratuite, sans clé API)

### 🪴 Gestion de l'inventaire (CRUD)
- **Chargement** initial depuis `plants.json` avec `fetch` (async / await)
- **Affichage** en grille responsive de cartes, sans rechargement de page
- **Ajout** via formulaire accessible, validé par **Regex**
- **Modification** avec pré-remplissage du formulaire / modale et mise à jour immédiate du state et du DOM
- **Suppression** avec confirmation préalable
- **Badge « Stock critique »** automatique quand `quantité <= 5`

### 🔍 Recherche, filtres & tri
- Recherche dynamique par nom commun ou scientifique
- Filtre par catégorie (Plante d'intérieur, Aromatique, Arbre fruitier, Succulente…)
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) et quantité
- **Empty state** adapté (inventaire vide ou aucun résultat)

### 🎁 Bonus réalisés
- [x] Déploiement en ligne ([GitHub Pages / Netlify / Vercel])
- [x] Persistance **localStorage** (inventaire + dernière ville météo)
- [ ] Suivi d'arrosage par dates
- [ ] Vente rapide + chiffre d'affaires
- [ ] Export CSV

> Cochez uniquement ce que vous avez réellement implémenté.

---

## 🛠️ Stack technique

| Domaine | Choix |
|---|---|
| Structure | HTML5 sémantique |
| Style | CSS3 / Tailwind CSS *(à adapter)* |
| Logique | JavaScript ES6+ (modules, async/await) |
| Données | `plants.json` + `localStorage` |
| API externe | Open-Meteo (Forecast + Geocoding) |
| Versioning | Git / GitHub, commits conventionnels |
| Gestion de projet | Agile (Jira / GitHub Projects) |

---

## 🗂️ Architecture du projet

```
FloraDesk/
│
├── CSS/
│
├── DATA/
│   └── plants.json
│
├── img/
│
├── js/
│   ├── Ajouter.js
│   ├── api.js
│   ├── CRUD.js
│   ├── main.js
│   ├── Meteo.js
│   ├── plants.js
│   ├── static.js
│   └── validation.js
│
├── index.html
│
└── README.md

**Principe** : séparation claire entre **données** (`state`, `storage`), **API** (`api`) et **rendu DOM** (`render`), avec des fonctions courtes et bien nommées.

---

## 🚀 Installation & lancement

```bash
# 1. Cloner le dépôt
git clone https://github.com/VOTRE-USER/floradesk.git
cd floradesk

# 2. Lancer un serveur local (fetch ne fonctionne pas via file://)
# Option A : extension VS Code « Live Server »
# Option B :
npx serve .
# Option C :
python -m http.server 5500
```

Puis ouvrir `http://localhost:5500` dans le navigateur.

> ⚠️ Le chargement de `plants.json` avec `fetch` nécessite un serveur HTTP local.

---

## 🧩 Modèle de données

Exemple d'objet dans `plants.json` :

```json
{
  "id": 1,
  "name": "Lavande",
  "scientificName": "Lavandula angustifolia",
  "category": "Aromatique",
  "exposure": "Plein soleil",
  "quantity": 12,
  "price": 45,
  "image": "https://exemple.com/lavande.jpg"
}
```

---

## ✅ Validation du formulaire (Regex)

| Champ | Règle | Exemple de Regex |
|---|---|---|
| Nom | Lettres, espaces, tirets, apostrophes (2–50) | `/^[A-Za-zÀ-ÿ\s'-]{2,50}$/` |
| Catégorie | Valeur obligatoire dans la liste | — |
| Exposition | Valeur obligatoire dans la liste | — |
| Quantité | Entier positif ou nul | `/^\d+$/` |
| Prix unitaire | Nombre positif (2 décimales max) | `/^\d+(\.\d{1,2})?$/` |
| URL image | Optionnelle, URL http(s) valide | `/^(https?:\/\/.+\.(jpg\|jpeg\|png\|webp\|gif\|svg))?$/i` |

> Adaptez ce tableau aux Regex réellement utilisées dans `validators.js`.

---

## 🌐 API météo (Open-Meteo)

1. **Géocodage** de la ville :
   `https://geocoding-api.open-meteo.com/v1/search?name={ville}&count=1`
2. **Météo actuelle** :
   `https://api.open-meteo.com/v1/forecast?latitude={lat}&longitude={lon}&current=temperature_2m,wind_speed_10m,precipitation`

**Gestion des erreurs** : ville introuvable (aucun résultat de géocodage), échec réseau, réponse invalide → message clair affiché à l'utilisateur, aucune erreur non gérée en console.

---

## ♿ Accessibilité & Responsive

- Balises sémantiques (`header`, `main`, `section`, `footer`, `form`…)
- `label` associés à chaque champ, attributs `aria-*` pour les messages d'erreur et le loader (`aria-live`)
- Navigation clavier et focus visibles
- Contrastes suffisants, badge « Stock critique » non uniquement basé sur la couleur
- Design **mobile-first** : Mobile / Tablette / Desktop

---

## 🧪 Scénario de test

1. Au chargement, les plantes de `plants.json` s'affichent et les KPIs sont corrects.
2. Ajouter une plante valide → carte ajoutée, KPIs mis à jour.
3. Ajouter une plante invalide → messages d'erreur Regex affichés.
4. Modifier une plante → formulaire pré-rempli, mise à jour immédiate.
5. Mettre une quantité ≤ 5 → badge « Stock critique » visible.
6. Supprimer une plante → confirmation demandée, puis retrait.
7. Rechercher, filtrer, trier → résultats cohérents ; recherche sans résultat → empty state.
8. Météo : ville valide → données + conseil ; ville inconnue → message d'erreur ; coupure réseau → message d'erreur.
9. Recharger la page → données et dernière ville conservées (localStorage).

---

## 🔀 Workflow Git & Agile

- Branches : `main` (stable) · `develop` · `feature/*`
- **Commits conventionnels** : `feat:`, `fix:`, `style:`, `refactor:`, `docs:`, `chore:`

```
feat(inventory): add plant creation form with regex validation
fix(kpi): correct total value calculation
docs: write README
```

- Suivi Agile : tableau [Jira / GitHub Projects] organisé en 3 sprints

| Sprint | Contenu |
|---|---|
| Sprint 1 | Intégration, UI, responsive, accessibilité |
| Sprint 2 | JS, DOM, CRUD, Regex, KPIs |
| Sprint 3 | Asynchronisme, API météo, recherche / filtre / tri |

---

## 🔮 Améliorations possibles

- Suivi d'arrosage par dates avec rappels
- Module de vente rapide + chiffre d'affaires
- Export CSV de l'inventaire
- Mode sombre

---

## 👤 Auteur

**[Votre Nom]** — Développeur Front-End
📧 [email] · 🔗 [LinkedIn] · 🐙 [GitHub]

*Projet réalisé du 30/11/2026 au 04/12/2026.*