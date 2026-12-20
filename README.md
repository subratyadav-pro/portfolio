# Subrat Yadav | Developer portfolio

[Visit the portfolio](https://subratyadav-pro.github.io/portfolio/) · [Phone screenshot](phone.png)

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev` for local development. Run `npm run build` to generate frontend/dist and `npm run preview` to check the build locally. Vite compiles Tailwind CSS. Three.js renders the interactive knot with a Canvas fallback. Screenshots below show the previously published version.

Drag the trefoil or focus it and use the arrow keys to rotate it. Use the control beneath it to pause motion. The page respects reduced motion preferences and includes a theme switch, smooth navigation and interactive project cards.

BriefReady links to its deployed app. [Gestura](https://subratyadav-pro.github.io/portfolio/#Gestura) and [PixelLab](https://subratyadav-pro.github.io/portfolio/#PixelLab) offer interactive simulations of pinch detection and image filtering. Their GitHub links lead to the full Python implementations.

Edit contact links in frontend/main.js and project entries in backend/projects.json. Restart the API after changing project data. Start feature branches from dev. Keep production changes and deployment pending explicit approval.

![Desktop portfolio](desktop.png)



## Workspace layout

- `frontend/` contains Vite, Tailwind CSS, Three.js and the portfolio UI.
- `backend/` contains the Node.js HTTP API and project data.
- `npm run dev` starts both from the repository root. The frontend at http://localhost:5173 proxies /api to http://127.0.0.1:3001.
- To run them separately, use `npm run dev -w backend` and `npm run dev -w frontend` in separate terminals.
- GET /api/health checks the server. GET /api/projects returns the projects. The build copies the public data into frontend/dist/projects.json so static hosting works without the API.
