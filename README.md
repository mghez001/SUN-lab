# SUN-DIC · Virtual Laboratory

Prototype d'interface pour le Virtual Laboratory du projet SUN-DIC (accès
distant à un banc de traction + caméras pour la corrélation d'images
numériques). Construit avec React, React Router et Tailwind CSS v4.

## Démarrer
1.ENVIRONNEMENT :
Depuis SUNDIC ->
```bash
.\dic-env\Scripts\Activate.bat
```
2.SERVEUR API : 
Depuis dic-env ->
```bash
python -m uvicorn api_server:app --reload --port 8000
```
3.FRONTEND :
Depuis sun-dic-vlab (sans EV) ->
```bash
npm install
npm run dev
```
Puis ouvrir l'URL affichée dans le terminal (http://localhost:5173).

## Connexion (prototype)

Un seul compte opérateur, codé en dur côté frontend, uniquement pour cette
phase de démo (voir `src/context/AuthContext.jsx`) :

- Identifiant : `admin`
- Code d'accès : `1234`

**À remplacer avant tout accès au vrai matériel** par une authentification
côté serveur (session ou token).

## Structure

```
src/
  context/AuthContext.jsx   → état de connexion (mock, sessionStorage)
  components/
    AppShell.jsx            → sidebar + top bar communes aux pages connectées
    ProtectedRoute.jsx      → redirige vers / si non connecté
    Reticle.jsx             → motif de coins (signature visuelle)
    SpeckleField.jsx        → texture "speckle" (référence au mouchetis DIC)
  pages/
    Login.jsx                → page d'accueil / connexion
    Dashboard.jsx             → vue d'ensemble après connexion
    Catalogue.jsx             → placeholder — prochaine page à construire
```
