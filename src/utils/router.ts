/**
 * Tree-structured navigation router for openassembler.lucaf.me.
 * Keeps content organized into focused, navigable branches instead of one monolithic page.
 */

export type RoutePath = '/' | '/architecture' | '/benchmarks' | '/demo' | '/paper';

export interface SiteTreeNode {
  path: RoutePath;
  label: string;
  shortTitle: string;
  description: string;
  parent: RoutePath | null;
  children?: readonly {
    id: string;
    label: string;
    detail: string;
  }[];
}

export const SITE_TREE: readonly SiteTreeNode[] = [
  {
    path: '/',
    label: 'Overview',
    shortTitle: 'OpenAssembler',
    description: 'Interactive SM80 glyph canvas, introduction, quick install, and live CLI demo preview.',
    parent: null,
  },
  {
    path: '/architecture',
    label: 'Architecture',
    shortTitle: 'Compiler Pipeline',
    description: 'End-to-end lowering from Python, CUDA C/C++, and PTX to 128-bit SM80 SASS and donor ELF cubins.',
    parent: '/',
    children: [
      { id: 'frontends', label: 'Multi-Frontend Admission', detail: 'PTX, @kernel Python, CUDA C/C++ & PyTorch FX' },
      { id: 'discovery', label: '3-Gate CEGIS Discovery', detail: 'Zero-TOML AST compiler, local ML policy & Nemotron' },
      { id: 'backend', label: 'SM80 Native Backend', detail: 'Z3 constant division, RA spilling & list scheduling' },
      { id: 'runtime', label: 'CUDA Graph & Audit', detail: '128-bit SASS splicer & strict ownership proof' },
    ],
  },
  {
    path: '/benchmarks',
    label: 'Benchmarks',
    shortTitle: 'A100 Measurements',
    description: 'Measured NVIDIA A100-SXM4-40GB results across models, fused shortlists, CUDA graphs, and discovery.',
    parent: '/',
    children: [
      { id: 'models', label: 'Whole-Model Scale', detail: 'MobileNet, Causal Decoder & December 7 sweep' },
      { id: 'kernels', label: 'Fused Projections & Ops', detail: 'Selected FP32 projection, tiled MSE & BF16 packing' },
      { id: 'graphs', label: 'CUDA Graph Replay', detail: 'Host enqueue reduction from 429 µs to 52 µs' },
      { id: 'discovery', label: 'Discovery Harness G55', detail: '17/17 recovery, 0/21 false proposals, -63% API calls' },
    ],
  },
  {
    path: '/demo',
    label: 'CLI & Demo',
    shortTitle: 'VHS Terminal Demo',
    description: 'Charm VHS terminal walkthrough, demo.tape source, interactive testcases/01–10 audit, and CLI tree.',
    parent: '/',
    children: [
      { id: 'video', label: 'VHS Recording', detail: 'Compiled demo.mp4 with synced chapter markers' },
      { id: 'tape', label: 'demo.tape Source', detail: 'Reproducible Catppuccin Mocha VHS script' },
      { id: 'testcases', label: 'Testcases 01–10', detail: 'Real ML repositories & static preflight matrix' },
    ],
  },
  {
    path: '/paper',
    label: 'Paper',
    shortTitle: 'arXiv:2612.18701v1',
    description: 'Research paper by Qingyang Lucas Fang, black-box ISA recovery metrics, BibTeX, and source links.',
    parent: '/',
    children: [
      { id: 'abstract', label: 'Abstract & Scope', detail: 'Eliminating ptxas, Triton, Inductor & cuBLAS' },
      { id: 'recovery', label: 'SM80 Black-Box Substrate', detail: '13,800 records, 627 templates, 17,408 mutations' },
      { id: 'citation', label: 'BibTeX & Links', detail: 'arXiv preprint & GitHub repository' },
    ],
  },
];

const VALID_PATHS = new Set<string>(SITE_TREE.map((n) => n.path));

export function normalizeRoute(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_PATHS.has(cleaned)) {
    return cleaned as RoutePath;
  }
  return '/';
}

export function getTreeNode(path: RoutePath): SiteTreeNode {
  return SITE_TREE.find((n) => n.path === path) ?? SITE_TREE[0];
}

export function getBreadcrumbs(path: RoutePath): SiteTreeNode[] {
  const node = getTreeNode(path);
  if (!node.parent) return [node];
  return [getTreeNode(node.parent), node];
}
