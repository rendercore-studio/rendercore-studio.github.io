import {balanceRounds} from './seasonal.mjs';
export function createEnder(T,scene,block,mat,players,theme,duration,winners){
const stone=mat(0xd9d6a0),obs=mat(0x211c30),black=mat(0x17151e),purple=mat(0xe35cff),iron=mat(0x777777),white=mat(0xffffff),red=mat(0xc92532);
scene.background=new T.Color(0x100d20);scene.fog=null;
const seed=Math.random()*100,tiles=new Set(),stones=[stone,mat(0xcac68e),mat(0xe0dca7),mat(0xd2cf98)];for(let x=-20;x<=20;x+=2)for(let z=-20;z<=20;z+=2)if(Math.hypot(x,z)<19+2*Math.sin(Math.atan2(z,x)*5+seed)){tiles.add(x+','+z);const h=2+Math.floor(Math.random()*4);block(x,-h/2,z,stones[Math.floor(Math.random()*stones.length)],scene,2,h,2);}
const ground=(x,z)=>tiles.has(2*Math.round(x/2)+','+2*Math.round(z/2));
const towers=[];for(let i=0;i<10;i++){const a=i*Math.PI/5,x=14*Math.cos(a),z=14*Math.sin(a),h=6+Math.floor(Math.random()*8);block(x,h/2,z,obs,scene,2.5,h,2.5);const c=new T.Group();scene.add(c);c.position.set(x,h+1,z);const mesh=new T.Mesh(new T.OctahedronGeometry(.85),purple);c.add(mesh);towers.push(c);if(i%4===0)for(let j=-1;j<=1;j++)for(const side of [-1,1]){block(x+j,h+1,z+side*1.2,iron,scene,.09,2,.09);block(x+side*1.2,h+1,z+j,iron,scene,.09,2,.09)}}
block(0,.15,0,obs,scene,5,.3,5);block(0,1,0,obs,scene,1,2,1);
const dragon=new T.Group();scene.add(dragon);block(0,0,0,black,dragon,2,1.5,4);block(0,.2,2.5,black,dragon,1,1,2);block(0,.2,4,black,dragon,1.6,1.2,1.7);block(0,-.15,5,black,dragon,1.4,.55,1.3);for(const x of [-.55,.55])block(x,.35,4.87,purple,dragon,.35,.18,.08);
const wings=[];for(const side of [-1,1]){const w=new T.Group();dragon.add(w);w.position.x=side;block(side*2.7,0,0,black,w,5.4,.15,3.6);block(side*2.7,.12,1.6,obs,w,5.4,.2,.25);wings.push(w);for(const z of [-1,1])block(side*.8,-1,z,black,dragon,.5,1.3,.65)}
const tail=[];for(let i=0;i<7;i++)tail.push(block(0,0,-2.5-i*.8,black,dragon,1-i*.1,.8-i*.07,1));
if(theme==='christmas'){block(0,.95,4,white,dragon,1.8,.25,1.6);block(0,1.4,4,red,dragon,1.2,.7,1.2);block(.4,1.9,4,white,dragon,.4,.4,.4)}
const plan=balanceRounds(players.length,winners),focus=new T.Vector3(0,0,0),events=new Map();const causes=[' was launched into the void!',' was knocked into an obsidian pillar!',' was caught in an End crystal explosion!',' was engulfed by dragon breath!'];
const advanced=new URLSearchParams(location.search).get('survival')!=='off';
const batches=[];const total=Math.min(plan.rounds.length,Math.max(1,Math.floor(duration/5)));for(let i=0;i<total;i++){const a=Math.floor(i*plan.rounds.length/total),b=Math.floor((i+1)*plan.rounds.length/total);batches.push({...plan.rounds[a],losers:plan.rounds.slice(a,b).map(r=>r.loser)})}
const attacks=batches.map(()=>Math.floor(Math.random()*3));
const rescues=batches.map(r=>({id:r.active.filter(i=>i!==r.loser)[Math.floor(Math.random()*(r.active.length-1))],kind:Math.floor(Math.random()*5)}));
const water=block(0,.04,0,mat(0x357cda),scene,2,.08,2),pearl=block(0,0,0,mat(0x168d79),scene,.25,.25,.25),flash=block(0,0,0,purple,scene,1,1,1),egg=block(0,2.2,0,black,scene,.8,1,.8);
const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,u)=>a+(b-a)*u;
function spot(i){const a=i*2.399;return new T.Vector3(Math.cos(a)*7,0,Math.sin(a)*7)}
function animate(t){
const q=clamp(t/duration),k=Math.min(batches.length,Math.floor(q*batches.length)),round=batches[k],u=q*batches.length-k,active=round?.active||plan.survivors;
water.visible=pearl.visible=flash.visible=false;egg.visible=q===1;dragon.visible=q<1;
const rescue=advanced&&duration/Math.max(1,total)>=9&&round&&u<.36&&k%2===0, target=round?spot(rescue?rescues[k].id:round.loser):new T.Vector3(),v=rescue?u/.36:clamp((u-(advanced&&duration/Math.max(1,total)>=9&&k%2===0?.36:0))/(advanced&&duration/Math.max(1,total)>=9&&k%2===0?.64:1));
const a=Math.atan2(target.z,target.x),dx=Math.cos(a),dz=Math.sin(a),approach=clamp(v/.35),depart=clamp((v-.35)/.65);
const head=new T.Vector3(target.x-dx*12*(1-approach)+dx*12*depart,1.3+10*(1-approach)+9*depart,target.z-dz*12*(1-approach)+dz*12*depart);
const pitch=approach<1?Math.atan2(10,12)*Math.sin(approach*Math.PI/2):-.55*Math.sin(depart*Math.PI);dragon.rotation.set(pitch,Math.atan2(dx,dz),.12*Math.sin(t*2)*(1-Math.sin(approach*Math.PI/2)));const snout=new T.Vector3(0,0,5).applyEuler(dragon.rotation);dragon.position.copy(head).sub(snout);
wings.forEach((w,i)=>w.rotation.z=(i?1:-1)*Math.sin(t*4)*.45);tail.forEach((m,i)=>m.position.x=Math.sin(t*4-i*.5)*i*.13);
towers.forEach((c,i)=>{c.rotation.y=t*2;c.visible=q<(i+1)/11});
players.forEach((p,i)=>{const j=active.indexOf(i),lost=j<0,b=spot(i);let x=b.x,z=b.z,y=0,hide=lost;p.g.rotation.z=0;
if(round&&(rescue?i===rescues[k].id:round.losers.includes(i))&&v>.35){const f=clamp((v-.35)/.65),cause=attacks[k],kind=rescues[k].kind;
if(rescue){x=b.x+dx*4*Math.sin(f*Math.PI);z=b.z+dz*4*Math.sin(f*Math.PI);y=7*Math.sin(f*Math.PI);if(kind===0&&f>.75){water.visible=true;water.position.set(x,.04,z)}if(kind===1){pearl.visible=f<.65;pearl.position.set(x-dx*f*5,y+1,z-dz*f*5);if(f>.65){x=b.x;z=b.z;y=0}}if(kind===2)y=5*Math.sin(Math.PI*Math.pow(f,.7));if(kind===3&&f>.65){flash.visible=true;flash.position.set(x,y+1,z);flash.scale.setScalar(.5)}if(kind===4){y=5*Math.sin(f*Math.PI);p.g.rotation.x=-.6*Math.sin(f*Math.PI)}}
else {const tower=towers[Math.round(((a+Math.PI*2)%(Math.PI*2))/(Math.PI/5))%10].position;
if(cause===0){x=b.x+dx*25*f;z=b.z+dz*25*f;y=8*Math.sin(Math.PI*f)-Math.max(0,f-.55)*28;if(ground(x,z))y=Math.max(0,y)}
else{const travel=clamp(f/.65);x=mix(b.x,tower.x,travel);z=mix(b.z,tower.z,travel);y=mix(0,cause===2?tower.y:tower.y*.55,travel)+2*Math.sin(travel*Math.PI);if(f>.65){y*=1-clamp((f-.65)/.35);if(cause===2){flash.visible=true;flash.position.copy(tower);flash.scale.setScalar(1+5*(f-.65));}}}
p.g.rotation.z=f*2;hide=f>.985;events.set(p,causes[cause]);}
}else p.g.rotation.x=0;
p.g.visible=!hide;p.g.position.set(x,y,z);p.g.rotation.y=Math.atan2(-x,-z);p.character.parts.rightArm.rotation.x=-1.4+Math.sin(t*9+i)*.6;p.score=lost?plan.rounds.findIndex(r=>r.loser===i)+1:100+active.length-j;if(lost&&!events.has(p))events.set(p,causes[attacks[batches.findIndex(r=>r.losers.includes(i))]])});
focus.set(0,0,0);if(q===1){focus.set(0,0,0);plan.survivors.forEach((id,i)=>{players[id].g.position.set((i-(winners-1)/2)*2,0,3);players[id].score=1000+winners-i})}
}
return {animate,focus,radius:23,events};
}
