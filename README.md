# McDonald’s — À la carte

Boutique de démonstration responsive en français. Les scènes sont construites en C++ à partir de géométries procédurales. Le moteur produit les PNG transparents et les maillages utilisés par WebGL 2. Aucune photographie ni image externe n’est intégrée.

## Démarrage

Python 3 et Node.js sont nécessaires pour les tests. Les ressources générées sont fournies dans `public/assets`.

```powershell
python serve.py
```

Ouvrir http://localhost:8765. Les routes de la boutique sont prises en charge par le serveur local.

## Reconstruire les scènes

```powershell
python -m pip install ziglang
python build.py
```

Le script compile `product.cpp` avec le compilateur C++ fourni par Zig, puis produit les maillages et les PNG. `views.json` définit les angles de rendu. Les fichiers `.mesh` contiennent les positions, normales, couleurs et indices des triangles.

## Ressources et fonctionnement

- `product.cpp` et `views.json` définissent les scènes, variantes et angles.
- `public/app.js` contient le catalogue, les variantes, le panier, les offres, le profil local, la commande simulée et le visualiseur WebGL 2.
- `public/style.css` contient la mise en page responsive et les styles.
- `public/assets` contient les rendus et maillages générés.
- `serve.py` sert les fichiers et les routes de l’application.
- `tests.cjs` vérifie les données, les ressources, les prix, la remise et la persistance.

Dans une scène, glisser pour tourner. Les flèches permettent la rotation au clavier, Espace affiche les couches et Début réinitialise la vue. Une image C++ reste visible si WebGL 2 est indisponible. La préférence de réduction des animations est respectée.

## Vérifications

```powershell
node --check public/app.js
node tests.cjs
```

Compilation et rendu C++ effectués. Parcours Big Mac vérifié dans le navigateur, avec personnalisation, ajout, modification du panier et affichage de la finalisation. Les tests automatisés couvrent les fichiers de variantes et les calculs. La validation sur un téléphone physique reste à effectuer.

## Limites de la démonstration

Les prix et promotions sont indicatifs. Le panier, le profil et la dernière commande sont enregistrés dans le stockage local du navigateur. La confirmation simule une commande et ne déclenche aucun paiement ni transmission à un restaurant. Une intégration commerciale nécessite les services de commande, de paiement, de disponibilité et de compte du restaurant.

Les illustrations sont des interprétations procédurales des produits. Les recettes et noms s’appuient sur les pages McDonald’s France, notamment [Big Mac](https://www.mcdonalds.fr/nos-produits/nos-burgers/big-mac), [Big Tasty](https://www.mcdonalds.fr/nos-produits/nos-burgers/big-tasty-1-viandes), [McChicken](https://www.mcdonalds.fr/nos-produits/nutriscore-ab/mcchicken), [Chicken McNuggets](https://www.mcdonalds.fr/nos-produits/petite-faim/chicken-mcnuggetstm) et [McFlurry](https://www.mcdonalds.fr/nos-produits/nos-desserts/le-mcflurry).
