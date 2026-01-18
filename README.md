# Test technique – Exercice 2  
## Intégration d’une interface React avec composants personnalisés

Ce projet correspond à l’intégration d’une interface fournie via une maquette Figma en **React**.  
L’écran représente un formulaire de critères de recherche permettant de configurer une **alerte immobilière**.

L’objectif du test est d’évaluer :
- la capacité à découper une interface en **composants clairs et réutilisables**
- la **gestion de l’état** côté frontend
- l’intégration correcte d’une **librairie externe**
- le respect strict de **contraintes techniques imposées**

---

##  Objectif de l’exercice

- Intégrer l’interface fournie en React
- Respecter globalement la maquette
- Créer des **composants personnalisés** (Checkbox, Radio)
- Implémenter une **sélection de ville dynamique**
- Gérer les actions utilisateur (ajout, suppression, sélection)
- Fournir un code **lisible, maintenable et structuré**

---

##  Choix techniques

### Stack utilisée

- **React** (composants fonctionnels)
- **Hooks React** (`useState`, `useEffect`, `useRef`)
- **Vite** comme outil de build
- **CSS classique** (`.css`)
- **Flexbox uniquement** pour la mise en page

### Contraintes respectées

-  Pas de CSS-in-JS  
-  Pas de CSS Grid  
-  Pas de logique back-end  
-  Pas de persistance des données  
-  Pas de librairie de state management externe  

Ces choix permettent de rester **simple, efficace et parfaitement conforme à l’énoncé**.

---

##  Architecture du projet

L’architecture repose sur un principe fondamental :  
 **chaque fichier a une responsabilité unique et clairement identifiée**.

L’objectif est d’obtenir un code :
- lisible
- maintenable
- facilement évolutif
- conforme aux bonnes pratiques frontend

---

### 📁 Structure des dossiers

```txt
src/
├── components/                  # Sections fonctionnelles du formulaire
│   ├── LocationSection/         # Gestion de la sélection des villes
│   ├── PropertyTypeSection/     # Type de bien (Checkbox)
│   ├── SaleTypeSection/         # Type de vente (Radio)
│   └── AlertActions/            # Actions Enregistrer / Supprimer
│
├── ui/                          # Composants UI réutilisables
│   ├── CardFrame/               # Conteneur visuel des sections
│   ├── SectionTitle/            # Titre de section
│   ├── Checkbox/                # Checkbox personnalisée
│   ├── Radio/                   # Radio personnalisée
│   ├── PrimaryButton/           # Bouton principal
│   ├── InlineLink/              # Lien d’action
│   └── Tag/                     # Pill (ville sélectionnée)
│
├── services/                    # Couche d’accès aux librairies externes
│   └── places.service.js        # Wrapper autour de @pretto/places
│
├── screens/
│   └── AlertFormScreen/         # Écran principal du formulaire
│
└── App.jsx                      # Point d’entrée de l’application
```

---

##  Principes d’architecture

### 1. Séparation UI / logique métier

- Les composants du dossier **`ui/`** sont **purement visuels**
- Ils ne contiennent aucune logique métier
- Toute la logique d’état et d’interaction est gérée dans `components/`

Avantages :
- meilleure lisibilité
- composants réutilisables
- maintenance facilitée

---

### 2. Sections fonctionnelles indépendantes

Chaque section du formulaire est isolée dans un composant dédié :
- `LocationSection`
- `PropertyTypeSection`
- `SaleTypeSection`
- `AlertActions`

Chaque composant gère :
- son état local
- ses interactions utilisateur
- son rendu

---

### 3. Utilisation d’un service pour la librairie externe

La librairie **`@pretto/places`** est encapsulée dans un fichier dédié : `services/places.service.js`

Ce choix permet :
- d’éviter le couplage direct entre composants et librairie externe
- de centraliser la logique de recherche
- de simplifier les composants
- de faciliter une future évolution technique

---

### 4. Gestion volontairement simple de l’état

- Utilisation de `useState`
- Pas de Context API
- Pas de Redux

Ce choix est volontaire et adapté au périmètre limité du test.

---

##  Composants personnalisés

### Checkbox

- Composant contrôlé
- Style personnalisé conforme à la maquette
- Gestion explicite de l’état `checked`
- Réutilisable

### Radio

- Composant radio personnalisé
- Sélection exclusive via la propriété `name`
- Style conforme à la maquette
- Composant contrôlé

---

##  Sélection de ville

### Librairie utilisée

- **@pretto/places**

Cette librairie permet la recherche de villes françaises à partir d’une saisie utilisateur.

---

### Choix UX/UI

Le parcours utilisateur est volontairement simple :

1. Clic sur **« Ajouter »**
2. Apparition d’un champ de recherche
3. Affichage dynamique des suggestions
4. Sélection d’une ville
5. Affichage sous forme de **tag**
6. Suppression possible via une icône `×`

Ce choix améliore :
- la lisibilité
- l’ergonomie
- la compréhension immédiate des actions

---

### Implémentation technique

- Recherche déclenchée à partir de **2 caractères**
- Appels réalisés via `places.service.js`
- Gestion locale de :
  - la liste des villes sélectionnées
  - l’état d’ajout
  - les résultats de recherche
- Blocage des doublons
- Suppression individuelle des villes

Aucune persistance n’est implémentée, conformément à l’énoncé.

---

##  Actions

### Sauvegarder les modifications

- Déclenche un `alert`
- Simule une sauvegarde

### Supprimer l’alerte

- Déclenche un `alert`
- Simule une suppression

---

##  Installation et lancement

```bash
npm install
npm run dev
```