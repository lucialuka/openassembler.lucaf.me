/**
 * Verified empirical measurements, architecture specs, testcases/01-10 audit data,
 * CLI references, and arXiv:2612.18701v1 paper metadata from github.com/lucialuka/OpenAssembler.
 */

export const PROJECT_LINKS = {
  domain: 'https://openassembler.lucaf.me',
  personalSite: 'https://lucaf.me',
  github: 'https://github.com/lucialuka/OpenAssembler',
  websiteRepo: 'https://github.com/lucialuka/openassembler.lucaf.me',
  arxiv: 'https://arxiv.org/abs/2612.18701v1',
  arxivPdf: 'https://arxiv.org/pdf/2612.18701v1',
  liquidGlassDocs: 'https://liquidglass.onemorethink.dev/docs',
  brewTap: 'brew tap lucialuka/openassembler https://github.com/lucialuka/OpenAssembler',
  brewInstall: 'brew install lucialuka/openassembler/openassembler',
} as const;

export interface HeadlineMetric {
  id: string;
  value: string;
  unit: string;
  label: string;
  context: string;
}

export const HEADLINE_METRICS: readonly HeadlineMetric[] = [
  {
    id: 'sweep',
    value: '23 / 24',
    unit: 'A100 sweeps',
    label: 'Faster than Inductor & Triton',
    context: 'Small & standard whole-model measurements in the Dec 7 A100 sweep',
  },
  {
    id: 'enqueue',
    value: '8.25×',
    unit: '429 → 52 µs',
    label: 'CUDA-graph host enqueue',
    context: 'Causal Decoder small forward replay with per-phase CUDA graphs',
  },
  {
    id: 'selected-proj',
    value: '10.66×',
    unit: '30.59 vs 326.14 µs',
    label: 'Fused FP32 shortlist projection',
    context: '512×8192×512 (16 picks/row) vs Inductor; eliminates 16 MiB intermediate',
  },
  {
    id: 'tests',
    value: '5,781',
    unit: 'local · 22 A100',
    label: 'Verified compiler & repo tests',
    context: 'Plus Memcheck, Racecheck & Synccheck clean on 64 workloads per tool',
  },
];

export interface BenchmarkSeries {
  id: string;
  category: 'models' | 'kernels' | 'graphs' | 'discovery';
  title: string;
  workload: string;
  metricUnit: string;
  lowerIsBetter: boolean;
  highlight: string;
  note: string;
  bars: readonly {
    label: string;
    value: number;
    display: string;
    isOA?: boolean;
  }[];
}

