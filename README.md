# Tasty Bites food website

A 30-day build of a food website.

- Days 1-7: HTML (index.html, contact.html, 404.html)
- Days 8-14: CSS (style.css)
- Days 15-21: JavaScript (script.js)
- Days 22-29: React + Vite app in react-app/
- Day 30: GitHub Actions workflow that deploys react-app/ to GitHub Pages

## Deployment

In the repository go to Settings > Pages and set Source to GitHub Actions.
Every push to main that changes react-app/ builds and deploys the app.

## Backend

Run locally:

    cd react-app && npm install && npm run build && cd .. && node backend/server.js

Deploy as one Node web service (for example on Render):

- Build command: cd react-app && npm install --include=dev && npm run build
- Start command: node backend/server.js

Orders and reservations are saved in backend/data/. On hosts with temporary
disks this data is lost on restart, so use a database for real customers.
