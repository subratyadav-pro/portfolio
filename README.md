# Subrat Yadav | Developer portfolio

[Visit the portfolio](https://subratyadav-pro.github.io/portfolio/) · [Phone screenshot](phone.png)

Use Node.js 24 and npm. Run `npm ci` followed by `npm run dev` for local development. Run `npm run build` to generate frontend/dist and `npm run preview` to check the build locally. Vite compiles Tailwind CSS. Three.js renders the interactive ringed planet with a Canvas fallback. Screenshots show the local space theme.

Drag the planet or focus it and use the arrow keys to rotate it. Use the control beneath it to pause motion. The page respects reduced motion preferences and includes a theme switch, smooth navigation and interactive project cards.

BriefReady links to its deployed app. [Gestura](https://subratyadav-pro.github.io/portfolio/#Gestura) and [PixelLab](https://subratyadav-pro.github.io/portfolio/#PixelLab) offer interactive simulations of pinch detection and image filtering. Their GitHub links lead to the full Python implementations.

Edit contact links in frontend/main.js and project entries in backend/projects.json. Restart the API after changing project data. Start feature branches from dev. Keep production changes and deployment pending explicit approval.

![Desktop portfolio](desktop.png)



## Workspace layout

### Automatic repository updates

The browser checks the public GitHub API for subratyadav-pro on load, when the tab becomes visible and every ten minutes while visible. The five featured projects keep their curated descriptions and demos. New public repositories get a card and a moon sized by disk usage. Set the repository description, topics and Website field on GitHub to populate the card and live link. Existing unfeatured repositories are listed in frontend/github.js. No access token is required.

If GitHub is unavailable or rate limited, the last successful list can be reused for up to a day. The five featured entries are bundled for offline fallback. The site must be running this branch for automatic updates to appear.

### Local commands

- `frontend/` contains Vite, Tailwind CSS, Three.js and the portfolio UI.
- `backend/` contains the Node.js HTTP API and project data.
- `npm run dev` starts both from the repository root. The frontend at http://localhost:5173 proxies /api to http://127.0.0.1:3001.
- To run them separately, use `npm run dev -w backend` and `npm run dev -w frontend` in separate terminals.
- GET /api/health checks the server. GET /api/projects returns the projects. The build copies the public data into frontend/dist/projects.json so static hosting works without the API.



### Theme previews

Choose Cosmos, Daylight, Aurora, Ember, Lagoon, Midnight, Sakura, Dune or Graphite in the header. On phones, tap the two-tone circle beside the menu. The selection is remembered in the current browser when local storage is available.

Project covers use local images selected by repository name or keywords in frontend/main.js. Photos are illustrative. Sources include [Pexels](https://www.pexels.com/photo/8439093/) and Unsplash ([brief](https://images.unsplash.com/photo-1450101499163-c8848c66ca85), [gesture](https://images.unsplash.com/photo-1485827404703-89b55fcc595e), [pixel](https://images.unsplash.com/photo-1542038784456-1ea8e935640e), [map](https://images.unsplash.com/photo-1524661135-423995f22d0b), [image](https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4), [audio](https://images.unsplash.com/photo-1598488035139-bdbb2231ce04), [code](https://images.unsplash.com/photo-1461749280684-dccba630e2f6), [speech](https://images.unsplash.com/photo-1478737270239-2f02b77fc618)).

[Mobile Aurora preview](aurora.png) · [Desktop Ember preview](ember.png)