export const BENCHMARK_SERIES: readonly BenchmarkSeries[] = [
  // Whole-Model Scale
  {
    id: 'mobilenet-small',
    category: 'models',
    title: 'MobileNet Depthwise Inference (Small)',
    workload: 'NVIDIA A100-SXM4-40GB · FP32 steady-state',
    metricUnit: '× vs Inductor',
    lowerIsBetter: false,
    highlight: '3.43× Inductor speed',
    note: 'Eval-mode BatchNorm helper preservation + skipped trailing K-tile loads.',
    bars: [
      { label: 'OpenAssembler (SM80 SASS)', value: 3.43, display: '3.43×', isOA: true },
      { label: 'TorchInductor / Triton', value: 1.0, display: '1.00×' },
    ],
  },
  {
    id: 'mobilenet-standard',
    category: 'models',
    title: 'MobileNet Depthwise Inference (Standard)',
    workload: 'NVIDIA A100-SXM4-40GB · FP32 steady-state',
    metricUnit: '× vs Inductor',
    lowerIsBetter: false,
    highlight: '2.31× Inductor speed',
    note: 'Standard MobileNet training also reached 1.27× Inductor with running-state verification.',
    bars: [
      { label: 'OpenAssembler (SM80 SASS)', value: 2.31, display: '2.31×', isOA: true },
      { label: 'TorchInductor / Triton', value: 1.0, display: '1.00×' },
    ],
  },
  {
    id: 'mobilenet-training',
    category: 'models',
    title: 'MobileNet Training (Standard)',
    workload: 'Full forward + backward + optimizer step + running-state checks',
    metricUnit: '× vs Inductor',
    lowerIsBetter: false,
    highlight: '1.27× Inductor speed',
    note: 'Large-scale MobileNet inference reaches 0.89× and large training 0.48× — tracked transparently in STATUS.md.',
    bars: [
      { label: 'OpenAssembler (SM80 SASS)', value: 1.27, display: '1.27×', isOA: true },
      { label: 'TorchInductor / Triton', value: 1.0, display: '1.00×' },
    ],
  },
  {
    id: 'bf16-decoder',
    category: 'models',
    title: 'Causal Decoder Inference (Large, BF16 Operands)',
    workload: 'Diagnostic A100 run · FP32 default vs explicit BF16 matrix operands',
    metricUnit: 'ms (lower is faster)',
    lowerIsBetter: true,
    highlight: '3.18× speedup (2.42 → 0.76 ms)',
    note: 'All 82 same-input matrix checks passed; FP32 remains default while BF16 tolerance work continues.',
    bars: [
      { label: 'OpenAssembler BF16 Operands', value: 0.76, display: '0.76 ms', isOA: true },
      { label: 'OpenAssembler FP32 Default', value: 2.42, display: '2.42 ms' },
    ],
  },

  // Fused Projections & Kernels
  {
    id: 'selected-fp32-proj',
    category: 'kernels',
    title: 'Fused Linear + Gather Shortlist Inference',
    workload: '512 × 8,192 × 512 · 16 picks/row · removes 16 MiB intermediate',
    metricUnit: 'µs (lower is faster)',
    lowerIsBetter: true,
    highlight: '10.66× faster than Inductor',
    note: 'Bit-exact with unfused OpenAssembler output; max abs vs CPU 1.01e-6.',
    bars: [
      { label: 'OpenAssembler Fused', value: 30.59, display: '30.59 µs', isOA: true },
      { label: 'TorchInductor', value: 326.14, display: '326.14 µs' },
      { label: 'OpenAssembler Unfused', value: 391.55, display: '391.55 µs' },
    ],
  },
  {
    id: 'shortlist-fwd-bwd',
    category: 'kernels',
    title: 'FP32 Shortlist Training (Forward + Backward)',
    workload: '512 rows · 8,192 classes · 512 features · 16 picks/row',
    metricUnit: 'µs (lower is faster)',
    lowerIsBetter: true,
    highlight: '2.89× faster than Inductor',
    note: 'Compiled input and weight gradients skip zero contributions bit-identically across 11 measured shapes.',
    bars: [
      { label: 'OpenAssembler Fused Shortlist', value: 279.3, display: '279.30 µs', isOA: true },
      { label: 'TorchInductor', value: 807.04, display: '807.04 µs' },
      { label: 'OpenAssembler Unfused', value: 1716.22, display: '1,716.22 µs' },
    ],
  },
  {
    id: 'tiled-mse',
    category: 'kernels',
    title: 'Tiled Native FP32 Mean Squared Error',
    workload: '262,144 predictions on A100-SXM4-40GB',
    metricUnit: 'µs (lower is faster)',
    lowerIsBetter: true,
    highlight: '2.12× faster than Inductor',
    note: 'Tiling reduced standalone loss from 67.84 µs down to 7.55 µs.',
    bars: [
      { label: 'OpenAssembler Tiled MSE', value: 7.55, display: '7.55 µs', isOA: true },
      { label: 'Direct Triton', value: 5.89, display: '5.89 µs' },
      { label: 'TorchInductor', value: 16.0, display: '16.00 µs' },
    ],
  },
  {
    id: 'bf16-linear',
    category: 'kernels',
    title: 'Tiled BF16 Linear Projection',
    workload: '512 × 1,024 × 4,096 on A100-SXM4-40GB',
    metricUnit: 'µs (lower is faster)',
    lowerIsBetter: true,
    highlight: '1.23× faster than Triton tile',
    note: 'Bare GEMM schedule dropped from 120.5 to 57.2 µs; same-source cuBLAS/ptxas remains faster at 77.4 µs.',
    bars: [
      { label: 'cuBLAS (Reference)', value: 77.4, display: '77.4 µs' },
      { label: 'OpenAssembler BF16 Linear', value: 126.7, display: '126.7 µs', isOA: true },
      { label: 'Fastest Tested Triton Tile', value: 156.4, display: '156.4 µs' },
    ],
  },

  // CUDA Graph Replay & Runtime
  {
    id: 'cuda-graph-enqueue',
    category: 'graphs',
    title: 'Causal Decoder Small Forward Host Enqueue',
    workload: 'Per-phase / whole-step CUDA-graph capture & replay on A100',
    metricUnit: 'µs (lower is faster)',
    lowerIsBetter: true,
    highlight: '8.25× lower host enqueue latency',
    note: 'Eliminates per-kernel host launch overhead via static plan & guarded replay.',
    bars: [
      { label: 'OpenAssembler CUDA Graph Replay', value: 52, display: '52 µs', isOA: true },
      { label: 'Unbatched Host Enqueue', value: 429, display: '429 µs' },
    ],
  },
  {
    id: 'ragged-tiled-grad',
    category: 'graphs',
    title: 'Ragged Recommender Deterministic Training',
    workload: 'Standard scale · 3 training steps · full gradients + AdamW state',
    metricUnit: 'ms (lower is faster)',
    lowerIsBetter: true,
    highlight: '3.25× internal speedup',
    note: 'Each lane owns a gradient column in ascending token order for bit-deterministic duplicate accumulation.',
    bars: [
      { label: 'OpenAssembler Tiled Deterministic', value: 2.552, display: '2.552 ms', isOA: true },
      { label: 'TorchInductor (Paired)', value: 2.438, display: '2.438 ms' },
      { label: 'OpenAssembler Scalar Baseline', value: 8.286, display: '8.286 ms' },
    ],
  },
  {
    id: 'discovery-cache',
    category: 'graphs',
    title: 'Discovery Harness Content-Addressed Cache',
    workload: 'Local ML CEGIS preflight cold subprocess vs warm cache hit',
    metricUnit: 'ms (lower is faster)',
    lowerIsBetter: true,
    highlight: '547× faster warm preflight',
    note: 'Zero user-code execution during static AST Context Compilation.',
    bars: [
      { label: 'Warm Discovery Cache Hit', value: 3.78, display: '3.78 ms', isOA: true },
      { label: 'Cold Subprocess FX Preflight', value: 2068.0, display: '2,068.0 ms' },
    ],
  },

  // Discovery Harness G55
  {
    id: 'g55-recovery',
    category: 'discovery',
    title: 'Gap G55 Full-Contract Exact Recovery (17 Solvable Repos)',
    workload: '5 testcases/01–05 without TOML + 12 complex multi-file repos',
    metricUnit: '% recovered accurately',
    lowerIsBetter: false,
    highlight: '100% exact · 0/21 false proposals',
    note: 'Hybrid mode matches Nemotron 17/17 recovery while cutting API calls by 63.0% (27 → 10).',
    bars: [
      { label: 'Hybrid (Local ML + Nemotron CEGIS)', value: 100.0, display: '17/17 (100%)', isOA: true },
      { label: 'Local Offline ML + 3-Gate FX', value: 88.2, display: '15/17 (88.2%)', isOA: true },
      { label: 'Raw Legacy LLM (No FX Gate)', value: 5.9, display: '1/17 (5.9%)' },
      { label: 'Deterministic Static Only', value: 5.9, display: '1/17 (5.9%)' },
    ],
  },
  {
    id: 'g55-false-proposals',
    category: 'discovery',
    title: 'Incorrect Proposals Across All 21 Repos (Lower is Safer)',
    workload: 'Includes 4 negative / ambiguous / path-traversal security probes',
    metricUnit: '% incorrect proposals',
    lowerIsBetter: true,
    highlight: '0/21 incorrect · 4/4 security blocks',
    note: 'Gate 1 33-field allowlist blocks build_backend="ssh", host, and ../ path traversal.',
    bars: [
      { label: 'OpenAssembler Local / Hybrid CEGIS', value: 0.0, display: '0/21 (0.0%)', isOA: true },
      { label: 'Raw Legacy LLM (Unverified)', value: 57.1, display: '12/21 (57.1%)' },
    ],
  },
  {
    id: 'ollama-local-7',
    category: 'discovery',
    title: 'On-Device Ollama nemotron-mini:4b Benchmark',
    workload: '5 resolvable fixtures + 2 ambiguous abstention fixtures (Apple Silicon)',
    metricUnit: 'exact captures / 5',
    lowerIsBetter: false,
    highlight: '5/5 exact · 2/2 safe abstentions',
    note: 'Two recovered fixtures compiled and verified end-to-end on Modal A100-SXM4-40GB.',
    bars: [
      { label: 'OpenAssembler Harness + Ollama', value: 5, display: '5/5 + 2/2 abstain', isOA: true },
      { label: 'Single-Pass Ollama (0/2 abstain)', value: 3, display: '3/5 + 0/2 abstain' },
      { label: 'Static Baseline', value: 3, display: '3/5 + 2/2 abstain' },
    ],
  },
];

