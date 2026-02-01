# WonderShop - E-commerce d'Habillement

![WonderShop](https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=400&fit=crop)

Site e-commerce moderne pour la vente de vetements en detail et en gros.

## Fonctionnalites

### Boutique
- Catalogue de 20 produits avec images HD
- Filtres par categorie (Homme, Femme, Enfant, Accessoires)
- Tri par prix et nom
- Panier dynamique avec overlay
- Badges "Nouveau" et "Promo"
- Bouton favoris

### Commandes
- Formulaire de commande complet
- 3 options de livraison (Standard, Express, Retrait)
- Paiement a la livraison ou Mobile Money
- Confirmation de commande

### Vente en Gros
- Grille de remises (20%, 30%, 40%)
- Formulaire de demande grossiste
- Prix de gros affiches

### Authentification
- Inscription et connexion clients
- Menu utilisateur personnalise
- Espace admin securise

### Administration
- Dashboard avec statistiques en temps reel
- Gestion des produits (Ajouter, Modifier, Supprimer)
- Gestion des commandes avec suivi de statut
- Gestion du stock avec alertes

## Technologies

- HTML5
- CSS3 (Design responsive, animations)
- JavaScript Vanilla
- LocalStorage pour la persistance

## Installation

```bash
git clone https://github.com/VOTRE-USERNAME/wondershop.git
cd wondershop
```

Ouvrir `index.html` dans un navigateur.

## Deploiement GitHub Pages

1. Push le code sur GitHub
2. Aller dans **Settings** > **Pages**
3. Source: **Deploy from a branch**
4. Branch: **main** / **root**
5. Cliquer sur **Save**

Votre site sera disponible sur:
```
https://VOTRE-USERNAME.github.io/wondershop
```

## Identifiants

### Admin
- **Utilisateur:** `admin`
- **Mot de passe:** `admin123`

### Client
Creer un compte via la page d'inscription

## Structure du Projet

```
wondershop/
├── index.html        # Page principale boutique
├── auth.html         # Connexion / Inscription
├── admin-login.html  # Connexion admin
├── admin.html        # Dashboard administration
├── style.css         # Styles CSS complets
├── app.js            # Logique boutique (20 produits)
├── admin.js          # Logique admin
└── README.md
```

## Apercu

### Page d'accueil
- Hero avec image de fond
- Produits populaires
- Design professionnel

### Produits
- Cartes avec effet hover
- Images avec fond degrade
- Badges et prix promo

### Admin
- Statistiques visuelles
- Tableaux de gestion
- Interface complete

## Devise

Les prix sont affiches en **FCFA** (Francs CFA).

## Licence

MIT License - Libre d'utilisation
