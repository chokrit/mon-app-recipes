@echo off
echo ==========================================
echo      Assistant de mise en ligne GitHub
echo ==========================================
echo.
echo 1. Initialisation de Git...
git init
git add .
git commit -m "Initial commit"
git branch -M main

echo.
echo 2. Configuration du depot distant...
echo.
echo ---------------------------------------------------------------------
echo IMPORTANT : Allez sur GitHub.com, creez un "New repository".
echo Ne cochez RIEN (pas de README, pas de License).
echo Copiez le lien HTTPS qui ressemble a :
echo https://github.com/VOTRE-NOM/VOTRE-PROJET.git
echo ---------------------------------------------------------------------
echo.
set /p repoUrl="Collez le lien ici (clic droit pour coller) et appuyez sur Entree : "

git remote add origin %repoUrl%

echo.
echo 3. Envoi vers GitHub...
git push -u origin main

echo.
echo ==========================================
echo                TERMINE !
echo ==========================================
echo Si des erreurs sont apparues ci-dessus, verifiez votre lien ou votre connexion.
pause