export interface ArchitectureStage {
  id: string;
  index: string;
  title: string;
  modules: string;
  summary: string;
  details: readonly string[];
  artifactTitle: string;
  artifactCode: string;
}

export const ARCHITECTURE_STAGES: readonly ArchitectureStage[] = [
  {
    id: 'frontends',
    index: '01',
    title: 'Multi-Frontend Admission',
    modules: 'pyfront/ · cppfront.py · ptx/ · modelfront/',
    summary:
      'Accepts unmodified PyTorch repositories, typed @kernel Python functions, CUDA C/C++ device sources, and raw PTX through bounded, explicit compiler contracts.',
    details: [
      'Typed Python @kernel subset lowers directly to PTX with math library, FP16/BF16/INT8 storage, warp shuffles, and float atomics.',
      'CUDA C++ extension .cu files (torch/extension.h, PYBIND11_MODULE, <<<...>>>) have host blocks isolated automatically by cppfront.',
      'PyTorch models trace on CPU via meta/FX capture, derive analytical backward passes, losses, and SGD/AdamW steps without Triton or Inductor.',
      'Unsupported GPU operations fail closed with exact file and line diagnostics.',
    ],
    artifactTitle: 'examples/vector_add.py (@kernel frontend)',
    artifactCode: `from openassembler.pyfront import Array, f32, i32, kernel

@kernel
def vector_add(a: Array(f32), b: Array(f32), out: Array(f32), n: i32):
    i = tid_x() + ctaid_x() * ntid_x()
    if i < n:
        out[i] = a[i] + b[i]`,
  },
  {
    id: 'discovery',
    index: '02',
    title: 'Zero-TOML Discovery & 3-Gate CEGIS',
    modules: 'modelfront/discovery.py · discovery_harness.py · discovery_policy.json',
    summary:
      'Statically inspects unmodified ML repositories without executing arbitrary user code, inferring entrypoints, shapes, dtypes, optimizers, and custom CUDA pairs.',
    details: [
      'Gate 1 (Static & Security): 33-field strict allowlist blocks host overrides, SSH escalation, symlinks, and path traversal (4/4 probes blocked).',
      'Gate 2 (Config Schema): Validates shapes ≤ 2²⁸, f32/i64/bool dtypes, schedules, and custom_ops bindings.',
      'Gate 3 (Isolated CPU FX Preflight): Runs inside a fresh worker subprocess with an OOM parameter budget guard.',
      'Offline local ML/RL policy uses 20 AST features calibrated for 0% false proposals; hybrid mode escalates to Nemotron only on abstention (-63% API calls).',
    ],
    artifactTitle: 'Inferred zero-TOML contract (openassembler init --dry-run)',
    artifactCode: `# Inferred by OpenAssembler; source files were not modified.
[model]
entrypoint = "model.py"
factory = "create_model"
input_shapes = [[32, 16]]
mode = "training"
optimizer = "sgd"
weight_decay = 0.0001
momentum = 0.9`,
  },
  {
    id: 'backend',
    index: '03',
    title: 'SM80 Native Optimization & Scheduling',
    modules: 'backend/ra.py · backend/sched.py · backend/unroll.py · backend/tensor.py',
    summary:
      'Replaces NVIDIA’s closed-source ptxas with an open, proof-gated SM80 optimization pipeline built on black-box hardware measurements.',
    details: [
      'Z3-proved 32-bit constant integer division compresses 13-instruction runtime reciprocals into 2–3 IMAD.HI / shift instructions across all 2³² inputs.',
      'Counted loop unrolling (×4) hides 13-cycle predicate-to-guard latencies identified on real A100 silicon.',
      'Pressure-aware linear-scan register allocation handles aligned register groups, spilling, and shared-memory bank constraints.',
      'Stage-pair FP16/BF16 LDSM + HMMA tensor GEMM pipeline uses 42 audited exact shape policies (1.033–2.460× over its own reference).',
    ],
    artifactTitle: 'Optimization passes (PTX → scheduled SM80 MIR)',
    artifactCode: `div.u32 q, x, 37  ->  IMAD.HI R4, R2, 0xdd67c8a7, RZ
rem.u32 r, x, 37  ->  SHF.R   R4, RZ, 0x5, R4
                      IMAD    R5, -R4, 0x25, R2
                      # Z3 proved ∀x∈[0, 2³²): 13 -> 3 ops

unroll_loops(4)   ->  fill 13-cycle predicate gap
list_schedule()   ->  stall · scoreboard · reuse flags`,
  },
  {
    id: 'encoder',
    index: '04',
    title: '128-bit SASS Encoder & Donor ELF Splicer',
    modules: 'isa/ · container/ · native_ownership.py · emu/',
    summary:
      'Encodes every scheduled operation into native 128-bit SM80 machine words, splices them into a donor ELF cubin container, and cryptographically audits ownership.',
    details: [
      'Constructed via systematic black-box recovery across 13,800 observed instruction records, 627 templates, and 17,408 bit-flip binary mutations.',
      'Built-in PTX reference interpreter and functional SASS emulator verify bit-exact equivalence before GPU execution.',
      'native_ownership.py guarantees 100% of executable .text instructions in the resulting cubin are emitted by OpenAssembler—zero ptxas code remains.',
      'Bit-exact 1,024/1,024-lane tensor-core nominal-exponent accumulation model captures six hardware-only concurrency and numeric hazards.',
    ],
    artifactTitle: 'Owned 128-bit SM80 SASS encoding & ownership gate',
    artifactCode: `/* 0000 */ S2R      R0, SR_TID.X ;
/* 0010 */ S2R      R2, SR_CTAID.X ;
/* 0020 */ IMAD     R0, R2, c[0x0][0x0], R0 ;
/* 0030 */ ISETP.GE P0, PT, R0, c[0x0][0x178] ;
/* gate */ native_ownership: 100% OA-owned .text
           ptxas_fallbacks: 0`,
  },
  {
    id: 'runtime',
    index: '05',
    title: 'CUDA Graph Runtime & Multi-Backend Execution',
    modules: 'gpu/ · runner.py · modelfront/runtime.py',
    summary:
      'Loads OA-owned cubins directly through the CUDA driver with per-phase CUDA-graph replay, on-device bounds guards, and seamless Modal, SSH, or local execution.',
    details: [
      'Per-phase and whole-step CUDA-graph capture cuts causal decoder small forward host enqueue from 429 µs down to 52 µs.',
      'Supports local Linux A100, remote SSH hosts (user@host), and zero-setup Modal A100-SXM4-40GB cloud workers.',
      'On-device index/label checks, Philox RNG checkpoints, and bounded KV decode keep production runs safe and reproducible.',
      'Single-command cnr compiles once into output/ and replays saved artifacts without recompiling.',
    ],
    artifactTitle: 'Production execution workflow (CLI)',
    artifactCode: `$ openassembler inspect my_repo --preflight
$ openassembler compile my_repo --backend modal --verify
$ openassembler run my_repo --backend modal --verify-application

# Or compile and run in one command:
$ openassembler cnr my_repo --discovery-assistant hybrid \\
    --verify --backend modal`,
  },
];

