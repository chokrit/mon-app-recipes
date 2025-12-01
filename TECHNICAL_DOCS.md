# Guide de Démarrage - Application de Gestion de Recettes

Ce document détaille les étapes complètes pour installer, configurer et lancer le projet.

## 1. Prérequis
Avant de commencer, assurez-vous d'avoir installé :
-   **Node.js** (version 14 ou supérieure) : Pour exécuter le code JavaScript hors du navigateur.
-   **MongoDB** : La base de données. Assurez-vous que le service MongoDB est lancé localement (généralement sur le port 27017).

## 2. Installation et Lancement du Backend (Serveur)
Le backend gère l'API, la connexion à la base de données et l'authentification.

1.  **Ouvrez un terminal**.
2.  **Naviguez vers le dossier backend** :
    ```bash
    cd backend
    ```
3.  **Installez les dépendances** (nécessaire uniquement la première fois) :
    ```bash
    npm install
    ```
    *Cela télécharge les librairies comme `express`, `mongoose`, `bcryptjs`, etc.*
4.  **Configurez l'environnement** :
    -   Créez un fichier nommé `.env` dans le dossier `backend`.
    -   Ajoutez-y le contenu suivant (ajustez si nécessaire) :
        ```env
        PORT=5000
        MONGODB_URI=mongodb://127.0.0.1:27017/recipe-app
        JWT_SECRET=votre_secret_tres_securise
        ```
5.  **Lancez le serveur** :
    ```bash
    npm start
    ```
    *Vous devriez voir :*
    -   `Server running on port 5000`
    -   `MongoDB Connected` (si la base de données est accessible).

## 3. Installation et Lancement du Frontend (Interface Utilisateur)
Le frontend est l'interface visuelle avec laquelle vous interagissez.

1.  **Ouvrez un NOUVEAU terminal** (gardez le terminal backend ouvert).
2.  **Naviguez vers le dossier frontend** :
    ```bash
    cd frontend
    ```
3.  **Installez les dépendances** (nécessaire uniquement la première fois) :
    ```bash
    npm install
    ```
    *Cela télécharge `react`, `vite`, `bootstrap`, etc.*
4.  **Lancez le serveur de développement** :
    ```bash
    npm run dev
    ```
    *Vite va démarrer et vous donnera une URL locale, généralement `http://localhost:5173`.*
5.  **Ouvrez votre navigateur** et allez à l'adresse indiquée (ex: `http://localhost:5173`).

## 4. Utilisation de l'Application
-   **Inscription** : Cliquez sur "Register" pour créer un compte.
-   **Connexion** : Connectez-vous avec votre email et mot de passe.
-   **Créer une recette** : Une fois connecté, utilisez "Create Recipe". Vous pouvez ajouter une photo.
-   **Modifier/Supprimer** : Sur la page de détails d'une recette que vous avez créée, vous verrez les boutons "Edit" et "Delete".

## 5. Dépannage Courant
-   **"Login failed"** :
    -   Vérifiez que le terminal du **Backend** est bien lancé et ne contient pas d'erreurs.
    -   Vérifiez que MongoDB est bien lancé.
    -   Regardez les logs dans le terminal backend pour voir la raison exacte (ex: "User not found").
-   **Images ne s'affichent pas** :
    -   Assurez-vous que le dossier `backend/uploads` existe.
    -   Le chemin des images est géré par le serveur backend sur `http://localhost:5000/uploads/...`.
