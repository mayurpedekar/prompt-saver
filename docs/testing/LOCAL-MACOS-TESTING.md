# Local macOS Testing
```bash
git clone https://github.com/mayurpedekar/prompt-saver && cd prompt-saver
# First delete public/robots.txt in GitHub UI (blocks clean build), then:
npm ci && npm test && npm run build
npm i -D @playwright/test && npx playwright install chromium webkit firefox
npx astro preview --port 4321 &
npx playwright test tests/browser/
npm audit
# Origin isolation: serve dist-public/dist-app on two ports
npm run build:public && npm run build:app
npx serve dist-public -l 4401 & npx serve dist-app -l 4402 &
PS_PUBLIC=http://localhost:4401 PS_APP=http://localhost:4402 npx playwright test tests/browser/ -g isolation
# Lighthouse: Chrome DevTools > Lighthouse on /, /templates/, a template, /app/
# Safari: manual checklist — CRUD, shortcuts (Cmd), clipboard, PWA add-to-home-screen, offline reload
```