export interface TestcaseRepo {
  id: string;
  folder: string;
  category: 'verified-training' | 'production-audit';
  modelSummary: string;
  customKernels: string;
  verification: string;
  discoveryStatus: string;
  highlights: string;
}

export const TESTCASE_REPOS: readonly TestcaseRepo[] = [
  {
    id: '01',
    folder: '01_tabular_residual_regressor',
    category: 'verified-training',
    modelSummary: 'Residual MLP · MSE + SGD momentum + cosine LR schedule',
    customKernels: '5 Python @kernel ops (bias_gelu, residual_add_scale, sgd_momentum, mse_partial, sum_partials)',
    verification: 'Passed A100 · 3 steps · 156 checks · 0 ptxas fallbacks',
    discoveryStatus: 'Zero-TOML PASS (FX ok)',
    highlights: 'Recovers model.py:create_model [[32, 16]] f32 and matches NumPy reference bit-for-bit.',
  },
  {
    id: '02',
    folder: '02_cnn_image_classifier',
    category: 'verified-training',
    modelSummary: 'Compact CNN · Cross-Entropy + AdamW',
    customKernels: '5 Python @kernel ops (depthwise_conv3x3, channel_affine_relu, global_avg_pool, softmax_xent_rows, argmax_rows)',
    verification: 'Passed A100 · 3 steps · 84 checks · bit-exact',
    discoveryStatus: 'Zero-TOML PASS (FX ok)',
    highlights: 'Automatically recovers [[8, 3, 16, 16]] f32 image tensor contract and optimizer parameters.',
  },
  {
    id: '03',
    folder: '03_tiny_causal_lm',
    category: 'verified-training',
    modelSummary: '2-layer Causal Decoder LM · Next-token Cross-Entropy + AdamW',
    customKernels: '4 Python + 1 CUDA C (embedding_gather, rmsnorm_rows, rope_apply, causal_softmax_rows, swiglu.cu)',
    verification: 'Passed A100 · 4 steps · 460 checks · bit-exact',
    discoveryStatus: 'Zero-TOML PASS (FX ok)',
    highlights: 'Recovers [[4, 16]] i64 [0, 64) token range, AdamW (0.9, 0.95), and mixed Python + CUDA kernels.',
  },
  {
    id: '04',
    folder: '04_custom_kernels_in_model',
    category: 'verified-training',
    modelSummary: 'MLP invoking custom Python & CUDA C kernels inside forward()',
    customKernels: '6 custom ops (rmsnorm_rows, softmax_rows, bias_gelu + backward, swiglu.cu)',
    verification: 'Passed A100 · 3 steps · 106 checks · 0 fallbacks',
    discoveryStatus: 'Zero-TOML PASS (ok_without_nvcc)',
    highlights: 'Demonstrates custom_op registration and multi-output custom backward integration.',
  },
  {
    id: '05',
    folder: '05_layers_and_masks',
    category: 'verified-training',
    modelSummary: 'Unmodified model: Conv1d, depthwise Conv2d, Group/Batch/Instance/RMSNorm, masks, sin/cos',
    customKernels: 'Pure PyTorch model route (zero hand-written kernels)',
    verification: 'Passed A100 · 3 steps · 147 checks',
    discoveryStatus: 'Zero-TOML PASS (FX ok)',
    highlights: 'Recovers dual inputs [[4, 3, 16], [4, 8, 16]] with ["f32", "bool"] mask typing.',
  },
  {
    id: '06',
    folder: '06_hybrid_mamba_moe_lm',
    category: 'production-audit',
    modelSummary: 'Hybrid Mamba-2 + Sparse Top-K MoE + GQA (~2.92B params)',
    customKernels: 'Pairs selective_scan_op.py ↔ fused_selective_scan.cu (torch/extension.h isolated)',
    verification: 'Read-only static audit · OOM Guard active',
    discoveryStatus: 'Guarded (memory_budget_exceeded)',
    highlights: 'Unwraps FSDP/autocast, filters HybridMoELoss, prevents 10.86 GB laptop OOM, reports 5 exact model blockers.',
  },
  {
    id: '07',
    folder: '07_bev_fusion_autonomous',
    category: 'production-audit',
    modelSummary: 'BEVFusionNet multi-sensor autonomous perception',
    customKernels: 'Pairs bev_pool_op.py ↔ bev_pool_v2.cu (forward + backward)',
    verification: 'Read-only static audit · 10 model blockers pinpointed',
    discoveryStatus: 'Safe abstain (missing_shape_evidence)',
    highlights: 'Binds nested YAML cfg + image_size [256, 704]; separates infer.py host notices from model blockers.',
  },
  {
    id: '08',
    folder: '08_se3_protein_diffusion',
    category: 'production-audit',
    modelSummary: 'SE(3) Invariant Point Attention Protein Diffusion',
    customKernels: 'Pairs guarded try:import ipa_op.py ↔ fused_ipa_attention.cu',
    verification: 'Read-only static audit · dynamic shape & cdist flagged',
    discoveryStatus: 'Safe abstain (missing_shape_evidence)',
    highlights: 'Moves 7 train.py/losses notices to host_notices while flagging exact model einsum/cdist ops.',
  },
  {
    id: '09',
    folder: '09_av_flow_codec',
    category: 'production-audit',
    modelSummary: 'Joint Audio-Visual Flow Codec with Residual Vector Quantization',
    customKernels: 'Pairs rvq_op.py ↔ fused_rvq_lookup.cu',
    verification: 'Upgraded false negative 0 → 5 exact blockers',
    discoveryStatus: 'Safe abstain (missing_shape_evidence)',
    highlights: 'Detects missing forward() wrapper for forward_flow and surfaces ADAM_ZERO_GRAD_BIAS_TRAP.',
  },
  {
    id: '10',
    folder: '10_pino_fluid_surrogate',
    category: 'production-audit',
    modelSummary: '3D Physics-Informed Fourier Neural Operator (HybridFNOMeshNet3D)',
    customKernels: 'Pairs spectral_conv_op.py ↔ fused_spectral_conv3d.cu',
    verification: 'Upgraded 2 → 13 exact model blockers',
    discoveryStatus: 'Safe abstain (missing_shape_evidence)',
    highlights: 'Cleanly moves 10 losses/ FFT lines to host_notices while flagging Conv3d and torch.fft.rfftn.',
  },
];

