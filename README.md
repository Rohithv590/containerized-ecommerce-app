# Containerized E-Commerce Web Application (Scaffold)

This is a minimal scaffold for the **containerized e-commerce web application**.  
It includes a simple Node.js Express backend with sample endpoints, Dockerfile, docker-compose, and CI examples.

## What is included
- `backend/server.js` — minimal Express server with `/api/products` and `/api/health`.
- `backend/package.json` — dependencies and start script.
- `backend/Dockerfile` — production-ready image.
- `docker-compose.yml` — to run the service locally.
- `Jenkinsfile` — example pipeline script.
- `.github/workflows/docker-build.yml` — GitHub Actions example.
- `push_repo.sh` — helper script to init git and push (uses gh CLI if available).

## Run locally (Node)
```bash
cd backend
npm install
npm start
# then open http://localhost:3000/api/health
```

## Run with Docker
```bash
docker build -t rohith/ecommerce-backend:local ./backend
docker run -p 3000:3000 rohith/ecommerce-backend:local
# or using docker-compose:
docker-compose up --build
```

## Push to GitHub
Use the included `push_repo.sh` script or follow the manual commands in the main chat.

## Notes
- This scaffold uses in-memory sample data. Replace with a real DB and add models/controllers for production.
- Add `.env` and secrets management before deploying remotely.