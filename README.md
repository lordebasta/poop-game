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

## v0.2
The first recruit unlocks at 12 toilets, followed by research at 60, fibres at 120, WhatsApp at 220 and mobility at 350. The front and counters stay on the left, upgrades and map occupy the centre, and the newest-first chronicle stays on the right. Older log messages become lighter.

Territory sizes are game estimates, not measured WC counts. For Italy, the approximate resident counts in [ISTAT's 2024 regional census](https://www.istat.it/comunicato-territoriale/censimento-della-popolazione-dati-regionali-anno-2024/) were used as a starting point, with household, public/commercial and tourism capacity approximated (for example 100,000 WCs for Valle d'Aosta, with 122,532 inhabitants). Later fictional regions expand the scale further.

Existing v0.1 saves keep their WC count, Gloria, purchased upgrades, and unlocked fronts. The size of the active front expands to the new estimate, reopening any unfinished territory; historically completed fronts remain marked as won.

From the regional front onward, recruited units operate concurrently in every unfinished territory. They divide the automatic conquest rate equally and redistribute their effort as territories are conquered. The player independently chooses the destination of manual expeditions; the map displays the automatic rate for each territory.
