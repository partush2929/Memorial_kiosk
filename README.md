# Memorial Kiosk App

This is an offline-first Electron + React + TypeScript kiosk application for displaying a searchable list of fallen personnel, with detail pages, media gallery, and admin import/export features.

## Features

- Full-screen grid of persons with photo and name
- Instant fuzzy search (fuse.js)
- Detail page with biography, image carousel, and local video playback
- Admin mode (password-protected) for adding/editing persons and uploading media
- Bulk import via manifest.json/CSV + media folder (USB)
- Daily backups (7 days retention)
- SQLite database (`/data/db.sqlite`), media in `/data/media`, backups in `/data/backup`
- Auto-start on boot (Windows/Linux)
- Unit and e2e tests (jest, testing-library)

## Tech Stack

- Electron, React, TypeScript, Vite
- SQLite (better-sqlite3), sharp, ffmpeg, fuse.js
- jest, electron-builder

## Getting Started

1. `npm install`
2. `npm run dev` (for React UI)
3. Electron integration and packaging steps coming next

## Folder Structure

- `/data/db.sqlite` — SQLite database
- `/data/media/` — Media files (images, videos)
- `/data/backup/` — Daily backups

## Admin/Import/Backup

- See project brief for user stories and acceptance criteria.
- USB import template and manifest schema will be provided.

---

_This README will be updated as the project progresses._
