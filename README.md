# Portfolio de tests E2E e-commerce

Projet de portfolio en assurance qualité logicielle, réalisé avec Playwright et TypeScript. Il couvre des parcours d'achat réalistes sur [Sauce Demo](https://www.saucedemo.com/) et montre une approche maintenable des tests, la collecte d'éléments utiles en cas d'échec et l'intégration continue.

## Ce que ce projet démontre

- Le modèle Page Object avec des classes dédiées aux pages
- La séparation des données de test et des scénarios
- L'utilisation de sélecteurs orientés utilisateur et d'assertions explicites
- L'organisation des scénarios avec les tags smoke et regression
- L'exécution sur Chromium avec GitHub Actions
- La conservation des rapports HTML, traces, captures d'écran et vidéos en cas d'échec
- La vérification des types TypeScript comme étape CI distincte

## Scénarios couverts

| Domaine | Scénario | Suite |
| --- | --- | --- |
| Authentification | Des identifiants valides ouvrent l'inventaire des produits | Smoke |
| Authentification | Des identifiants invalides affichent une erreur et maintiennent l'utilisateur sur la page de connexion | Smoke |
| Panier | L'ajout d'un produit met à jour le compteur et le contenu du panier | Smoke |
| Panier | Le retrait d'un produit laisse le panier vide | Regression |
| Paiement | Des coordonnées valides permettent de terminer une commande | Regression |
| Paiement | Des coordonnées manquantes déclenchent un message de validation | Regression |

## Structure du projet

```text
pages/
  cart.page.ts
  checkout.page.ts
  inventory.page.ts
  login.page.ts
tests/
  data/test-data.ts
  auth.spec.ts
  cart.spec.ts
  checkout.spec.ts
.github/workflows/e2e.yml
playwright.config.ts
```

## Installation

```bash
npm install
npx playwright install chromium
```

## Exécuter les tests

```bash
npm test                  # Tous les tests de bout en bout
npm run test:smoke        # Scénarios smoke seulement
npm run test:regression   # Scénarios de régression seulement
npm run test:headed       # Exécution avec navigateur visible
npm run typecheck         # Vérification des types TypeScript
npm run report            # Ouvrir le dernier rapport HTML
```

L'application de démonstration peut parfois être indisponible ou changer d'interface. L'exécution des tests nécessite un accès réseau à Sauce Demo.
