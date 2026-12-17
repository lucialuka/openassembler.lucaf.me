# OpenAssembler CLI Demo — Charm VHS Tape
# Records a live, reproducible ~21-second walkthrough of OpenAssembler's
# interactive shell, static preflight, zero-TOML contract inference, and
# local ML/CEGIS discovery harness on real repositories in testcases/.
# Compile with: vhs demo.tape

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

# Hidden setup: clean prompt & reproducible read-only repo workspace
Hide
Type `export PS1="\[\e[38;5;111m\]~/OpenAssembler\[\e[0m\] \[\e[38;5;245m\]$\[\e[0m\] "`
Enter
Type `export PYTHONPATH="${OPENASSEMBLER_REPO:-/tmp/OpenAssembler}"`
Enter
Type `openassembler() { python3 -m openassembler "$@"; }; export -f openassembler`
Enter
Type `DEMO_WS="$(mktemp -d)" && cp -r "${PYTHONPATH}/testcases/03_tiny_causal_lm" "$DEMO_WS/03_tiny_causal_lm" && rm -f "$DEMO_WS/03_tiny_causal_lm/openassembler.toml"`
Enter
Type `cd "${PYTHONPATH}" && clear`
Enter
Sleep 300ms
Show

# 1. Launch interactive OpenAssembler shell
Type "openassembler"
Enter
Sleep 2400ms

# 2. Static preflight on testcase 01 (tabular residual regressor + custom kernels)
Type "inspect testcases/01_tabular_residual_regressor --preflight"
Enter
Sleep 2600ms

# 3. Zero-TOML contract inference (no source files modified)
Type "init testcases/01_tabular_residual_regressor --dry-run"
Enter
Sleep 2400ms

# 4. Local ML discovery harness & live stage checklist on a zero-TOML copy of testcase 03
Type "compile $DEMO_WS/03_tiny_causal_lm --discovery-assistant local --dry-run"
Enter
Sleep 3000ms

# 5. Production-scale repo preflight: FSDP unwrapping, CUDA .cu isolation & blockers
Type "inspect testcases/06_hybrid_mamba_moe_lm --preflight"
Enter
Sleep 3000ms

# 6. Clean exit back to terminal
Type "exit"
Enter
Sleep 800ms

# Hidden cleanup so workspace stays untouched and reproducible
Hide
Type `rm -rf "$DEMO_WS"`
Enter
Show