export interface DemoChapter {
  id: string;
  timeSec: number;
  timeLabel: string;
  title: string;
  command: string;
  detail: string;
}

export const DEMO_CHAPTERS: readonly DemoChapter[] = [
  {
    id: 'shell',
    timeSec: 0,
    timeLabel: '0:00',
    title: 'Interactive Shell & Banner',
    command: 'openassembler',
    detail: 'Opens the native TTY shell with workspace summary, Tab completion, and Modal/SSH/local backends.',
  },
  {
    id: 'preflight',
    timeSec: 3.4,
    timeLabel: '0:03',
    title: 'Static Preflight Inspection',
    command: 'inspect testcases/01_tabular_residual_regressor --preflight',
    detail: 'Scans Python models and @kernel files statically with zero user-code execution.',
  },
  {
    id: 'init',
    timeSec: 7.4,
    timeLabel: '0:07',
    title: 'Zero-TOML Contract Inference',
    command: 'init testcases/01_tabular_residual_regressor --dry-run',
    detail: 'Scaffolds a reproducible [model] contract (factory, shapes, SGD momentum) without touching source code.',
  },
  {
    id: 'harness',
    timeSec: 11.4,
    timeLabel: '0:11',
    title: 'Discovery Harness & Live Stages',
    command: 'compile $DEMO_WS/03_tiny_causal_lm --discovery-assistant local --dry-run',
    detail: 'Executes the offline local ML/CEGIS policy and live stage checklist on a zero-TOML causal LM repo.',
  },
  {
    id: 'mamba',
    timeSec: 16.5,
    timeLabel: '0:16',
    title: 'Production Mamba-MoE Audit',
    command: 'inspect testcases/06_hybrid_mamba_moe_lm --preflight',
    detail: 'Unwraps FSDP/autocast, isolates PyTorch .cu extension host blocks, and pinpoints exact model blockers.',
  },
];

