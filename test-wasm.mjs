import fs from 'node:fs/promises';import vm from 'node:vm';import assert from 'node:assert/strict';
const w=(await WebAssembly.instantiate(await fs.readFile(new URL('./docs/game.wasm',import.meta.url)),{})).instance.exports;
const js=await fs.readFile(new URL('./docs/game.js',import.meta.url),'utf8');
const sandbox={document:{getElementById(){}},Intl};vm.createContext(sandbox);vm.runInContext(js.slice(0,js.indexOf('const upgrades='))+'\nthis.stages=stages;',sandbox);const stages=sandbox.stages;
for(let i=0;i<stages.length;i++){assert(stages[i].zones.every((_,j)=>w.g_zone_cap(i,j)>0));assert.equal(w.g_zone_cap(i,stages[i].zones.length),0);}
const info=w.g_info;
assert.equal(info(2),0);assert(w.g_act(0));assert.equal(info(2),1);
for(let i=0;i<19;i++){w.g_act(0);if(w.g_unlocked(0))w.g_buy(0,1);if(w.g_unlocked(1))w.g_buy(1,1);if(w.g_unlocked(2))w.g_buy(2,1);}
assert(info(0)>=1);assert(w.g_count(2)>0);assert(info(10)>0);assert(info(4)>0);
let last=info(2);w.g_tick(60);assert(info(2)>last);
let found=new Set;let turns=0;
while(!info(9)&&turns++<10000){
 let stage=info(0);found.add(stage);
 // Choose sensible upgrades from available resources, not debug currency.
 for(let i=18;i>=0;i--)if(w.g_unlocked(i))w.g_buy(i,1);
 if(info(12)){
 if(stage===6){if(info(5)<100){if(!w.g_act(1))w.g_tick(30);}else assert(w.g_act(2));}
 if(stage===7){if(info(3)<1000000)w.g_tick(30);else assert(w.g_act(3));}
 if(stage===8)assert(w.g_act(4));
 }else{w.g_act(0);w.g_tick(6);}
}
assert(info(9));assert(found.size>=7);assert(info(2)>250e6);console.log('Complete campaign passed: '+Math.round(info(7)/60)+' simulated min, '+info(2)+' visits, '+turns+' actions.');
let saved=Array.from({length:w.g_save_len()},(_,i)=>w.g_save(i));w.g_reset();saved.forEach((v,i)=>w.g_load(i,v));assert(info(9));assert.equal(info(2),saved[2]);console.log('Save roundtrip passed.');
w.g_reset();for(let i=0;i<15;i++)w.g_act(0);w.g_buy(2,1);last=info(2);w.g_tick(3600);assert(info(2)>last);console.log('Offline progression passed.');
