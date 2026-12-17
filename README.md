# OpenAssembler Website

Official project website for **[OpenAssembler](https://github.com/lucialuka/OpenAssembler)**, published at **[https://openassembler.lucaf.me](https://openassembler.lucaf.me)**.

OpenAssembler is an open-source native GPU compiler and whole-model execution runtime (currently targeting NVIDIA A100 / SM80) by [Qingyang Lucas Fang](https://lucaf.me), compiling unmodified PyTorch model graphs, typed Python `@kernel` functions, CUDA C/C++, and PTX directly to 128-bit SM80 SASS without `ptxas`, Triton, TorchInductor, or cuBLAS fallbacks.

- **Website**: [https://openassembler.lucaf.me](https://openassembler.lucaf.me)
- **Compiler Repository**: [github.com/lucialuka/OpenAssembler](https://github.com/lucialuka/OpenAssembler)
- **Research Paper**: [arXiv:2612.18701v1](https://arxiv.org/abs/2612.18701v1) ([PDF](https://arxiv.org/pdf/2612.18701v1))
- **Author Website**: [lucaf.me](https://lucaf.me) (`lucialuka.github.io`)

---

## Site Structure

| Route | Page | Contents |
| :--- | :--- | :--- |
| `/` | Overview | Interactive fluid OA block-glyph canvas, A100 headline metrics, CLI demo preview, Homebrew install, and subsystem directory |
| `/architecture` | Architecture | Five-stage lowering pipeline from multi-frontend admission and 3-gate CEGIS discovery to 128-bit SM80 SASS encoding and CUDA-graph runtime |
| `/benchmarks` | Benchmarks | Measured NVIDIA A100-SXM4-40GB results across whole-model scale, fused kernels, CUDA-graph replay, and Discovery Harness G55 |
| `/demo` | CLI & Demo | Charm VHS walkthrough (`demo.mp4`), chapter navigation, reproducible `demo.tape`, and `testcases/01–10` repository audit matrix |
| `/paper` | Paper | `arXiv:2612.18701v1` abstract, black-box SM80 recovery substrate figures, PDF links, and BibTeX citation |

---

## Tech Stack

- **Framework**: React 19, TypeScript, Vite, Tailwind CSS v4
- **UI Primitives**: Custom Liquid Glass components (`src/components/liquid-glass/`) built on `@ui-sdk/core` and `@ui-sdk/react`
- **Interactive Hero**: Pure damped 2D wave & block-glyph rasterizer (`src/utils/fluidOA.ts`, rendered in `src/components/FluidOACanvas.tsx`)
- **CLI Recording**: [Charm VHS](https://github.com/charmbracelet/vhs) (`demo.tape` → `public/demo.mp4`, poster in `public/demo-poster.png`)

---

## Local Development

**Prerequisites:** Node.js 22+ and npm

```bash
# 1. Install dependencies
npm ci

# 2. Start the local dev server (http://localhost:3000)
npm run dev
```

### Verification & Build Scripts

```bash
# Typecheck
npm run lint

# Run unit tests (fluid field physics & route normalization)
npm test

# Build production bundle into dist/
npm run build

# Preview the production build locally
npm run preview
```

### Regenerating the Terminal Demo (Optional)

If you have [Charm VHS](https://github.com/charmbracelet/vhs) and an OpenAssembler checkout available:

```bash
vhs demo.tape
cp demo.mp4 public/demo.mp4
```

---

## Deployment (GitHub Pages)

The site deploys automatically to GitHub Pages via [`.github/workflows/pages.yml`](.github/workflows/pages.yml):

- **Pull requests to `main`** run `npm ci`, `npm run lint`, `npm test`, and `npm run build` as CI checks.
- **Pushes to `main`** (and manual `workflow_dispatch` runs) run the full CI suite and publish `dist/` using `actions/upload-pages-artifact` and `actions/deploy-pages`.
- **Custom Domain**: [`public/CNAME`](public/CNAME) configures `openassembler.lucaf.me`, matching the DNS `CNAME` record pointing `openassembler.lucaf.me` to `lucialuka.github.io`.
- **SPA Clean URLs**: At build time, [`vite.config.ts`](vite.config.ts) copies `dist/index.html` into `dist/404.html` and per-route entrypoints (`/architecture/`, `/benchmarks/`, `/demo/`, `/paper/`) so direct loads and browser refreshes resolve cleanly on GitHub Pages, alongside [`public/.nojekyll`](public/.nojekyll), [`public/robots.txt`](public/robots.txt), and [`public/sitemap.xml`](public/sitemap.xml).

---

## License

Licensed under the [Apache License, Version 2.0](LICENSE).