export const DEMO_TAPE_SOURCE = `# OpenAssembler CLI Demo — Charm VHS Tape
Output demo.mp4

Set Shell "bash"
Set FontSize 18
Set Width 1200
Set Height 650
Set Padding 25
Set WindowBar Colorful
Set BorderRadius 10
Set Theme "Catppuccin Mocha"
Set TypingSpeed 28ms
Set Framerate 30

Hide
Type \`export PS1="\\[\\e[38;5;111m\\]~/OpenAssembler\\[\\e[0m\\] \\[\\e[38;5;245m\\]$\\[\\e[0m\\] "\`
Enter
Type \`DEMO_WS="$(mktemp -d)" && cp -r testcases/03_tiny_causal_lm "$DEMO_WS/03_tiny_causal_lm" && rm -f "$DEMO_WS/03_tiny_causal_lm/openassembler.toml"\`
Enter
Type "clear"
Enter
Sleep 300ms
Show

Type "openassembler"
Enter
Sleep 2400ms

Type "inspect testcases/01_tabular_residual_regressor --preflight"
Enter
Sleep 2600ms

Type "init testcases/01_tabular_residual_regressor --dry-run"
Enter
Sleep 2400ms

Type "compile $DEMO_WS/03_tiny_causal_lm --discovery-assistant local --dry-run"
Enter
Sleep 3000ms

Type "inspect testcases/06_hybrid_mamba_moe_lm --preflight"
Enter
Sleep 3000ms

Type "exit"
Enter
Sleep 800ms

Hide
Type \`rm -rf "$DEMO_WS"\`
Enter
Show`;

