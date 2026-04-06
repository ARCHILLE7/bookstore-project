# ⚡ Quick Start - Démarrage Rapide

Démarrez l'application Book Store en 5 minutes!

## 1️⃣ Prérequis (30 secondes)

Vérifiez que vous avez:
```bash
node --version      # v16+
docker --version    # any
npm --version       # 7+
```

## 2️⃣ Clone/Accédez au projet (1 minute)

```bash
cd Book_Store
```

## 3️⃣ Démarrez les services (2 minutes)

### Terminal 1 - Démarrer la base de données
```bash
docker-compose up -d
```

### Terminal 2 - Démarrer le backend
```bash
cd backend
npm install
npm run dev
```

Attendez le message: `Serveur en fonctionnement sur http://localhost:3000`

### Terminal 3 - Démarrer le frontend
```bash
cd frontend
npm install
npm run dev
```

Attendez le message: `Local: http://localhost:5173/`

## 4️⃣ Ouvrez l'app (30 secondes)

Allez sur: **http://localhost:5173**

## 5️⃣ Testez rapidement (1 minute)

1. **Voir la page d'accueil** ✓
2. **Aller à "Livres"** → Page liste (vide au départ)
3. **Cliquer "+ Ajouter un Livre"**
   - Titre: "Test Book"
   - Auteur: "John Doe"
   - Prix: 15.99
   - Catégorie: "Roman"
4. **Cliquer "Créer le livre"** → Voir le message de succès
5. **Retour à "Livres"** → Voir votre livre en grid

Done! 🎉

---

## Alternative: Démarrer tout en parallèle

À partir du dossier racine:
```bash
npm install
npm run dev
```

Cela lance le backend ET le frontend en même temps.

---

## Arrêter l'application

- Backend/Frontend: `Ctrl+C` dans le terminal
- Docker: `docker-compose down`

---

## Besoin d'aide?

📖 Consultez:
- [README.md](README.md) - Documentation complète
- [SETUP.md](SETUP.md) - Guide d'installation détaillé
- [CHANGELOG.md](CHANGELOG.md) - Changements apportés

Happy coding! 🚀
