const $=id=>document.getElementById(id);
const fmt=new Intl.NumberFormat('it-IT',{maximumFractionDigits:0});
const dec=new Intl.NumberFormat('it-IT',{maximumFractionDigits:2});
const n=x=>fmt.format(Math.floor(x+1e-8));
const d=x=>dec.format(x);
const key='vincere-la-guerra.v1';
const stages=[
{title:'La guerra di quartiere',zones:['Il tuo bagno','Casa della nonna','Il bar sotto casa','L’isolato e dintorni'],codes:['TU','NO','BA','CO'],grid:['TU NO','BA CO'],story:'Tutto comincia da un bagno occupato.',art:String.raw`    _______
   |       |
   |   o   |
   |_______|
      \___)
       | |
       |_|`},
{title:'La guerra in città',zones:['Centro storico','La stazione','L’università','La periferia'],codes:['CE','ST','UN','PE'],grid:['   PE PE PE','PE CE CE ST','PE CE UN ST','   PE PE UN'],story:'Il quartiere è conquistato. La città intera chiama. Rispondi seduto.',art:String.raw`       _           __
  ____| |__      _|  |_
 | []  []  |    | []  |
 | []  []  |____| []  |
 |__[]__[]_|_[]_|__[]_|
  O                  O
 /|\                /|\
 / \                / \ `},
{title:'Il fronte settentrionale',zones:['Valle d’Aosta','Piemonte','Lombardia','Liguria','Veneto','Trentino-Alto Adige','Friuli-Venezia Giulia','Emilia-Romagna'],codes:['VA','PI','LO','LI','VE','TR','FV','ER'],grid:['   VA   LO TR FV','PI PI LO LO VE FV','PI LI LI ER ER VE','   LI      ER'],story:'Il nord Italia si arrende un autogrill alla volta.',art:String.raw`      /\    /\    /\
  /\ /  \__/  \  /  \
 /  V          \/    \
       AUTOGRILL
     +-----------+
     |   WC  ->  |
     +-----------+`},
{title:'La Repubblica del WC',zones:['Toscana','Marche','Lazio','Umbria','Abruzzo','Molise','Campania','Puglia','Basilicata','Calabria','Sicilia','Sardegna'],codes:['TO','MA','LA','UM','AB','MO','CA','PU','BA','CL','SI','SA'],grid:['         TO TO MA','            UM MA','            LA AB','SA SA       LA MO','SA SA          CA PU','               CA BA PU','                  CL BA','               SI CL','            SI SI'],story:'Dalle Alpi a Lampedusa. L’Italia avrà un solo vincitore della guerra.',art:String.raw`       __
  ____/  \_
 /         \
 \____      \
      \      \
       \_     \__
         \__     )
            \___/
      _      _____
    (___)   (_____)`},
{title:'La guerra europea',zones:['Francia','Germania','Spagna','Portogallo','Regno Unito','Irlanda','Paesi Bassi e Belgio','Svizzera e Austria','Polonia','Cechia e Slovacchia','Danimarca','Svezia e Norvegia','Finlandia e Islanda','Ungheria e Balcani','Grecia','Europa orientale'],codes:['FR','DE','ES','PT','UK','IE','BN','AA','PL','CS','DK','SN','FI','HB','GR','EO'],grid:['      FI          SN SN FI','           UK     SN SN FI','      IE   UK   DK DK    EO','           UK BN DE PL EO EO','           FR FR DE CS HB EO','         FR FR AA AA HB HB EO','      PT ES ES       HB GR','      PT ES ES          GR'],story:'Schengen: libera circolazione di persone, merci e necessità fisiologiche.',art:String.raw`       *     *     *
    *               *
   *      [ WC ]     *
    *               *
       *     *     *`},
{title:'La guerra mondiale',zones:['Nord America','Sud America','Asia','Africa','Australia e Oceania','Antartide'],codes:['NA','SA','AS','AF','OC','AN'],grid:['      NA NA NA       AS AS AS AS AS','   NA NA NA NA    AS AS AS AS AS AS','      NA NA        AF AF   AS AS AS','         SA SA   AF AF AF    AS AS','         SA SA      AF AF      OC OC','            SA         AF     OC OC','   AN AN AN AN AN AN AN AN AN AN'],story:'Il pianeta è grande. I bagni sono tanti. Il gruppo WhatsApp ha smesso di mandare vocali.',art:String.raw`         .-""""-.
      .-'   __   '-.
     /  __ /  \_    \
    |  /  \     \   |
    |  \__/_    |   |
     \      \__/   /
      '-._______.-'
          T E R R A`},
{title:'La guerra eterna: Inferno',zones:['Antinferno','Limbo e primi cerchi','Città di Dite','Malebolge','Pozzo dei Giganti','Cocito'],codes:['AN','LI','DI','MA','GI','CO'],grid:['AN AN AN AN AN AN','   LI LI LI LI','      DI DI DI','      MA MA MA','         GI GI','            CO'],story:'Ventotto anni dopo, Giuseppe è morto serenamente. Primo messaggio dall’aldilà: «Ragazzi, qui il bagno c’è.»',art:String.raw`       (  )    (  )
        )(      )(
     \  /\  /\  /  /
      \/  \/  \/  /
       __________
       | DITE   |
       |  WC    |
       |________|`},
{title:'La guerra eterna: Paradiso',zones:['Luna e Mercurio','Venere','Sole','Marte e Giove','Saturno','Empireo'],codes:['LU','VE','SO','MG','SA','EM'],grid:['            EM','         SA SA','      MG MG MG','         SO SO','            VE','         LU LU'],story:'San Pietro controlla il registro delle buone azioni. Poi sospira e indica i servizi.',art:String.raw`      .     *     .
         .-===-.
       .'       '.
      (   o   o   )
       \   ---   /
        '-.___.-'
       /|  WC  |\
      /_|______|_\
     ~ ~ ~ ~ ~ ~ ~`},
{title:'La guerra intergalattica',zones:['Marte','Europa (luna di Giove)','Proxima Centauri b','Tau Ceti','Andromeda','Il bordo dell’universo'],codes:['MA','EU','PC','TC','AD','BU'],grid:['    MA        .      PC','       EU   .    *','  *        TC       .     AD','       .      *','                  BU BU BU'],story:'Abbiamo captato un segnale: «Siete voi quelli del WC?» L’umanità non è sola.',art:String.raw`         /\
        /  \
       | WC |
       |____|
      /|    |\
     /_|____|_\
        /\/\
        \/\/
   *       .       *`}
];
const upgrades=[
 ['Espresso del combattente','biologia','Manuale: +1 WC per spedizione.',false],
 ['Fibre strategiche','biologia','Il 13% delle nuove conquiste può intasarsi; ogni WC intasato produce Gloria finché qualcuno lo libera.',false],
 ['Recluta un amico','esercito','+0,65 WC/s. Lavora anche in tua assenza.',true],
 ['Bicicletta tattica','logistica','Raddoppia le conquiste di ogni spedizione manuale.',false],
 ['Gruppo WhatsApp','esercito','+4,5 WC/s. «Ragazzi, chi occupa il bar?»',true],
 ['Influencer intestinale','esercito','+45 WC/s. La pagina mobilita tutta la città.',true],
 ['Intestino d’acciaio','biologia','Più intasamenti (+12 punti percentuali) e durata media da 65 a 170 secondi.',false],
 ['Franchising Autogrill','esercito','+650 WC/s. Distributori di caffè e bagni ad alta capacità.',true],
 ['Laboratorio del colon','biologia','+35% produzione automatica, +50% manuale e più intasamenti.',false],
 ['Brigata nazionale','esercito','+10.000 WC/s. Non esistono confini per il nostro esercito.',true],
 ['Passaporto idraulico','logistica','+70% produzione automatica. Abolisce i tempi di viaggio.',false],
 ['Compagnia aerea del WC','esercito','+160.000 WC/s. Le turbolenze sono comprese nel prezzo.',true],
 ['Digestione globale','biologia','+30% produzione automatica, +60% manuale, +13 punti percentuali di intasamenti.',false],
 ['Reggimento dei dannati','esercito','+2.500.000 WC/s. Qui non serve più il riposo.',true],
 ['Fondazione del Rotolo','merito','+0,7 Merito/s. Distribuisce carta igienica ai bisognosi.',true],
 ['Coro dei cherubini','esercito','+12.000.000 WC/s. Le voci salgono, il resto scende.',true],
 ['Miracolo intestinale','biologia','+60% produzione automatica, +100% manuale, +13 punti percentuali di intasamenti.',false],
 ['Sonda aliena','esercito','+85.000.000 WC/s. Alla ricerca di vita e servizi igienici.',true],
 ['Civiltà alleata','esercito','+250.000.000 WC/s. Il trattato è stato firmato in bagno.',true]
];
const groups={esercito:'Reclutamento e automazione',biologia:'Ricerca biologica',logistica:'Mobilità e logistica',merito:'Buone azioni'};
let g, log=[], seen={}, tab='upgrades', mapSelected=0, followMap=true,lastStage=-1,lastTime=Date.now(),lastSave=0,lastRendered=0,restoring=false,storageOK=true;
const info=i=>g.g_info(i);
const state=()=>({stage:info(0),target:info(1),total:info(2),gloria:info(3),clogs:info(4),merit:info(5),manual:info(6),seconds:info(7),ended:!!info(9),rate:info(10),power:info(11),complete:!!info(12),progress:info(13),cap:info(14),clogChance:info(15),meritRate:info(17)});
function addLog(text){
 log.unshift({text,at:Math.floor(info(2))});log=log.slice(0,40);
 renderLog();
}
function renderLog(){
 $('logs').replaceChildren(...log.map(entry=>{const li=document.createElement('li');li.textContent=entry.text;const small=document.createElement('span');small.className='log-count';small.textContent=n(entry.at)+' WC';li.append(small);return li;}));
}
function event(id,text){if(!seen[id]){seen[id]=true;addLog(text);}}
function events(s){
 if(s.total>=1)event('first','Il primo WC è tuo. Una vittoria piccola, ma solida.');
 if(s.total>=5)event('gloria','La notizia circola. Hai ottenuto la tua prima Gloria.');
 if(s.total>=12)event('friend','Un amico ti scrive: «Bro, posso partecipare anch’io?»');
 if(g.g_unlocked(0))event('research','Dopo tante battaglie, il barista propone un esperimento. Nasce la ricerca biologica.');
 if(g.g_unlocked(1))event('fibre','Il barista ha un segreto: non è solo questione di fortuna, ma anche di fibre.');
 if(g.g_unlocked(4))event('whatsapp','Il gruppo WhatsApp è nato. La guerra si organizza.');
 if(g.g_unlocked(3))event('mobility','Il quartiere è grande. È ora di procurarsi un mezzo di trasporto.');
 for(let i=0;i<=s.stage;i++){
   for(let j=0;j<stages[i].zones.length;j++){
    if(i===0&&j===0)continue;
    if(g.g_zone(i,j)>=g.g_zone_cap(i,j))event('zone'+i+':'+j,stages[i].zones[j]+': tutti i WC conquistati.');
   }
   if(i>0)event('stage'+i,stages[i].story);
 }
 if(s.clogs>=1&&g.g_count(1)>0)event('clog','Un WC si è intasato. I testimoni parlano di una vittoria storica.');
 if(s.stage===6&&s.complete)event('purg','L’Inferno è conquistato. Le anime rimaste si chiedono se ci sia un altro posto dove andare.');
 if(s.stage===7&&s.complete)event('signal','Il Paradiso è tuo. Da qualche parte, oltre le stelle, un gabinetto risponde al nostro segnale.');
 if(s.stage===8&&s.complete)event('endDoor','Hai conquistato ogni bagno conosciuto. Resta una sola porta, senza insegna.');
 if(s.ended)event('ending','L’ultimo sciacquone risuona nell’eternità. Hai vinto la guerra.');
}
function snapshot(){
 return {v:2,t:Date.now(),state:Array.from({length:g.g_save_len()},(_,i)=>g.g_save(i)),log,seen,tab,mapSelected,followMap};
}
function valid(saved){return (saved?.v===1||saved?.v===2)&&Array.isArray(saved.state)&&saved.state.length===g.g_save_len()&&saved.state.every(x=>Number.isFinite(x)&&x>=0)&&Number.isFinite(saved.t)&&saved.state[0]<=8;}
function applySave(saved,offline){
 if(!valid(saved))throw new Error('Salvataggio non valido.');
 g.g_reset();
 saved.state.forEach((v,i)=>g.g_load(i,v));
 log=Array.isArray(saved.log)?saved.log.filter(x=>typeof x?.text==='string'&&Number.isFinite(x.at)).slice(0,40):[];
 seen=saved.seen&&typeof saved.seen==='object'?saved.seen:{};
 tab=['upgrades','map'].includes(saved.tab)?saved.tab:'upgrades';
 mapSelected=Math.min(info(0),Math.max(0,Number(saved.mapSelected)||0));
 followMap=saved.followMap!==false;
 if(saved.v===1){
  g.g_migrate();
  for(let i=0;i<info(0);i++)for(let j=0;j<stages[i].zones.length;j++)seen['zone'+i+':'+j]=true;
  addLog('L’atlante è stato aggiornato (v0.2). I WC già conquistati restano tuoi; i fronti aperti sono ora molto più grandi.');
 }
 if(offline){let elapsed=Math.max(0,Math.min(86400,(Date.now()-saved.t)/1000));let before=info(2),beforeGloria=info(3);if(elapsed>0)g.g_tick(elapsed);if(elapsed>=15&&info(2)>before){$('offline').textContent='Mentre eri via: +'+n(info(2)-before)+' WC conquistati e '+n(Math.max(0,info(3)-beforeGloria))+' Gloria.';$('offline').hidden=false;}}

 renderLog();lastTime=Date.now();lastStage=-1;builtMap=-1;builtOptions=-1;
}
function save(){try{localStorage.setItem(key,JSON.stringify(snapshot()));storageOK=true;$('saveStatus').textContent='Salvataggio automatico';}catch{storageOK=false;$('saveStatus').textContent='Salvataggio locale non disponibile: usa Esporta.';}lastSave=Date.now();}
function tick(){if(!g)return;const now=Date.now();const dt=Math.max(0,(now-lastTime)/1000);lastTime=now;if(dt>0)g.g_tick(dt);render();if(now-lastSave>=2500)save();}
function action(id){tick();if(!g.g_act(id))return;const s=state();if(id===1)addLog('Hai regalato un rotolo al prossimo. +12 Merito.');if(id===2)addLog('Le porte si aprono. Il custode ti consegna le chiavi del primo WC celeste.');if(id===3)addLog('La prima astronave con doppio bagno è decollata.');events(s);render();save();}
function mapUnlocked(s){return s.stage>=1||s.total>=350;}
function workspaceUnlocked(s){return s.stage>=1||upgrades.some((_,i)=>g.g_unlocked(i));}
function selectTab(name){
 const s=state();tab=name==='map'&&mapUnlocked(s)?'map':'upgrades';
 const showWorkspace=workspaceUnlocked(s);
 $('workspace').hidden=!showWorkspace;
 $('nav').hidden=!mapUnlocked(s);
 for(const b of document.querySelectorAll('#nav button')){const active=b.dataset.tab===tab;b.classList.toggle('active',active);if(active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');}
 $('upgrades').hidden=!showWorkspace||tab!=='upgrades';$('map').hidden=!showWorkspace||tab!=='map';
 if(tab==='map')renderMap(s,true);
}
function makeUpgrades(){
 for(const [id,title] of Object.entries(groups)){
   const sec=document.createElement('section');sec.id='group-'+id;sec.className='upgrade-group';sec.hidden=true;
   const h=document.createElement('h3');h.textContent=title;sec.append(h);$('upgradeGroups').append(sec);
 }
 upgrades.forEach(([name,group,desc,repeat],i)=>{
  const row=document.createElement('div');row.id='u-row-'+i;row.className='upgrade-row';row.hidden=true;
  const b=document.createElement('button');b.id='u-buy-'+i;b.className='upgrade-buy';b.type='button';
  const label=document.createElement('b');label.textContent=name;const owned=document.createElement('span');owned.className='upgrade-owned';owned.id='u-owned-'+i;label.append(owned);
  const price=document.createElement('span');price.className='price';price.id='u-price-'+i;b.append(label,price);
  b.addEventListener('click',()=>{tick();let quantity=1;const got=g.g_buy(i,quantity);if(got>0){addLog('Potenziamento ottenuto: '+name+'.');events(state());render();save();}});
  const explanation=document.createElement('span');explanation.className='upgrade-desc';explanation.textContent=desc;row.append(b,explanation);
  if(repeat){const max=document.createElement('button');max.id='u-max-'+i;max.type='button';max.textContent='xMax';max.title='Compra il massimo possibile';max.style.marginLeft='auto';max.style.fontSize='12px';max.style.padding='3px';max.hidden=true;max.addEventListener('click',()=>{tick();const got=g.g_buy(i,100);if(got>0){addLog(name+' ×'+got+'; operazione completata.');render();save();}});row.append(max);}
  $('group-'+group).append(row);
 });
}
function renderUpgrades(s){
 let groupVisible={};upgrades.forEach(([name,group,desc,repeat],i)=>{
 const enabled=!!g.g_unlocked(i);const count=g.g_count(i),max=g.g_max(i),cost=g.g_cost(i);
 $('u-row-'+i).hidden=!enabled||(!repeat&&count>0);if(!enabled||(!repeat&&count>0))return;groupVisible[group]=true;
 $('u-owned-'+i).textContent=repeat&&count>0?' ×'+count:'';
 $('u-price-'+i).textContent=count>=max?'Limite raggiunto':n(cost)+' Gloria';
 $('u-buy-'+i).disabled=s.ended||count>=max||s.gloria+1e-8<cost;
 if(repeat){const b=$('u-max-'+i);b.hidden=s.stage<2||count>=max;b.disabled=$('u-buy-'+i).disabled;}
 });
 for(const key of Object.keys(groups))$('group-'+key).hidden=!groupVisible[key];
 $('upgradeHeading').hidden=mapUnlocked(s);
}
function bar(p,len=15){let filled=Math.max(0,Math.min(len,Math.floor(p*len+1e-9)));return '['+'#'.repeat(filled)+'.'.repeat(len-filled)+']';}
function zoneStatus(stage,i){const cur=g.g_zone(stage,i),cap=g.g_zone_cap(stage,i);return stage<info(0)||cur>=cap?'won':cur>0?'activeZone':'unstarted';}
let builtMap=-1,builtOptions=-1;
function renderMap(s,force=false){
 if($('map').hidden&&!force)return;
 if(followMap&&mapSelected!==s.stage)mapSelected=s.stage;
 if(builtOptions!==s.stage){$('mapStage').replaceChildren(...stages.slice(0,s.stage+1).map((st,i)=>{const o=document.createElement('option');o.value=i;o.textContent=st.title;return o;}));builtOptions=s.stage;}
 $('mapStage').value=String(mapSelected);
 const st=stages[mapSelected];
 if(builtMap!==mapSelected||force){
  builtMap=mapSelected;
  $('asciiMap').replaceChildren();
  st.grid.forEach((line,j)=>{if(j)$('asciiMap').append(document.createTextNode('\n'));const pieces=line.match(/([A-Z]{2}|[^A-Z]+)/g)||[];pieces.forEach(tok=>{const i=st.codes.indexOf(tok);if(i<0){$('asciiMap').append(document.createTextNode(tok));return;}const span=document.createElement('span');span.className='token';span.dataset.zone=i;span.title=st.zones[i];span.textContent=tok;$('asciiMap').append(span);});});
  $('zoneList').replaceChildren(...st.zones.map((name,i)=>{const b=document.createElement('button');b.type='button';b.className='zone';b.dataset.zone=i;const label=document.createElement('strong');label.textContent=st.codes[i]+' · '+name;const detail=document.createElement('span');detail.className='zoneBar';const speed=document.createElement('span');speed.className='zoneRate quiet';speed.hidden=true;b.append(label,detail,speed);b.addEventListener('click',()=>{if(g.g_select(i)){addLog('Nuova destinazione: '+st.zones[i]+'.');render();save();}});return b;}));
 }
 for(const span of $('asciiMap').querySelectorAll('[data-zone]'))span.className='token '+zoneStatus(mapSelected,Number(span.dataset.zone));
 for(const b of $('zoneList').querySelectorAll('.zone')){const i=Number(b.dataset.zone),cur=g.g_zone(mapSelected,i),cap=g.g_zone_cap(mapSelected,i),historic=mapSelected<s.stage&&cur<cap,complete=historic||cur>=cap;
  b.classList.toggle('complete',complete);b.classList.toggle('selected',mapSelected===s.stage&&s.target===i&&!complete);b.disabled=s.ended||complete||mapSelected!==s.stage;
  b.querySelector('.zoneBar').textContent=historic?'Conquistato nella v0.1 · '+n(cur)+' WC':bar(cur/cap,10)+' '+n(Math.min(cur,cap))+' / '+n(cap);const assigned=g.g_zone_rate(mapSelected,i);const speed=b.querySelector('.zoneRate');speed.hidden=assigned<=0;speed.textContent=assigned>0?'+'+d(assigned)+' WC/s automatici':'';
 }
 $('mapHint').hidden=mapSelected!==s.stage||s.complete;$('mapHint').textContent=s.stage>=2?'Scegli una destinazione per le spedizioni manuali. Gli alleati lavorano su tutti i territori aperti.':'Seleziona un territorio libero per cambiare destinazione.';
}
function render(){
 if(!g)return;const s=state();events(s);
 $('total').textContent=n(s.total);
 $('stats').hidden=s.total<5;
 $('gloriaRow').hidden=s.total<5;$('gloria').textContent=n(s.gloria);
 const income=(s.complete||s.ended?0:s.rate)+s.clogs*0.022;
 $('income').textContent=income>0?'  (+'+d(income)+'/s)':'';
 $('clogRow').hidden=g.g_count(1)===0;$('clogs').textContent=n(s.clogs);$('clogDetails').textContent=s.clogs>0?'(+'+d(s.clogs*0.022)+' Gloria/s; alcuni si stappano)':'';
 $('meritRow').hidden=s.stage<6;$('merit').textContent=n(s.merit);$('meritRate').textContent=s.meritRate>0?' (+'+d(s.meritRate)+'/s)':'';
 if(lastStage!==s.stage){lastStage=s.stage;$('art').textContent=stages[s.stage].art;$('stageTitle').textContent=stages[s.stage].title;selectTab(tab);builtMap=-1;}
 $('art').hidden=s.total<1;
 $('stageTitle').hidden=s.total<12;
 $('target').hidden=s.total<12||s.ended;$('target').textContent=s.complete?'Fronte completamente conquistato!':(s.stage>=2?'Destinazione manuale: ':'Destinazione: ')+stages[s.stage].zones[s.target];
 $('campaign').hidden=s.total<25||s.ended;const percent=100*s.progress/s.cap;$('bar').textContent=bar(percent/100);$('bar').setAttribute('aria-valuenow',percent.toFixed(1));$('stageProgress').textContent=n(s.progress)+' / '+n(s.cap)+' WC ('+d(percent)+'%)';
 $('mainAction').hidden=s.ended;$('poop').disabled=s.complete;
 $('manualPower').textContent=s.total>=12?'+'+n(s.power)+' WC':'';
 $('auto').hidden=s.rate===0||s.ended;const activeRegions=stages[s.stage].zones.filter((_,i)=>g.g_zone_rate(s.stage,i)>0).length;$('auto').textContent='L’esercito conquista '+d(s.rate)+' WC al secondo'+(s.complete?' (in attesa di un nuovo fronte).':activeRegions>1?' in '+activeRegions+' territori contemporaneamente.':'.');
 const special=s.stage===6||s.stage===7&&s.complete||s.stage===8&&s.complete;
 $('special').hidden=!special||s.ended;
 $('deed').hidden=s.stage!==6;$('deed').disabled=s.gloria<2000000;$('deed').textContent='Regala un rotolo al prossimo (+12 Merito · 2.000.000 Gloria)';
 $('heaven').hidden=s.stage!==6||!s.complete;$('heaven').disabled=s.merit<100;$('heaven').textContent='Apri la Porta del Paradiso ('+n(Math.min(100,s.merit))+'/100 Merito)';
 $('launch').hidden=s.stage!==7||!s.complete;$('launch').disabled=s.gloria<1000000000;$('launch').textContent='Costruisci la nave interstellare (1.000.000.000 Gloria)';
 $('final').hidden=s.stage!==8||!s.complete;
 if(s.stage===6)$('specialText').textContent=s.complete?'Per andare oltre, servono 100 punti di Merito. Le buone azioni vengono ricompensate.':'Notizia dall’Inferno: chi si comporta bene ottiene Merito. Forse esiste un altro fronte...';
 else if(s.stage===7)$('specialText').textContent='Un segnale da oltre le stelle. Possiamo seguirlo costruendo una nave.';
 else if(s.stage===8)$('specialText').textContent='La porta senza insegna è socchiusa. Da oltre viene il rumore di un ultimo sciacquone.';
 $('ending').hidden=!s.ended;$('endingStats').textContent='WC conquistati: '+n(s.total)+' · Durata: '+Math.floor(s.seconds/3600)+'h '+Math.floor(s.seconds/60%60)+'m · Manuali: '+n(s.manual);
 $('footer').hidden=s.total<20;
 const showWorkspace=workspaceUnlocked(s), showJournal=log.length>0;
 $('game').classList.toggle('has-workspace',showWorkspace);
 $('game').classList.toggle('has-chronicle',showJournal);
 $('workspace').hidden=!showWorkspace;
 $('journal').hidden=!showJournal;
 $('nav').hidden=!mapUnlocked(s);
 if(!mapUnlocked(s)&&tab==='map')selectTab('upgrades');
 $('upgrades').hidden=!showWorkspace||tab!=='upgrades';
 $('map').hidden=!showWorkspace||tab!=='map';
 if(showWorkspace)renderUpgrades(s);
 if(tab==='map')renderMap(s);
}
async function initialize(){
 try{
  const res=await fetch('game.wasm?v=2.1');if(!res.ok)throw new Error('Il motore non risponde.');
  const result=await WebAssembly.instantiate(await res.arrayBuffer(),{});g=result.instance.exports;
  makeUpgrades();
  try{const saved=JSON.parse(localStorage.getItem(key));if(saved)applySave(saved,true);}catch{storageOK=false;}
  $('loading').hidden=true;$('game').hidden=false;
  $('trophy').textContent=String.raw`    .---------.
    |  *  *   |
    |   WC    |
    '----+----'
         |
        _|_
       |___|`;
  $('poop').addEventListener('click',()=>action(0));$('deed').addEventListener('click',()=>action(1));$('heaven').addEventListener('click',()=>action(2));$('launch').addEventListener('click',()=>action(3));$('final').addEventListener('click',()=>action(4));
  document.querySelectorAll('#nav button').forEach(b=>b.addEventListener('click',()=>{selectTab(b.dataset.tab);save();}));
  $('mapStage').addEventListener('change',()=>{mapSelected=Number($('mapStage').value);followMap=mapSelected===info(0);renderMap(state(),true);save();});
  $('settingsToggle').addEventListener('click',()=>$('settings').hidden=!$('settings').hidden);
  $('export').addEventListener('click',()=>{tick();let blob=new Blob([JSON.stringify(snapshot())],{type:'application/json'});let url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download='vincere-la-guerra-salvataggio.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);});
  $('import').addEventListener('click',()=>$('inputSave').click());$('inputSave').addEventListener('change',async()=>{const file=$('inputSave').files[0];if(!file)return;try{const data=JSON.parse(await file.text());if(!valid(data))throw new Error();if(confirm('Sostituire la partita corrente con questo salvataggio?')){applySave(data,true);events(state());render();save();}}catch{alert('Il salvataggio non è valido.');}$('inputSave').value='';});
  $('restart').addEventListener('click',()=>{if(!confirm('Sei sicuro? Tutte le conquiste verranno cancellate.'))return;g.g_reset();log=[];seen={};tab='upgrades';mapSelected=0;followMap=true;lastStage=-1;builtMap=-1;builtOptions=-1;$('offline').hidden=true;$('settings').hidden=true;renderLog();lastTime=Date.now();render();save();});
  document.addEventListener('visibilitychange',()=>{tick();save()});window.addEventListener('pagehide',()=>{tick();save()});
  selectTab(tab);render();lastTime=Date.now();save();setInterval(tick,500);
 }catch(e){$('loading').textContent='Impossibile avviare il gioco. Ricarica la pagina da un server web. '+e.message;console.error(e);}
}
initialize();
