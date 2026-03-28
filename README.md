# Azamat Dictionary

**English-Uzbek Dictionary** — a full-featured offline desktop application built by Azamat Raximov.

## Features
- Search English → Uzbek and Uzbek → English
- Word details with examples, phrases, and synonyms
- Topic-based word browsing (36 topics)
- Favorites and search history
- About page in Uzbek
- Custom logo and branding
- Works fully offline

## Project Structure

```
artifacts/dictionary/     - React + Vite web app (frontend)
artifacts/api-server/     - Express + SQLite API server (backend)
electron-app/             - Electron wrapper for Windows desktop app
  src/main.js             - Electron main process + Express server + sql.js
  database/               - SQLite dictionary database (79MB)
  build-resources/        - App icon (icon.ico)
  installer.nsi           - NSIS installer script
  package.json            - Electron + build config
```

## Download

Download the Windows installer from the [Releases](../../releases) page.

## Developer

**Azamat Raximov**
- Telegram: [@Azamat_Raximov](https://t.me/Azamat_Raximov)
- Instagram: [@azamat_raximov](https://instagram.com/azamat_raximov)
