use std::cell::RefCell;

// Plausible game estimates: Italian regional populations scaled to roughly
// 0.65–0.8 WCs per resident, allowing for homes, businesses and tourism.
// These are deliberately approximate, not official toilet censuses.
const CAPS: &[&[f64]] = &[
    &[1.,3.,12.,484.],
    &[9000.,6000.,10000.,35000.],
    &[100000.,2800000.,6700000.,1150000.,3300000.,750000.,800000.,3100000.],
    &[2550000.,1000000.,3900000.,600000.,900000.,200000.,3400000.,2450000.,340000.,1200000.,3200000.,1200000.],
    &[37000000.,50000000.,30000000.,6000000.,40000000.,3000000.,19000000.,13000000.,24000000.,11000000.,4000000.,10000000.,4000000.,35000000.,7000000.,100000000.],
    &[200000000.,160000000.,1400000000.,300000000.,25000000.,2000.],
    &[100000000.,400000000.,650000000.,850000000.,1400000000.,1600000000.],
    &[1200000000.,2200000000.,3000000000.,3600000000.,4500000000.,5500000000.],
    &[8000000000.,14000000000.,24000000000.,38000000000.,50000000000.,66000000000.],
];
const N:usize=80; const U:usize=19;
#[derive(Clone, Debug)]
struct State { stage:usize, target:usize, total:f64, gloria:f64, clogs:f64, merit:f64, manual:f64, seconds:f64, carry:f64, ended:bool, units:[u32;U], zones:[f64;N] }
impl Default for State {fn default()->Self {Self {stage:0,target:0,total:0.,gloria:0.,clogs:0.,merit:0.,manual:0.,seconds:0.,carry:0.,ended:false,units:[0;U],zones:[0.;N]}}}
fn offset(stage:usize)->usize { CAPS[..stage].iter().map(|z|z.len()).sum() }
fn cap(stage:usize,zone:usize)->f64 { CAPS.get(stage).and_then(|x|x.get(zone)).copied().unwrap_or(0.) }
fn stage_progress(s:&State,stage:usize)->f64 { let n=offset(stage);s.zones[n..n+CAPS[stage].len()].iter().zip(CAPS[stage]).map(|(visited,limit)|visited.min(*limit)).sum() }
fn stage_cap(stage:usize)->f64 {CAPS[stage].iter().sum()}
fn complete(s:&State)->bool {stage_progress(s,s.stage)>=stage_cap(s.stage)}
#[derive(Clone,Copy)] struct Upgrade {stage:usize,threshold:f64,base:f64,growth:f64,max:u32}
const UP:[Upgrade;U]=[
 Upgrade{stage:0,threshold:60.,base:30.,growth:1.,max:1}, // espresso: first research
 Upgrade{stage:0,threshold:120.,base:70.,growth:1.,max:1}, // fibre
 Upgrade{stage:0,threshold:12.,base:12.,growth:1.55,max:30}, // friends: first unlock
 Upgrade{stage:0,threshold:350.,base:180.,growth:1.,max:1}, // bike, after social
 Upgrade{stage:0,threshold:220.,base:130.,growth:1.9,max:40}, // WhatsApp
 Upgrade{stage:1,threshold:4000.,base:2200.,growth:1.92,max:40}, // influencer
 Upgrade{stage:1,threshold:16000.,base:9000.,growth:1.,max:1}, // iron guts
 Upgrade{stage:2,threshold:75000.,base:30000.,growth:2.,max:40}, // autogrill
 Upgrade{stage:2,threshold:350000.,base:180000.,growth:1.,max:1}, // field lab
 Upgrade{stage:2,threshold:1500000.,base:800000.,growth:2.1,max:40}, // divisione
 Upgrade{stage:3,threshold:0.,base:2500000.,growth:1.,max:1}, // logistics
 Upgrade{stage:4,threshold:0.,base:18000000.,growth:2.1,max:40}, // flights
 Upgrade{stage:4,threshold:65000000.,base:30000000.,growth:1.,max:1}, // biotech
 Upgrade{stage:6,threshold:0.,base:300000000.,growth:2.15,max:40}, // damned
 Upgrade{stage:6,threshold:0.,base:150000000.,growth:1.8,max:10}, // merit
 Upgrade{stage:7,threshold:0.,base:1500000000.,growth:2.2,max:40}, // choir
 Upgrade{stage:7,threshold:0.,base:2200000000.,growth:1.,max:1}, // miracle
 Upgrade{stage:8,threshold:0.,base:9000000000.,growth:2.2,max:40}, // aliens
 Upgrade{stage:8,threshold:0.,base:16000000000.,growth:2.25,max:30}, // relay
];
fn unlocked(s:&State,i:usize)->bool {
 if i>=U{return false;}
 if s.units[i]>0{return true;} // respect existing saves
 if i==0||i==1||i==3||i==4 {if s.units[2]==0{return false;}}
 s.stage>=UP[i].stage && s.total>=UP[i].threshold
}
fn cost(s:&State,i:usize)->f64 {if i>=U {return f64::INFINITY;} let u=UP[i];(u.base*u.growth.powi(s.units[i] as i32)).ceil()}
fn manual_power(s:&State)->f64 { const BASE:[f64;9]=[1.,2.,6.,20.,70.,200.,600.,1500.,5000.]; let mut x=BASE[s.stage]; if s.units[0]>0{x+=1.;}if s.units[3]>0{x*=2.;}if s.units[8]>0{x*=1.5;}if s.units[12]>0{x*=1.6;}if s.units[16]>0{x*=2.;}x.floor()}
fn rate(s:&State)->f64 {let u=&s.units; let mut x=u[2] as f64*0.65+u[4] as f64*4.5+u[5] as f64*45.+u[7] as f64*650.+u[9] as f64*10000.+u[11] as f64*160000.+u[13] as f64*2500000.+u[15] as f64*12000000.+u[17] as f64*85000000.+u[18] as f64*250000000.;if u[8]>0{x*=1.35;}if u[10]>0{x*=1.7;}if u[12]>0{x*=1.3;}if u[16]>0{x*=1.6;}x}
fn clog_chance(s:&State)->f64 {let u=&s.units;if u[1]==0{return 0.} let mut x=0.13;if u[6]>0{x+=0.12;}if u[8]>0{x+=0.04;}if u[12]>0{x+=0.13;}if u[16]>0{x+=0.13;}x}
fn clog_life(s:&State)->f64 {if s.units[6]>0 {170.}else{65.}}
fn merit_rate(s:&State)->f64 {s.units[14] as f64*0.7}
fn next_target(s:&mut State) {let o=offset(s.stage);if let Some(i)=CAPS[s.stage].iter().enumerate().find_map(|(i,c)|if s.zones[o+i]<*c {Some(i)}else{None}){s.target=i;}}
fn enter(s:&mut State,stage:usize){s.stage=stage;s.target=0;}
fn advance(s:&mut State){if complete(s) && s.stage<=5{enter(s,s.stage+1);}}
fn conquer(s:&mut State,mut amount:f64)->f64 {
 if s.ended||!amount.is_finite()||amount<=0.{return 0.;}
 amount=amount.floor();
 let mut got=0.;
 while amount>0. {
  if complete(s){advance(s);if complete(s){break;}}
  let o=offset(s.stage);let i=s.target;
  let remain=CAPS[s.stage][i]-s.zones[o+i];
  if remain<=0.{next_target(s);continue;}
  let gain=remain.min(amount);
  s.zones[o+i]+=gain;amount-=gain;got+=gain;
  s.total+=gain;s.gloria+=gain;s.clogs+=gain*clog_chance(s);
  if s.zones[o+i]>=CAPS[s.stage][i]{next_target(s);}
  advance(s);
 }
 got
}
// Automated recruits work across all open regions concurrently. Manual expeditions
// retain their explicitly selected destination. Resources are redistributed when
// a region is finished, with integer remainders rotated using the conquest count.
fn auto_conquer(s:&mut State,mut amount:f64)->f64{
 if s.ended||!amount.is_finite()||amount<=0.{return 0.;}
 amount=amount.floor();
 let mut got=0.;
 while amount>0. {
  if complete(s){advance(s);if complete(s){break;}}
  if s.stage<2{
   let want=amount.min(stage_cap(s.stage)-stage_progress(s,s.stage));
   let gain=conquer(s,want);
   if gain<=0.{break;}
   got+=gain;amount-=gain;continue;
  }
  let stage=s.stage;let o=offset(stage);
  let mut active=[0usize;20];let mut k=0;
  for (i,c) in CAPS[stage].iter().enumerate(){if s.zones[o+i]<*c{active[k]=i;k+=1;}}
  if k==0{break;}
  let share=(amount/k as f64).floor();
  let remainder=(amount-share*k as f64) as usize;
  let start=(s.total as u64 % k as u64) as usize;
  let chance=clog_chance(s);let mut gained=0.;
  for j in 0..k{
   let i=active[(start+j)%k];
   let want=share+if j<remainder{1.}else{0.};
   let gain=want.min(CAPS[stage][i]-s.zones[o+i]);
   s.zones[o+i]+=gain;gained+=gain;
  }
  if gained<=0.{break;}
  got+=gained;amount-=gained;
  s.total+=gained;s.gloria+=gained;s.clogs+=gained*chance;
  if s.zones[o+s.target]>=CAPS[stage][s.target]{next_target(s);}
  advance(s);
 }
 got
}
fn zone_rate(s:&State,stage:usize,i:usize)->f64 {
 if s.ended||stage!=s.stage||i>=CAPS[stage].len()||s.zones[offset(stage)+i]>=CAPS[stage][i]{return 0.;}
 if stage<2{return if i==s.target{rate(s)}else{0.};}
 let active=CAPS[stage].iter().enumerate().filter(|(j,c)|s.zones[offset(stage)+*j]<**c).count();
 if active==0{0.}else{rate(s)/active as f64}
}
fn tick(s:&mut State,secs:f64){
 if s.ended||!secs.is_finite()||secs<=0.{return;}
 let mut t=secs.min(86400.);
 while t>0. {
  let dt=t.min(15.);
  let r=rate(s);
  let before=s.clogs;
  let decay=(-dt/clog_life(s)).exp();
  s.clogs*=decay;
  s.gloria+=before*(1.-decay)*clog_life(s)*0.022;
  if s.stage>=6{s.merit+=merit_rate(s)*dt;}
  let qty=s.carry+r*dt;
  let whole=qty.floor();
  s.carry=qty-whole;
  auto_conquer(s,whole);
  s.seconds+=dt;
  t-=dt;
 }
}
thread_local!{static GAME:RefCell<State>=RefCell::new(State::default());}
#[no_mangle] pub extern "C" fn g_reset(){GAME.with(|x|*x.borrow_mut()=State::default());}
#[no_mangle] pub extern "C" fn g_migrate(){GAME.with(|x|{let mut s=x.borrow_mut();next_target(&mut s);});}
#[no_mangle] pub extern "C" fn g_tick(secs:f64){GAME.with(|x|tick(&mut x.borrow_mut(),secs));}
#[no_mangle] pub extern "C" fn g_act(id:u32)->i32 {GAME.with(|x|{
 let mut s=x.borrow_mut();if s.ended{return 0;}
 match id {
  0=>{if complete(&s){return 0;}let p=manual_power(&s);let got=conquer(&mut s,p);s.manual+=got;if got>0.{1}else{0}},
  1=>{if s.stage<6||s.gloria<2000000.{0}else{s.gloria-=2000000.;s.merit+=12.;1}},
  2=>{if s.stage==6&&complete(&s)&&s.merit>=100.{enter(&mut s,7);1}else{0}},
  3=>{if s.stage==7&&complete(&s)&&s.gloria>=1000000000.{s.gloria-=1000000000.;enter(&mut s,8);1}else{0}},
  4=>{if s.stage==8&&complete(&s){s.ended=true;s.total+=1.;1}else{0}},
  _=>0
 }
})}
#[no_mangle] pub extern "C" fn g_buy(i:u32,quantity:u32)->i32 {GAME.with(|x|{let mut s=x.borrow_mut();let i=i as usize;if !unlocked(&s,i)||s.ended{return 0;}let mut acquired=0;for _ in 0..quantity.min(100){let c=cost(&s,i);if s.units[i]>=UP[i].max||s.gloria<c{break;}s.gloria-=c;s.units[i]+=1;acquired+=1;}acquired})}
#[no_mangle] pub extern "C" fn g_select(i:u32)->i32{GAME.with(|x|{let mut s=x.borrow_mut();let i=i as usize;if i<CAPS[s.stage].len()&&s.zones[offset(s.stage)+i]<CAPS[s.stage][i]{s.target=i;1}else{0}})}
#[no_mangle] pub extern "C" fn g_unlocked(i:u32)->i32 {GAME.with(|x|unlocked(&x.borrow(),i as usize) as i32)}
#[no_mangle] pub extern "C" fn g_cost(i:u32)->f64{GAME.with(|x|cost(&x.borrow(),i as usize))}
#[no_mangle] pub extern "C" fn g_max(i:u32)->u32{UP.get(i as usize).map(|x|x.max).unwrap_or(0)}
#[no_mangle] pub extern "C" fn g_zone_rate(stage:u32,i:u32)->f64 {
 let (stage,i)=(stage as usize,i as usize);if stage>=CAPS.len(){return 0.;}
 GAME.with(|x|zone_rate(&x.borrow(),stage,i))
}
#[no_mangle] pub extern "C" fn g_zone_cap(stage:u32,i:u32)->f64{cap(stage as usize,i as usize)}
#[no_mangle] pub extern "C" fn g_zone(stage:u32,i:u32)->f64 {let (stage,i)=(stage as usize,i as usize);if stage>=CAPS.len()||i>=CAPS[stage].len(){return 0.;}GAME.with(|x|x.borrow().zones[offset(stage)+i])}
#[no_mangle] pub extern "C" fn g_info(id:u32)->f64 {GAME.with(|x|{let s=x.borrow();match id {0=>s.stage as f64,1=>s.target as f64,2=>s.total,3=>s.gloria,4=>s.clogs,5=>s.merit,6=>s.manual,7=>s.seconds,8=>s.carry,9=>s.ended as u32 as f64,10=>rate(&s),11=>manual_power(&s),12=>if complete(&s){1.}else{0.},13=>stage_progress(&s,s.stage),14=>stage_cap(s.stage),15=>clog_chance(&s),16=>clog_life(&s),17=>merit_rate(&s),_=>0.}})}
#[no_mangle] pub extern "C" fn g_count(i:u32)->u32 {GAME.with(|x|x.borrow().units.get(i as usize).copied().unwrap_or(0))}
#[no_mangle] pub extern "C" fn g_save_len()->u32{(10+U+N) as u32}
#[no_mangle] pub extern "C" fn g_save(i:u32)->f64{GAME.with(|x|{
 let s=x.borrow();let i=i as usize;match i {0=>s.stage as f64,1=>s.target as f64,2=>s.total,3=>s.gloria,4=>s.clogs,5=>s.merit,6=>s.manual,7=>s.seconds,8=>s.carry,9=>s.ended as u32 as f64,i if i<10+U=>s.units[i-10] as f64,i if i<10+U+N=>s.zones[i-10-U],_=>0.}
})}
#[no_mangle] pub extern "C" fn g_load(i:u32,v:f64){if !v.is_finite()||v<0.{return;}GAME.with(|x|{let mut s=x.borrow_mut();let i=i as usize;match i {0=>s.stage=(v as usize).min(CAPS.len()-1),1=>s.target=(v as usize).min(CAPS[s.stage].len()-1),2=>s.total=v,3=>s.gloria=v,4=>s.clogs=v,5=>s.merit=v,6=>s.manual=v,7=>s.seconds=v,8=>s.carry=v.min(1.),9=>s.ended=v>0.,i if i<10+U=>s.units[i-10]=(v as u32).min(UP[i-10].max),i if i<10+U+N=>s.zones[i-10-U]=v,_=>{}}})}
#[cfg(test)]
mod tests{
 use super::*;
 #[test] fn opening(){let mut s=State::default();for _ in 0..10{let p=manual_power(&s);assert_eq!(conquer(&mut s,p),1.0)}assert_eq!(s.total,10.);assert!((0..U).all(|i|!unlocked(&s,i)));conquer(&mut s,2.);assert!(unlocked(&s,2));assert_eq!((0..U).filter(|i|unlocked(&s,*i)).count(),1);s.units[2]=1;conquer(&mut s,48.);assert!(unlocked(&s,0));assert!(!unlocked(&s,1));assert!(!unlocked(&s,3));}
 #[test] fn regions(){let mut s=State::default();let total=stage_cap(0)+stage_cap(1)+stage_cap(2);assert_eq!(conquer(&mut s,total),total);assert_eq!(s.stage,3);assert_eq!(s.total,total);}
 #[test] fn gate(){let mut s=State::default();conquer(&mut s,9e12);assert_eq!(s.stage,6);assert!(complete(&s));assert_eq!(conquer(&mut s,1.),0.);}
 #[test] fn offline(){let mut s=State::default();s.units[2]=10;tick(&mut s,120.);assert_eq!(s.total,780.);assert_eq!(s.stage,1);}
 #[test] fn parallel_regions(){
  let mut s=State::default();enter(&mut s,2);s.units[2]=16;
  let o=offset(2);auto_conquer(&mut s,80.);
  assert_eq!(s.total,80.);assert_eq!(s.zones[o..o+8],[10.;8]);
  s.target=3;conquer(&mut s,20.);assert_eq!(s.zones[o+3],30.);assert_eq!(s.zones[o],10.);
  s.zones[o]=CAPS[2][0]-2.;auto_conquer(&mut s,80.);
  assert_eq!(s.zones[o],CAPS[2][0]);assert!(zone_rate(&s,2,1)>0.);assert_eq!(zone_rate(&s,2,0),0.);
 }
 #[test] fn clog(){let mut s=State::default();s.units[1]=1;conquer(&mut s,10.);let old=s.clogs;tick(&mut s,120.);assert!(s.clogs<old);assert!(s.gloria>10.);}
}
