# Vincere la guerra — contesto di progetto e passaggio di consegne

Aggiornato il 2 gennaio 2027. Documento di sviluppo (contiene spoiler).

**Stato: v0.2 pubblicata; sviluppo in pausa.** Questo commit salva soltanto il contesto. Non applicare il backlog, cambiare il codice, bilanciare o pubblicare una nuova versione prima di un'esplicita richiesta di riprendere.

## Visione e principi di design

- Gioco incrementale *unfolding*, in italiano. «Vincere la guerra» è un modo scherzoso di dire andare a fare la cacca. Il giocatore conquista WC, non combatte persone.
- Riferimenti estetici: Candy Box! **1**, soprattutto il suo minimalismo testuale e la scoperta progressiva, e A Dark Room; anche Universal Paperclips e Kittens Game come riferimenti di genere. Grafica essenziale, font monospaziato, ASCII, pochissimi elementi all'inizio. Nessun bisogno di riprodurre materiale originale di questi giochi.
- Prima schermata: un pulsante («Vai a vincere la guerra») e il minimo indispensabile. La soddisfazione nasce dal fare un lavoro a mano, scoprire che si può delegare e poi vedere il mondo espandersi. Sbloccare un sistema alla volta; non un pannello di opzioni dopo dieci clic. Far sì che le attese abbiano senso e che lasciando il browser si continui a progredire.
- Esperienza a partita singola con un finale vero: non servono prestigio, reset obbligatori, rigiocabilità, account, multiplayer o backend.
- Campagna: primo WC → quartiere → città → Nord Italia → Italia intera → Europa → altri continenti → Inferno (primo decesso del gruppo) → Paradiso (buone azioni) → civiltà/mondi alieni. Scoperte sorprendenti, niente anticipazioni sull'interfaccia iniziale o nel testo promozionale. Potenziare biologia, reclutamento, mobilità/logistica e poi ricerca, senza rivelare in anticipo.
- Scale territoriali plausibili per i luoghi reali: stime di WC da popolazione, case, servizi, esercizi e turismo; non dati di un inesistente censimento dei WC. Regolare la durata con i costi, le soglie e la produzione, non soltanto gonfiando le capacità. La Valle d'Aosta con 240 WC era chiaramente troppo piccola; v0.2 la porta a circa 100.000. Anche il quartiere da 500 WC è troppo rapido.
- Conquiste parallele: quando più regioni sono aperte, gli alleati lavorano contemporaneamente su tutte, ridistribuendo lo sforzo; il giocatore sceglie separatamente la destinazione manuale. Scoperta scaglionata e lavoro parallelo sono compatibili.

## Stato tecnico e pubblicazione