export const PAPER_DATA = {
  arxivId: 'arXiv:2612.18701v1',
  submittedDate: 'Submitted 11 Dec 2026',
  title: 'OpenAssembler: Customized Machine Learning Compilation and Whole-Model Execution',
  author: 'Qingyang Lucas Fang',
  categories: 'cs.PL · cs.DC · cs.LG · cs.PF',
  abstractParagraphs: [
    'Modern GPU deep-learning compilers such as TorchInductor and Triton emit PTX intermediate code and delegate final register allocation, instruction scheduling, and machine-code generation to NVIDIA’s closed-source ptxas assembler. OpenAssembler is an open-source native compiler (currently targeting SM80 / NVIDIA A100) and runtime that eliminates ptxas, Triton, TorchInductor, and cuBLAS fallbacks from GPU code execution: every instruction executed on the GPU is generated, scheduled, and encoded as 128-bit SM80 SASS by OpenAssembler, spliced into a donor ELF cubin container, and verified by an ownership audit.',
    'To construct a sound SM80 backend without vendor ISA documentation, OpenAssembler performs systematic black-box recovery across 13,800 observed instruction records (627 templates) and 136 bit-flip fuzzing seeds (17,408 binary mutations). Controlled A100 microbenchmarks measure scalar fixed-pipe latencies (4, 5, and 13 cycles across 42 instruction pairs), clocked HMMA throughput, six hardware-only concurrency and numeric hazards invisible to functional emulators, and a bit-exact 1,024/1,024-lane tensor-core nominal-exponent accumulation model.',
    'On top of this substrate, OpenAssembler applies Z3-proved 32-bit constant integer division, pressure-aware aligned register allocation and spilling, shape-general FP32 model kernels, a stage-pair FP16/BF16 tensor GEMM pipeline with 42 audited exact shape policies yielding 1.033–2.460× speedups over its own reference, and per-phase/whole-step CUDA-graph replay cutting causal decoder small forward host enqueue from 429 µs to 52 µs.',
  ],
  substrateMetrics: [
    { figure: '13,800', label: 'Observed SM80 instruction records', note: '627 recovered ISA templates' },
    { figure: '17,408', label: 'Binary bit-flip mutations', note: 'Across 136 fuzzing seeds' },
    { figure: '4 / 5 / 13', label: 'Measured fixed-pipe cycle latencies', note: 'Across 42 A100 instruction pairs' },
    { figure: '1,024 / 1,024', label: 'Bit-exact tensor-core lanes', note: 'Nominal-exponent accumulation model' },
    { figure: '6', label: 'Hardware-only silicon hazards', note: 'Invisible to functional emulators' },
    { figure: '42', label: 'Audited tensor GEMM shape policies', note: '1.033–2.460× over own reference' },
  ],
  bibtex: `@misc{fang2026openassembler,
  title         = {OpenAssembler: Customized Machine Learning Compilation and Whole-Model Execution},
  author        = {Qingyang Lucas Fang},
  year          = {2026},
  month         = {dec},
  eprint        = {2612.18701},
  archivePrefix = {arXiv},
  primaryClass  = {cs.PL},
  url           = {https://arxiv.org/abs/2612.18701v1}
}`,
} as const;
