# Subrat Yadav · Developer portfolio

I’m a computer science student at SRM Kattankulathur, Chennai. This portfolio brings my web development, computer vision and audio projects together in an interactive solar system. Each moon opens a GitHub repository. Larger moons represent repositories that use more disk space.

[Run locally](#run-locally) · [Project gallery](#project-gallery) · [GitHub profile](https://github.com/subratyadav-pro)

> **Deployment status** — GitHub Pages is disabled. This guide describes the [current development version](https://github.com/subratyadav-pro/portfolio/tree/dev). Use the local setup below to explore it.

![The Cosmos theme with an interactive ringed planet and repository moons](https://raw.githubusercontent.com/subratyadav-pro/portfolio/dev/desktop.png)

## Explore the portfolio

- **Planet** — Drag in any direction or focus the planet and use the arrow keys. Pause the orbit to select a moon, or choose **Reset view** to restore the initial angle. The planet uses Three.js with a Canvas fallback and respects reduced motion preferences.
- **Themes** — Choose Cosmos, Daylight, Aurora, Ember, Lagoon, Midnight, Sakura, Dune or Graphite. On phones, tap the two-tone circle beside the menu. The browser remembers your selection when local storage is available.
- **Profile** — Select Education, Experience or Achievements to explore my background. Click the circuit logo to advance its animated skill labels.
- **Contact** — Compare your local time with Chennai, choose a time in the next 24 hours and add it to your message. **Open email draft** opens your email app for review and sending.

[Phone preview](https://raw.githubusercontent.com/subratyadav-pro/portfolio/dev/phone.png) · [Aurora on mobile](https://raw.githubusercontent.com/subratyadav-pro/portfolio/dev/aurora.png) · [Ember on desktop](https://raw.githubusercontent.com/subratyadav-pro/portfolio/dev/ember.png)

## Run locally

Use **Node.js 24** and npm. Run these commands from a terminal.

```sh
git clone --branch dev https://github.com/subratyadav-pro/portfolio.git
cd portfolio
npm ci
npm run dev
```

Open [localhost:5173](http://localhost:5173/) or the address Vite prints if that port is busy. The root command starts both workspaces. Vite forwards requests under `/api` to the Node.js server on port 3001.

| Command | Purpose |
| --- | --- |
| `npm run dev -w frontend` | Start only the Vite frontend |
| `npm run dev -w backend` | Start only the API in watch mode |
| `npm run build` | Generate the static site in `frontend/dist/` |
| `npm run preview` | Serve the most recent build locally |

To check the API, open [health](http://127.0.0.1:3001/api/health) for `{"ok":true}` or [projects](http://127.0.0.1:3001/api/projects) for the curated entries. The build includes a copy of the project data, so static hosting works without the Node.js server.

## Project gallery

| Project | What you can explore |
| --- | --- |
| [BriefReady](https://github.com/subratyadav-pro/BriefReady) | Turn rough requests into project briefs in the [live app](https://briefready-flax-phi.vercel.app/). |
| [Gestura](https://github.com/subratyadav-pro/Gestura) | Try pinch detection in a browser simulation of the Python desktop controls. |
| [PixelLab](https://github.com/subratyadav-pro/PixelLab) | Adjust blur strength to see how neighbouring pixels affect an image. |
| [FriendPulse](https://github.com/subratyadav-pro/FriendPulse) | Explore location sharing, safe zones and SOS alerts. |
| [AI Image Loop](https://github.com/subratyadav-pro/AI-Image-Loop-Extension) | Queue image prompts and download the results through a Chrome extension. |
| [SoundLab](https://github.com/subratyadav-pro/SoundLab) | Planned audio experiments with waveforms, sampling, FFT and filters. |

**Neural text-to-speech** is a proposal. Its separate roadmap outlines ten planned projects across signal processing, machine learning and speech generation.

<details>
<summary>View project covers and the proposed roadmap</summary>

![Photo covers for the repository cards and a separate Neural TTS proposal](https://raw.githubusercontent.com/subratyadav-pro/portfolio/dev/projects.png)

</details>

## How GitHub sync works

The browser queries the public GitHub API on page load, when the tab becomes visible and every ten minutes while visible. No access token is required.

1. Create a public repository under `subratyadav-pro`. Add a description, topics and a full HTTP or HTTPS **Website** URL if a demo is available.
2. Refresh the portfolio after the repository appears in GitHub’s public API. Each eligible repository gets a card and a moon. The live link appears when a valid URL is available.
3. To customize the cover, add a JPEG to [frontend/covers](https://github.com/subratyadav-pro/portfolio/tree/dev/frontend/covers) and map the repository name in [frontend/main.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/main.js). Otherwise the site picks an image by keyword and falls back to a coding photo.

The five curated entries keep their descriptions and demos. If GitHub is unavailable or rate limited, the browser can reuse a successful response for up to 24 hours. The bundled entries remain available without GitHub.

## Architecture

The project uses npm workspaces with one lockfile at the repository root.

| Layer | Responsibility |
| --- | --- |
| Frontend | JavaScript builds the project cards and interactive controls. Vite bundles the application and compiles Tailwind CSS. |
| 3D scene | Three.js renders the planet, rings and moons. Each moon shares the orbit geometry with its clickable label. A cube-root scale keeps smaller repositories visible. |
| Local API | Node.js reads the curated project list at startup. The browser combines those entries with public repository metadata from GitHub. |
| Static build | Vite copies the curated data into the build output. GitHub sync still runs in the visitor’s browser. |
| Browser storage | The chosen theme and recent project list are stored locally. The contact form uses the visitor’s email app. |

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| The page shows the older design | Check the current branch with `git branch --show-current`. Use `dev` for the latest source and start Vite from the repository root. |
| The API responds with HTML | Stop the development server and restart `npm run dev` from the root. Check the port Vite prints and confirm that `/api/health` returns JSON. |
| A public project is missing | Check its visibility and the exclusion list. GitHub may take a short time to return a newly created repository. Refresh after it appears in the API. |
| A card has no live link | Add the full website URL to the repository’s About section. A repository URL alone only supplies the source link. |
| The planet is still | Check the motion control and the device’s reduced motion setting. Dragging and arrow keys also work when automatic rotation is paused. |

## Maintenance

| File | What to change |
| --- | --- |
| [backend/projects.json](https://github.com/subratyadav-pro/portfolio/blob/dev/backend/projects.json) | Curated project names, descriptions, stacks and optional demo URLs. Restart the API after editing. |
| [frontend/github.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/github.js) | GitHub owner, repository exclusions and metadata handling |
| [frontend/index.html](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/index.html) | Biography, experience, skills and proposed roadmap |
| [frontend/main.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/main.js) | Contact links, project cards, simulations and orbit controls |
| [frontend/scene.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/scene.js) | Three.js planet, rings and moon rendering |
| [frontend/themes.css](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/themes.css) and [frontend/themes.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/themes.js) | Palette values and saved theme selection |
| [frontend/profile.js](https://github.com/subratyadav-pro/portfolio/blob/dev/frontend/profile.js) | Profile navigation, contact globe and meeting planner |

Start feature branches from `dev` and merge reviewed changes back into `dev`. The `prod` branch holds approved release code. The `main` branch preserves the original static portfolio. Publishing is a separate step. Maintain this guide in the root `README.md` on `dev`.

## Image credits

The cover photos illustrate project topics. Sources include [Pexels](https://www.pexels.com/photo/8439093/) and Unsplash ([brief](https://images.unsplash.com/photo-1450101499163-c8848c66ca85), [gesture](https://images.unsplash.com/photo-1485827404703-89b55fcc595e), [pixel](https://images.unsplash.com/photo-1542038784456-1ea8e935640e), [map](https://images.unsplash.com/photo-1524661135-423995f22d0b), [image](https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4), [audio](https://images.unsplash.com/photo-1598488035139-bdbb2231ce04), [code](https://images.unsplash.com/photo-1461749280684-dccba630e2f6), [speech](https://images.unsplash.com/photo-1478737270239-2f02b77fc618)).