- Repository: [lordebasta/poop-game](https://github.com/lordebasta/poop-game). Sito: [Vincere la guerra](https://lordebasta.github.io/poop-game/). GitHub Pages gratuito, branch `main`, cartella `/docs`. Preservare questo URL. Non servono servizi a pagamento o credenziali condivise.
- Ultima versione di gioco verificata: v0.2, commit `b62dda5401984d42d0d48a627a9dba71f9c7bc55`. I contenuti di `docs/` costituiscono l'artefatto statico pubblicato. Il motore è Rust senza dipendenze compilato in WebAssembly; HTML/CSS/JavaScript leggeri. File: `src/lib.rs`, `Cargo.toml`, `Cargo.lock`, `test-wasm.mjs`, `docs/index.html`, `docs/game.js`, `docs/style.css`, `docs/game.wasm`, `docs/.nojekyll`; istruzioni in [README.md](README.md).
- Funzioni già disponibili: nove fronti, conquiste manuali/automatiche, potenziamenti, log, mappe testuali, avanzamento offline fino a 24 ore, esportazione/importazione JSON, salvataggi locali. Soglie v0.2 (da rivedere): reclutamento 12 WC, potenziamento biologico 60, fibre 120, WhatsApp 220, mobilità/mappa 350. Non sono obiettivi di bilanciamento della prossima versione.
- Layout v0.2: sinistra statistiche + fronte sempre visibili, centro tab Potenziamenti/Mappa, destra Cronaca sempre visibile su desktop con notizie più vecchie sbiadite; su schermi stretti si dispone in verticale.
- La v0.2 ha mantenuto i salvataggi della v0.1: WC, Gloria, acquisti e fronti sbloccati, ampliando i territori aperti e lasciando quelli storici conquistati. Il salvataggio appartiene al browser: cambiare origine richiede esportazione/importazione; non azzerare la partita durante un aggiornamento o richiedere nuove credenziali.
- Verificare sempre lo stato reale di `main` prima di intervenire. Per compilare e provare:
  ```sh
  rustup target add wasm32-unknown-unknown
  cargo test
  cargo build --target wasm32-unknown-unknown --release
  cp target/wasm32-unknown-unknown/release/vincere_la_guerra.wasm docs/game.wasm
  node test-wasm.mjs
  python3 -m http.server 8000 --directory docs
  ```
  Testare il gioco tramite HTTP(S), non `file://`. Solo dopo autorizzazione, verificare le modifiche in browser, aggiornare Rust e artefatti insieme, pubblicare su main via integrazione GitHub, controllare che il workflow Pages sia riuscito e che i file realmente serviti corrispondano alla build testata.

## Feedback già recepito nella v0.2 e da preservare

- Tre colonne, fronte e statistiche a sinistra, Potenziamenti/Mappa al centro, Cronaca a destra senza tab; non mostrare «Potenziamento ottenuto» nelle statistiche.
- Cronaca con il nuovo in alto e graduale dissolvenza delle vecchie notizie. Nel contatore Gloria mantenere numero e +X/s, senza il testo «dalle conquiste». Aggiungere solo dettagli nei tooltip come da backlog.
- Conservare il tono delle idee amate nel playtest, in particolare WhatsApp e Fibre strategiche.
- L'automazione si distribuisce fra le regioni aperte in parallelo; la selezione del giocatore resta indipendente. Non regredire all'esercito che conquista una regione alla volta.

---

## Backlog del playtest (non applicato)

Versione attuale: v0.2 (pubblicata su https://lordebasta.github.io/poop-game/).
Repository: lordebasta/poop-game.

## 26 dicembre 2026, 11:04 — feedback su v0.2

- [ ] **Potenziamenti:** semplificare la tab. Le descrizioni dei potenziamenti non devono essere visibili accanto ai pulsanti; mostrarle nei tooltip dei rispettivi pulsanti.
- [ ] **Fibre strategiche:** al posto di «13%», usare il testo «Un sesto delle nuove conquiste può intasarsi». Allineare il valore effettivo della probabilità alla descrizione quando si applicherà il feedback (1/6).
- [ ] **Gloria:** sul tasso «+X/s» aggiungere un tooltip con la scomposizione del guadagno: quanta Gloria al secondo deriva dalle conquiste automatiche delle persone e quanta dai WC intasati. Mantenere il contatore compatto.
- [ ] **WC intasati:** togliere la frase visibile «alcuni si stappano»; trasferire la spiegazione dello stappamento nel tooltip del contatore.
- [ ] **Ritmo e realismo:** il quartiere (attualmente 500 WC) si completa ancora troppo in fretta. Stimare quanti WC ci sono plausibilmente in un quartiere vero, tenendo conto di abitazioni e servizi commerciali/pubblici, anziché scegliere un numero arbitrario. Rivedere i tempi e il bilanciamento del primo fronte affinché le conquiste siano davvero graduali, evitando che pochi clic e un po' di automazione sblocchino tutto subito.

Nota per l'implementazione futura: tooltip accessibili anche con tastiera e touch; conservare i salvataggi esistenti. Non applicato alcun cambiamento.
## 26 dicembre 2026, 11:09 — cronaca e dinamica degli intasamenti

- [ ] **Cronaca:** eliminare il numero di WC riportato sotto ogni log. Lasciare solo il testo della notizia e l'effetto visivo di dissolvenza delle notizie meno recenti.
- [ ] **Contatore WC intasati:** non mostrare la Gloria/s in questa voce (appartiene al tasso di Gloria, come da feedback precedente). Mostrare invece quanti WC si intasano ogni secondo (+X/s) e quanti si stappano (−Y/s), con una presentazione delle due velocità da definire in modo compatto; la variazione netta è +X−Y.
- [ ] **Bilanciamento intasamenti/stappamenti:** distinguere la quantità di persone attive (amici, gruppi WhatsApp, social media ecc.) dalla loro velocità individuale di conquista. Il tasso di stappamento deve dipendere dal numero di persone, crescendo quando aumentano i partecipanti (per esempio passando da 100 a 150 persone), ma non necessariamente in modo lineare. Scegliere una formula bilanciata che tenga conto anche del carico di WC intasati, senza tassi negativi né stappamenti impossibili. Gli upgrade specifici di biologia possono modificare la durata/difficoltà di uno stappamento.
- [ ] **Separazione dei moltiplicatori:** un upgrade come un espresso di gruppo, che aumenta quanto velocemente tutti conquistano i WC, deve aumentare il tasso di nuovi intasamenti, non automaticamente il tasso di stappamento. In questo modo può aumentare la derivata del numero di WC intasati e la loro produzione di Gloria. Studiare un buon bilanciamento quando sarà dato il via, senza fare modifiche per ora.

## 26 dicembre 2026, 11:12 — sistema di ricerca autonomo

- [ ] **Sblocco dopo la prima città:** quando la città iniziale è interamente conquistata, appare un nuovo tipo di reclutamento: i ricercatori. Sono persone assunte/reclutate per produrre punti ricerca, non per conquistare direttamente WC.
- [ ] **Punti ricerca:** i ricercatori generano progressivamente PR; la quantità dei ricercatori determina la produzione dei PR nel tempo. I punti sono una risorsa separata dalla Gloria e il loro contatore deve comparire tra le statistiche nella colonna sinistra (solo dopo lo sblocco).
- [ ] **Nuova tab Ricerca:** aggiungerla alle tab centrali dopo lo sblocco. Mostrare le ricerche scopribili progressivamente con il loro costo in PR. Quando il giocatore ha accumulato abbastanza punti, può spenderli per acquistare/sbloccare quella ricerca.
- [ ] **Effetti globali:** le tecnologie sbloccate possono migliorare l'efficienza di tutti i follower/reclutati. Esempio proposto: «Intestino d'acciaio» aumenta di X% la produttività delle persone (valore e bilanciamento da definire). Distinguere le ricerche sulla produttività da quelle che incidono su probabilità/durata degli intasamenti. L'idea iniziale di scegliere manualmente una ricerca in corso è stata superata dalla decisione finale di accumulare e spendere i PR.

Non implementato; attendere il via del proprietario del progetto.

## 26 dicembre 2026, 11:16 — mappe ASCII realistiche

- [ ] **Cartografia ASCII:** dal Nord Italia in poi, sostituire i semplici blocchetti con sigle con vere sagome geografiche riconoscibili, rispettando la posizione e la forma relativa dei territori. Disegnare confini e coste in caratteri ASCII (slash, backslash, trattini, underscore, barre verticali). Inserire i nomi delle regioni all'interno dei rispettivi confini ove lo spazio lo consente; per le regioni piccole usare etichette leggibili.
- [ ] **Conquista visiva:** riempire l'interno delle regioni con puntini colorati in funzione dello stato attuale di conquista. I contorni e le etichette rimangono leggibili; l'avanzamento si deve vedere gradualmente sulla cartina. Mantenere anche le informazioni quantitative per territorio e la selezione della destinazione manuale. Adattare le mappe successive (Italia, Europa, mondo e fronti fantastici) allo stesso stile ASCII.
 
Non implementato; attendere il via del proprietario del progetto.

## 26 dicembre 2026, 11:21 — persone come risorsa e automazione del reclutamento

- [ ] **Due azioni manuali:** dopo lo sblocco del reclutamento, mantenere nella colonna sinistra il pulsante «Vai a vincere la guerra» e aggiungere un pulsante separato «Recluta» / «Recluta un amico», che aggiunge una persona. All'inizio del gioco resta solo il pulsante di conquista.
- [ ] **Persone reclutate:** introdurre un contatore effettivo delle persone/follower nell'esercito, distinto dai canali di reclutamento. Sono le persone a conquistare automaticamente i WC; le tecnologie e i bonus biologici possono cambiare la produttività individuale/globale. Il numero di persone deve anche alimentare la dinamica di stappamento già richiesta.
- [ ] **Gruppo WhatsApp:** acquistare/creare un gruppo aggiunge direttamente persone, per esempio 10 (non 100) a ogni nuovo gruppo; prevedere potenziamenti del gruppo WhatsApp per migliorare il reclutamento. Non produrre direttamente un numero fisso di WC/s come in v0.2.
- [ ] **Automazione del reclutamento:** gli influencer intestinali e il franchising Autogrill fanno arrivare nuove persone al secondo, invece di produrre direttamente WC/s. La progressione passa da reclutare manualmente a delegare il reclutamento, mentre i follower conquistano bagni. Bilanciare i costi e i tassi per impedire che la crescita esploda troppo rapidamente, mantenendo le conquiste parallele nelle regioni.

Questa modifica sostituisce il vecchio modello v0.2 nel quale amici, gruppi e influencer producono direttamente WC/s. Non implementato; attendere il via del proprietario del progetto.

---

## Note di progettazione e checklist per la prossima release

Questi sono controlli e soluzioni proposte, **non modifiche già implementate**. Le anomalie qui riportate sono state ricavate da sorgenti v0.2 e da simulazioni isolate; non dimostrano che un giocatore abbia perso progressi o incontrato il problema. Riprodurle in browser o con test di integrazione prima di pubblicare. Priorità: feedback esplicito, conservazione dei salvataggi, possibilità di finire e ritmo; le rifiniture facoltative non devono dilatare inutilmente la release.

### 1. Salvataggi: gate obbligatorio

- Il formato attuale usa `vincere-la-guerra.v1`, array di 109 campi. Un diverso `g_save_len()` può far scartare il vecchio array; il successivo autosalvataggio iniziale sarebbe distruttivo. Decodificare esplicitamente i formati legacy, conservare JSON originale e backup prima di scrivere un nuovo formato (preferibilmente nuova chiave), migrare WC, Gloria, acquisti, destinazione, fronti vinti e cronaca; definire come convertire i vecchi canali in persone e ricercatori senza perdere gli acquisti. Verificare serializzazione e nuovo reload prima di sostituire dati; non ricalcolare come incompleti i fronti storici solo perché ora hanno capacità maggiori.
- Se versione sconosciuta, JSON invalido/troncato o load/render fallito: non scrivere il salvataggio originale all'avvio, ai tick, agli eventi di visibilità/chiusura o tramite azioni; rendere disponibile l'esportazione dell'originale e un riavvio esplicito, mai automatico. Test legacy reale, migrazione, reload, file malformati e conservazione byte per byte.
- Due schede dello stesso browser: v0.2 salva snapshot interi senza ownership; in un harness A salva 11 WC e chiudere B ferma a 0 sovrascrive con timestamp più recente. Riprodurre in profilo isolato; un solo writer, secondaria in sola lettura, ricaricare ultimo snapshot prima del takeover; ad es. Web Locks su HTTPS, fallire in sicurezza su conflitto. Non usare solo timestamp o conteggio WC per decidere autorità. Test chiusura in entrambi gli ordini, vecchia scheda durante aggiornamento, reset/import intenzionali. Una versione precedente non rispetta nuovi lock: isolare la chiave nuova.
- Scrittura localStorage negata: warning/export v0.2 sono nascosti sotto 20 WC. Rendere visibile subito un avviso e «Scarica salvataggio» anche al primo clic, senza sporcare l'avvio sano. Test scritture rifiutate, quota dopo scrittura sana, esportazione dallo stato in memoria, import/reload. Permettere accesso intenzionale a Import anche a 0 WC (es. fragment che apre il pannello, non importa automaticamente), con validazione e conferma prima di sostituire progressi, test annullamento e file invalidi.
- Avvio: v0.2 mostra il gioco prima del render riuscito, nascondendo l'errore del loader; WASM v0.1 manca un export richiesto da v0.2. Validare interfaccia engine, stato e render prima di abilitare pulsanti/scritture. Retry visibile su errore, dati immutati. Asset JS/CSS/WASM in path versionati coerenti, mantenere gli asset precedenti durante la transizione. Test primo accesso, reload con cache precedente e salvataggio v0.2, pagina precedente ancora aperta, WASM 404/corrotto/incompatibile.

### 2. Economia, ritmo e offline

- Testare partenza normale, clic rapidi e ritorno da inattività. Garantire la scoperta separata del reclutamento manuale, della sua automazione e della Ricerca dopo la città, anche se un tick attraversa più soglie. Conservare il progresso maturato; separare la coda narrativa dai crediti effettivi. Trigger Ricerca persistente sul completamento della città, non sull'essere esattamente nella schermata città.
- Bilanciare sulla base dei tassi: persone reclutate e incremento persone/s; produttività WC/persona/s; stock intasato, ingressi e stappamenti; Gloria/s da conquiste e da intasamenti; PR/s da ricercatori. Distinguere le fonti e misurare il tempo di percorrenza dei primi fronti. Incremento batch WhatsApp esattamente 10 persone (non 100); influencer e Franchising Autogrill producono persone/s. Espressi aumentano produttività senza aumentare automaticamente lo stappamento. I WC conquistati restano storicamente conquistati quando si stappano.
- Tick cadence: v0.2 paga Gloria da clogs prima di aggiungere clogs nuovi, quindi 15 s offline non equivalgono a 30 tick da 0,5 s. Fixture con 100 nuove conquiste/s, 25% clogs, durata 170 s, C0=0: singolo tick crea 375 clogs, 0 Gloria da clogs; tick brevi circa 359,46 clogs e 58,12 Gloria da clogs. Entrambi danno 1.500 Gloria base. Se il nuovo modello usa influsso costante r e lifetime T in intervallo d, C1 = C0 exp(-d/T) + r T (1-exp(-d/T)); integrale del numero intasato = T(C0+r d-C1). Moltiplicare per il coefficiente di Gloria; segmentare ai cambi di tasso/regola, mantenere il carry per quantità intere. Non introdurre loop per frame nel catch-up. Testare cloni dello stesso save con tick foreground/offline e tolleranze di arrotondamento esplicite.
- Conquista: v0.2 prima del Nord usa la destinazione scelta anche per l'automazione; da Nord in poi ripartisce. Testare selezione manuale, redistribuzione e spillover al confine (fixture una conquista restante in una regione e azione da sei). Non cambiare arbitrariamente le semantiche pre-regionali. Sbloccare nuove aree per gruppi se si rivede la campagna successiva, con almeno due aree aperte quando possibile; conservare lavoro simultaneo ovunque già scoperto e ogni progresso di un vecchio save.

### 3. Finale raggiungibile (gate obbligatorio)

La v0.2 consente spese facoltative dopo un fronte terminato, benché le conquiste non producano più Gloria. Senza Fibre strategiche non ci sono clogs residui. Evitare che la partita singola diventi impossibile da concludere.

- **Inferno:** servono 100 Merito; una buona azione costa 2M Gloria e dà 12 Merito. Senza Fondazione non c'è Merito passivo. Fixture da un percorso legale: entro fine quartiere 3 amici + 2 gruppi WhatsApp; fine città 3 influencer; fine Nord 3 Autogrill + 1 lab + 3 Brigate; fine Italia 1 passaporto; fine Europa 3 compagnie aeree + 1 Digestione globale; durante Inferno 4 Reggimenti, niente Fibre/Fondazione/azioni buone. A Inferno completo: 7.517.702.500 conquiste, 2.030.347.028 Gloria. xMax Autogrill (13, costo 1.965.840.000), Brigata (3, 55.640.091), WhatsApp (15, 7.915.599) lascia 951.338 Gloria e 0 Merito, senza mezzo di progredire. Offrire, a fronte completo se necessario, una buona azione gratuita decisiva (es. «Offri l'ultimo rotolo»), conservando il click intenzionale per entrare nel prossimo fronte. Test 0/99/100+ Merito, azioni normali, Fondazione, reload e save migrato; niente premio ripetuto.
- **Paradiso:** stessa sequenza più 9 buone azioni per aprire il Paradiso, sempre senza Fibre. A Paradiso completo: 27.517.702.500 conquiste, 22.012.347.028 Gloria. Due Reggimenti aggiuntivi (6.410.251.875 + 13.782.041.532) e un Coro (1.500.000.000) lasciano 320.053.621 Gloria, meno del miliardo per la nave. Soluzione preferita: lancio manuale ottenuto completando il fronte, non pagamento da valuta esaurita; alternativa deve garantire ricavo finito e visibile. Test con/senza fondi, acquisti dopo completamento, zero clogs, save bloccato migrato. La transizione finale aliena è già gratuita: smoke test. Non rivelare capitoli prima della loro scoperta.

### 4. Cronaca, acquisti e accessibilità

- Separare scoperta da azione eseguita: v0.2 annuncia creazione del gruppo al solo unlock (220 WC) anche con 0 gruppi. Test messaggio di disponibilità; solo all'acquisto effettivo annunciare «Gruppo creato. Dieci amici si sono uniti.»; aggregare guadagni passivi/inattività, non una notizia per persona; eliminare conteggi WC generici dai log. Nessun doppione al reload/import. Possibile cameo narrativo di Giuseppe al primo reclutamento, senza nuovo prerequisito.
- Log in ordine cronologico corretto: apertura del capitolo prima dei risultati del capitolo. Fixture con 1 WC restante in Europa orientale, 3 compagnie aeree, passaporto, Digestione globale: v0.2 in mezzo secondo apre il mondo e completa Antartide; un'ora può raggiungere Inferno. Il log attuale registra risultati prima delle frasi di apertura. Riassumere risultati offline senza sottrarre progresso.
- Inserire soltanto nuove righe nella cronaca, non ricostruire tutta la live region ad ogni evento; ripristinare storia silenziosamente, annunci accessibili singoli. Ridurre lavoro DOM quando la pagina è nascosta senza fermare l'economia.
- Desktop: destra persistente con notizie sbiadite. Larghezze ≤1050: un'ultima notizia vicino al fronte dopo unlock e un link «Vai alla cronaca», storia completa inline (non tab); niente doppio annuncio. Test 320/390/768/desktop, azione mentre altra tab centrale aperta, focus/touch, nessuno scroll orizzontale globale salvo dentro la mappa. Contrasto vecchie notizie v0.2 circa 2,71:1; usare un grigio leggibile (es. #6e6e6e su bianco 5,1:1).
- Tooltip di descrizioni e tassi accessibili anche a tastiera/touch, incluso quando l'acquisto è disabilitato; dettaglio separato che non compra accidentalmente. Prezzi visibili. Se resta xMax, mostrare quantità, costo totale, effetto (es. +30 persone una sola volta rispetto a +X persone/s), senza spendere più di quanto mostrato. Calcolo quote e acquisto dalla stessa routine Rust; test curva attuale 846/847 Gloria per 2/3 gruppi (130+247+470), limiti, tick fra preview e click. Rifinitura facoltativa, prezzi di esempio non vincolanti.

### 5. Mappe ASCII

- Un livello di geometria con ID stabili per regioni e stadi; il Nord mostra otto regioni, l'Italia tutte e venti, incluse le otto già conquistate (colorate, non interattive, nessuna nuova attività o conteggio). Conservare storico migrato anche se le vecchie capacità erano inferiori. Disegnare confini/coste riconoscibili e puntini dinamici; nomi brevi o etichette attaccate per regioni strette, nome completo e stato accanto. Non usare soltanto il colore per distinguere lo stato. Evitare spoiler e mantenere scelta manuale e tasso per regione.
- Fonte geografica possibile: [geojson-italy](https://github.com/guglielmo/geojson-italy), [TopoJSON regionale](https://github.com/guglielmo/geojson-italy/blob/main/topojson/limits_IT_regions.topo.json) derivato da ISTAT (CC BY 4.0, dare attribuzione a ISTAT e alla conversione, dichiarare semplificazione). Esperimento di rasterizzazione con celle mono 2:1: 40×13 rappresenta tutte le otto regioni ma con contorni di una cella Valle d'Aosta e Liguria non hanno spazio interno per testo; anche 64×21 non risolve entrambe. Ritoccare a mano o etichettare esternamente le forme strette, senza sacrificare fedeltà. Asset statici locali, nessuna dipendenza runtime da mappe esterne. Adattare l'approccio a Europa, continenti e fronti fantastici.
- Fonti per stime: [ISTAT, censimento popolazione regionale 2024](https://www.istat.it/comunicato-territoriale/censimento-della-popolazione-dati-regionali-anno-2024/). I dati di popolazione aiutano a stimare capacità territoriale; WC non sono conteggi ufficiali.

## Come riprendere

1. Attendere richiesta esplicita di applicare il feedback; questo documento non è un via libera.
2. Leggere presente documento e README, ispezionare main e riprodurre v0.2. Definire il bilanciamento della nuova economia e migrazione prima di cambiare il formato.
3. Applicare gradualmente backlog, con verifiche automatizzate e prova reale del gioco, soprattutto inizio, fine città, regioni parallele, ritorno da inattività e finale. Testare salvataggi esistenti, errori e schermi stretti.
4. Pubblicare soltanto la build verificata, conservando URL e progressi; aggiornare la documentazione distinguendo quanto davvero implementato da quanto rimane in backlog.
