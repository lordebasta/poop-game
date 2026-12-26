# Vincere la guerra
A single-player unfolding incremental game in Italian. The Rust engine compiles directly to WebAssembly without dependencies, and the HTML/JS UI runs entirely in the browser.

## Play
The GitHub Pages deployment uses the main branch and the /docs directory.

## Running the ready-to-host build
The four files in `docs/` are all that the host needs. Serve that directory with any static HTTPS web host. For local testing, run `python3 -m http.server 8000 --directory docs` and open http://localhost:8000. Opening index.html directly via file:// may fail because browsers protect local WebAssembly fetches.

## Rebuilding the engine
Install Rust with rustup, then:
```sh
rustup target add wasm32-unknown-unknown
cargo test
cargo build --target wasm32-unknown-unknown --release
cp target/wasm32-unknown-unknown/release/vincere_la_guerra.wasm docs/game.wasm
node test-wasm.mjs
```

All game progress is stored locally in the player's browser. Export/import saves from the Partita menu (unlocked with the first city). Offline progression is capped at 24 hours per absence, and special new-front events require player input. All territory and toilet counts are fictional game balance values.
