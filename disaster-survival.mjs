import {balanceRounds} from './seasonal.mjs';
export function createDisaster(T,scene,block,mat,players,theme,duration,winners){
scene.background=new T.Color(0x91b6ce);scene.fog=null;
const grass=mat(0x65983d),dirt=mat(0x876044),wood=mat(0x97633c),roof=mat(0x734034),water=mat(0x3289cf),lava=mat(0xff651c),rock=mat(0x514747),white=mat(0xffefad);
for(let x=-12;x<=12;x+=2)for(let z=-12;z<=12;z+=2){block(x,-1.1,z,dirt,scene,2,2,2);block(x,-.1,z,grass,scene,2,.2,2)}
for(const x of [-9,9])for(const z of [-9,9]){block(x-1.9,1.5,z,wood,scene,.2,3,4);block(x+1.9,1.5,z,wood,scene,.2,3,4);block(x,1.5,z+1.9,wood,scene,4,3,.2);for(const side of [-1,1])block(x+side*1.4,1.5,z-1.9,wood,scene,1.2,3,.2);block(x,2.7,z-1.9,wood,scene,1.6,.6,.2);for(let i=0;i<3;i++)block(x,3+i*.5,z,roof,scene,5-i, .5,5-i)}
const wave=block(0,0,0,water,scene,26,3,3),flood=block(0,0,0,lava,scene,26,.4,26),bolt=block(0,0,0,white,scene,.2,12,.2),meteor=block(0,0,0,rock,scene,2,2,2);
const plan=balanceRounds(players.length,winners),rounds=[],n=Math.min(plan.rounds.length,Math.max(1,Math.floor(duration/3)));
for(let i=0;i<n;i++){const a=Math.floor(i*plan.rounds.length/n),b=Math.floor((i+1)*plan.rounds.length/n);rounds.push({active:plan.rounds[a].active,losers:plan.rounds.slice(a,b).map(r=>r.loser),kind:Math.floor(Math.random()*4)})}
const stacks=players.map(()=>Array.from({length:4},()=>block(0,0,0,rock,scene,1,1,1)));const events=new Map(),focus=new T.Vector3(),messages=[' was swept away by a tsunami!',' was caught in rising lava!',' was struck by lightning!',' was hit by a meteor!'];
function animate(t){const q=Math.min(1,t/duration),k=Math.floor(q*n),r=rounds[k],u=q*n-k,active=r?.active||plan.survivors;
wave.visible=flood.visible=bolt.visible=meteor.visible=false;
if(r){const target=r.losers[0],a=target*2.399,x=Math.cos(a)*7,z=Math.sin(a)*7;
if(r.kind===0){wave.visible=true;wave.position.set(0,1.4,-15+30*u)}
if(r.kind===1){flood.visible=true;flood.position.y=-.5+u*1.2}
if(r.kind===2){bolt.visible=u>.5&&u<.8;bolt.position.set(x,6,z)}
if(r.kind===3){meteor.visible=u<.8;meteor.position.set(x+(1-u)*9,Math.max(0,15*(1-u/.8)),z)}
}
players.forEach((p,i)=>{const a=i*2.399,alive=active.includes(i),doomed=r?.losers.includes(i),f=doomed?Math.max(0,(u-.65)/.35):0;let x=Math.cos(a)*7,z=Math.sin(a)*7,y=0;stacks[i].forEach(b=>b.visible=false);if(r&&!doomed&&alive){const move=Math.min(1,u/.65);if(r.kind===2||r.kind===3){const hx=x<0?-9:9,hz=z<0?-9:9;const a=Math.min(1,move*2),b=Math.max(0,move*2-1);x+=(hx-x)*a;z+=(hz-3-z)*a;z+=3*b;}else{const height=Math.min(4,Math.floor(u*7));stacks[i].forEach((b,j)=>{b.visible=j<height;b.position.set(x,j+.5,z)});y=height;}}if(f){x+=Math.cos(a)*8*f;z+=Math.sin(a)*8*f;y=3*Math.sin(f*Math.PI)-5*f*f;events.set(p,messages[r.kind])}if(!alive&&!events.has(p)){const old=rounds.find(v=>v.losers.includes(i));events.set(p,messages[old?.kind??0])}p.g.visible=alive&&f<.98;p.g.position.set(x,y,z);p.g.rotation.set(0,a,f*2);p.character.parts.rightLeg.rotation.x=Math.sin(t*9+i)*.5;p.character.parts.leftLeg.rotation.x=-Math.sin(t*9+i)*.5;p.score=alive?100:plan.rounds.findIndex(v=>v.loser===i)+1;});
if(q===1)plan.survivors.forEach((i,j)=>{players[i].g.position.set((j-(winners-1)/2)*2,0,3);players[i].score=1000+winners-j});
}
return {animate,focus,radius:17,events};
}
