# Food Delivery (monorepo)

This repository contains `admin`, `frontend`, and `backend` Node.js projects for a food delivery app.

Before pushing to GitHub

- Ensure secrets are not committed. This repo adds a `.gitignore` that ignores `.env` files.
- Copy `backend/.env.example` to `backend/.env` locally and fill in secrets.

Quick steps to prepare and push safely

1. Verify `.gitignore` exists at the repository root (it is added here).
2. If `backend/.env` was already committed with secrets, remove it from tracking and commit:

```bash
git rm --cached backend/.env
git commit -m "Remove backend .env from repository"
git push origin main
```

3. (Optional, destructive) If secrets were pushed and you need to remove them from history, use the BFG Repo-Cleaner or `git filter-branch` to purge them. See BFG: https://rtyley.github.io/bfg-repo-cleaner/ . This is destructive and will rewrite history — coordinate with collaborators.

4. Add a remote and push:

```bash
git remote add origin <your-git-remote-url>
git branch -M main
git push -u origin main
```

Environment

- Copy `backend/.env.example` → `backend/.env` and set `JWT_SECRET`, `STRIPE_SECRET_KEY`, and `MONGO_URI` locally.

Example `backend/.env` entries:

```env
JWT_SECRET="your_jwt_secret"
STRIPE_SECRET_KEY="sk_test_..."
MONGO_URI="mongodb+srv://<user>:<password>@cluster0.example.mongodb.net/mydb"
```

Project structure

- `admin/` — admin frontend
- `frontend/` — public-facing app
- `backend/` — Node/Express API and uploads

If you want, I can:
- run a quick scan to see if any other sensitive files are present
- prepare a `.github` workflow file for CI

Local editor history and cleaning tracked secrets

- Some editors/store plugins create a `.history/` folder with previous file contents. That folder can contain secrets (e.g. the old hardcoded MongoDB URL). The repository now ignores `.history/` via `.gitignore`.

- If `.history/` or other files with secrets were already committed, remove them from tracking and commit the removal:

```bash
git rm -r --cached .history/
git commit -m "Remove local history from repository"
git push
```

- If secrets were pushed previously, use the BFG Repo-Cleaner or `git filter-repo` to purge them from history (this rewrites history and requires coordination with collaborators).
