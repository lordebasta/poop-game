import fs from 'node:fs/promises';import vm from 'node:vm';import assert from 'node:assert/strict';
const w=(await WebAssembly.instantiate(await fs.readFile(new URL('./docs/game.wasm',import.meta.url)),{})).instance.exports;
const js=await fs.readFile(new URL('./docs/game.js',import.meta.url),'utf8');
const sandbox={document:{getElementById(){}},Intl};vm.createContext(sandbox);vm.runInContext(js.slice(0,js.indexOf('const upgrades='))+'\nthis.stages=stages;',sandbox);const stages=sandbox.stages;
for(let i=0;i<stages.length;i++){assert(stages[i].zones.every((_,j)=>w.g_zone_cap(i,j)>0));assert.equal(w.g_zone_cap(i,stages[i].zones.length),0);}
const info=w.g_info;
assert.equal(w.g_zone_cap(2,0),100000);
assert.equal(info(2),0);
for(let i=0;i<10;i++)assert(w.g_act(0));
assert.equal(info(2),10);assert.equal(Array.from({length:19},(_,i)=>w.g_unlocked(i)).filter(Boolean).length,0);
w.g_act(0);w.g_act(0);
assert.deepEqual(Array.from({length:19},(_,i)=>i).filter(i=>w.g_unlocked(i)),[2]);
assert(w.g_buy(2,1));assert(info(10)>0);
let t0=info(2);w.g_tick(60);assert(info(2)>t0);assert(info(0)===0);
const reached=new Set;let turns=0;
while(!info(9)&&turns++<20000){
 let stage=info(0);if(!reached.has(stage)){reached.add(stage);console.log('Stage '+stage+' at '+(info(7)/60).toFixed(1)+' min');}
 for(let i=18;i>=0;i--)if(w.g_unlocked(i))w.g_buy(i,1);
 if(info(12)){
 if(stage===6){if(info(5)<100){if(!w.g_act(1))w.g_tick(30);}else assert(w.g_act(2));}
 if(stage===7){if(info(3)<1000000000)w.g_tick(30);else assert(w.g_act(3));}
 if(stage===8)assert(w.g_act(4));
 }else{w.g_act(0);w.g_tick(stage===0?5:30);}
}
assert(info(9));assert(reached.size>=9);assert(info(2)>200e9);
console.log('Complete campaign passed: '+Math.round(info(7)/60)+' simulated min, '+info(2)+' visits, '+turns+' actions.');
let saved=Array.from({length:w.g_save_len()},(_,i)=>w.g_save(i));w.g_reset();saved.forEach((v,i)=>w.g_load(i,v));assert(info(9));assert.equal(info(2),saved[2]);console.log('Save roundtrip passed.');
w.g_reset();for(let i=0;i<15;i++)w.g_act(0);w.g_buy(2,1);t0=info(2);w.g_tick(3600);assert(info(2)>t0);console.log('Offline progression passed.');
// An existing v0.1 save retains its exact counters and units. The first
// newly enlarged zone in the current front becomes available again.
w.g_reset();w.g_load(0,2);w.g_load(1,2);w.g_load(2,2000);w.g_load(3,1800);w.g_load(12,5);w.g_load(29+8,240);w.g_load(29+9,900);w.g_migrate();
assert.equal(info(0),2);assert.equal(info(1),0);assert.equal(info(2),2000);assert.equal(info(3),1800);assert.equal(w.g_count(2),5);assert(w.g_zone(2,0)<w.g_zone_cap(2,0));console.log('Existing-save migration passed.');
w.g_reset();w.g_load(0,2);w.g_load(12,16);w.g_tick(10);
let progress=Array.from({length:8},(_,i)=>w.g_zone(2,i));
assert(progress.every(x=>x>0));assert(progress.every(x=>Math.abs(x-progress[0])<=1));assert(Math.abs(Array.from({length:8},(_,i)=>w.g_zone_rate(2,i)).reduce((a,b)=>a+b,0)-info(10))<1e-8);
let before=w.g_zone(2,3);w.g_select(3);w.g_act(0);assert(w.g_zone(2,3)>before);assert.equal(w.g_zone(2,0),progress[0]);console.log('Parallel region rates and independent manual target passed.');
