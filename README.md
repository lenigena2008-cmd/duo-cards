# Duo Cards — Starter GitHub + Capacitor + Supabase

## 1. Déposer sur GitHub
Extrais le contenu de cette archive à la racine de ton dépôt GitHub (branche `main`).

## 2. Configurer Supabase (optionnel pour tester en local)
1. Crée un projet sur [supabase.com](https://supabase.com).
2. Exécute le contenu de `supabase.sql` dans **SQL Editor**.
3. Copie ton **Project URL** et ta clé **anon public** (`Settings > API`) dans `www/app.js`.

## 3. Compiler l'APK sur GitHub Actions
1. Pousse les fichiers sur `main`.
2. Va dans l'onglet **Actions** de ton dépôt GitHub et attends la fin du workflow **Build Android APK**.
3. Télécharge l'artifact **`app-debug`** (`app-debug.apk`) et installe-le sur ton appareil Android.
