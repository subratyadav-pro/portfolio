# Subrat Yadav · Developer portfolio

I’m a computer science student at SRM Kattankulathur, Chennai. This portfolio brings my web development, computer vision and audio projects together in an interactive solar system. Each moon opens a GitHub repository. Larger moons represent repositories that use more disk space.

[Published site](https://subratyadav-pro.github.io/portfolio/) · [Run locally](#run-locally) · [Project gallery](#project-gallery) · [GitHub profile](https://github.com/subratyadav-pro)

> GitHub Pages serves the `main` branch. The screenshots below show the newer 3D version available on `dev` and `prod`.

![The Cosmos theme with an interactive ringed planet and repository moons](desktop.png)

## Explore the portfolio

- **Planet** — Drag in any direction or focus the planet and use the arrow keys. Pause the orbit to select a moon, or choose **Reset view** to restore the initial angle. The planet uses Three.js with a Canvas fallback and respects reduced motion preferences.
- **Themes** — Choose Cosmos, Daylight, Aurora, Ember, Lagoon, Midnight, Sakura, Dune or Graphite. On phones, tap the two-tone circle beside the menu. The browser remembers your selection when local storage is available.
- **Profile** — Select Education, Experience or Achievements to explore my background. Click the circuit logo to advance its animated skill labels.
- **Contact** — Compare your local time with Chennai, choose a time in the next 24 hours and add it to your message. **Open email draft** opens your email app for review and sending.

[Phone preview](phone.png) · [Aurora on mobile](aurora.png) · [Ember on desktop](ember.png)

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

![Photo covers for the repository cards and a separate Neural TTS proposal](projects.png)

</details>

## How GitHub sync works

The browser queries the public GitHub API on page load, when the tab becomes visible and every ten minutes while visible. No access token is required.

1. Create a public repository under `subratyadav-pro`. Add a description, topics and a full HTTP or HTTPS **Website** URL if a demo is available.
2. Refresh the portfolio after the repository appears in GitHub’s public API. Each eligible repository gets a card and a moon. The live link appears when a valid URL is available.
3. To customize the cover, add a JPEG to [frontend/covers](frontend/covers) and map the repository name in [frontend/main.js](frontend/main.js). Otherwise the site picks an image by keyword and falls back to a coding photo.

The five curated entries keep their descriptions and demos. If GitHub is unavailable or rate limited, the browser can reuse a successful response for up to 24 hours. The bundled entries remain available without GitHub.

## Maintenance

| File | What to change |
| --- | --- |
| [backend/projects.json](backend/projects.json) | Curated project names, descriptions, stacks and optional demo URLs. Restart the API after editing. |
| [frontend/github.js](frontend/github.js) | GitHub owner, repository exclusions and metadata handling |
| [frontend/index.html](frontend/index.html) | Biography, experience, skills and proposed roadmap |
| [frontend/main.js](frontend/main.js) | Contact links, project cards, simulations and orbit controls |
| [frontend/scene.js](frontend/scene.js) | Three.js planet, rings and moon rendering |
| [frontend/themes.css](frontend/themes.css) and [frontend/themes.js](frontend/themes.js) | Palette values and saved theme selection |
| [frontend/profile.js](frontend/profile.js) | Profile navigation, contact globe and meeting planner |

Create feature branches from `dev` and merge reviewed work back into `dev`. Use `prod` for approved releases. Updating `prod` does not publish to GitHub Pages.

## Image credits

The cover photos illustrate project topics. Sources include [Pexels](https://www.pexels.com/photo/8439093/) and Unsplash ([brief](https://images.unsplash.com/photo-1450101499163-c8848c66ca85), [gesture](https://images.unsplash.com/photo-1485827404703-89b55fcc595e), [pixel](https://images.unsplash.com/photo-1542038784456-1ea8e935640e), [map](https://images.unsplash.com/photo-1524661135-423995f22d0b), [image](https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4), [audio](https://images.unsplash.com/photo-1598488035139-bdbb2231ce04), [code](https://images.unsplash.com/photo-1461749280684-dccba630e2f6), [speech](https://images.unsplash.com/photo-1478737270239-2f02b77fc618)).
