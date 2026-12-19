import {balanceRounds} from './seasonal.mjs';
export function createDragon(T,scene,block,mat,players,theme,duration,winners){
 const n=players.length,spacing=1.65,body=mat(theme==='christmas'?0xb82332:theme==='halloween'?0x53316e:0xc52532),gold=mat(0xffc344),white=mat(0xfff4e4),dark=mat(0x39202b),pole=mat(0x9d4930);
 const plan=balanceRounds(n,winners),order=Array.from({length:n},(_,i)=>i);
 for(let i=n-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]]}
 const batches=[];const batchCount=Math.max(1,Math.min(plan.rounds.length,Math.floor(duration/2.4)));for(let b=0;b<batchCount;b++){const start=Math.floor(b*plan.rounds.length/batchCount),end=Math.floor((b+1)*plan.rounds.length/batchCount);if(end>start)batches.push({active:plan.rounds[start].active,loser:plan.rounds[start].loser,losers:plan.rounds.slice(start,end).map(r=>r.loser)});}
 scene.background=new T.Color(0xe9a263);scene.fog=null;
 block(0,-.55,0,mat(0xa48b70),scene,100,1,100);
 const road=mat(0xc9b99c),wall=mat(0xf3d6a0),roof=mat(0x9b292c);
 for(let i=-2;i<=2;i++){block(i*16,0,0,road,scene,6,.08,90);block(0,.01,i*16,road,scene,90,.08,6)}
 for(let x=-2;x<2;x++)for(let z=-2;z<2;z++){const a=x*16+8,b=z*16+8;block(a,2,b,wall,scene,8,4,8);for(let k=0;k<4;k++)block(a,4+k*.48,b,roof,scene,9-k*1.6,.5,9-k*1.6);block(a,1.2,b+4.05,dark,scene,1.5,2.4,.15);for(const dx of [-2.7,2.7]){block(a+dx,2.7,b+4.2,gold,scene,.65,.7,.65);block(a+dx,3.2,b+4.2,roof,scene,.8,.2,.8)}}
 const lantern=mat(0xff613b),wood=mat(0x75432b);for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){const x=i*16+3.8,z=j*16+3.8;block(x,1.6,z,wood,scene,.18,3.2,.18);block(x,3.3,z,lantern,scene,.65,.85,.65);block(x,3.8,z,gold,scene,.8,.15,.8);if((i+j)%2===0){block(x+2, .7,z+2,wood,scene,2,1.4,1.2);block(x+2,2.4,z+2,roof,scene,2.5,.25,1.8);for(const dx of [-.85,.85])block(x+2+dx,1.6,z+2,wood,scene,.12,1.6,.12)}}
 const points=[[-32,-32],[32,-32],[32,-16],[-32,-16],[-32,0],[32,0],[32,16],[-32,16],[-32,32],[32,32]].map(([x,z])=>new T.Vector3(x,0,z));
 const path=new T.CurvePath();for(let i=1;i<points.length;i++)path.add(new T.LineCurve3(points[i-1],points[i]));const length=path.getLength();
 function pos(d,t){const p=path.getPointAt(Math.max(0,Math.min(1,d/length)));p.y=3.2+.25*Math.sin(d*.8-t*4);return p}
 const segments=players.map(()=>{const g=new T.Group();scene.add(g);block(0,0,0,body,g,.95,.8,1);block(0,.48,0,gold,g,.5,.25,.55);return g});
 const head=new T.Group();scene.add(head);block(0,0,.35,body,head,1.4,1.15,1.7);block(0,-.25,1.1,gold,head,1.15,.35,.8);for(const x of [-.48,.48]){block(x,.2,1.17,white,head,.25,.25,.1);block(x,.85,0,gold,head,.18,.65,.18)}
 if(theme==='christmas'){block(0,.75,0,white,head,1.45,.22,1.2);block(0,1.12,0,body,head,1,.6,.9);block(.3,1.52,0,white,head,.35,.35,.35)}
 const tail=new T.Group();scene.add(tail);block(0,0,0,gold,tail,.5,.5,1.1);
 const poles=players.map(()=>block(0,1.8,0,pole,scene,.1,2,.1));
 const reasons=plan.rounds.map(()=>Math.floor(Math.random()*3)),events=new Map();let focus=new T.Vector3(),radius=10;
 function animate(t){
 const progress=Math.min(1,t/duration),k=Math.min(batches.length,Math.floor(progress*batches.length)),round=batches[k],u=progress*batches.length-k;
 let active=order.filter(i=>(round?.active||plan.survivors).includes(i));if(!round)active=plan.survivors.slice();
 const shrink=round?Math.max(0,Math.min(1,(u-.72)/.28)):0;const front=Math.min(length-2,n*spacing+Math.min(t,duration)*3.4),locations=active.map((_,j)=>pos(front-j*spacing+(j===active.length-1?shrink*spacing:0),t));
 const ahead=pos(front+1,t),h=locations[0];head.position.copy(h);head.lookAt(ahead);head.translateZ(.45);
 tail.position.copy(locations.at(-1));tail.lookAt(pos(front-active.length*spacing,t));tail.translateZ(.8);
 segments.forEach((g,j)=>{g.visible=j<active.length-1;if(!g.visible)return;const a=locations[j],b=locations[j+1];g.position.copy(a).lerp(b,.5);g.lookAt(a);g.scale.z=Math.max(.01,a.distanceTo(b)+.12-(j===active.length-2?shrink*.12:0));g.scale.x=j===active.length-2?1-shrink*.65:1;g.scale.y=g.scale.x});
 players.forEach((p,i)=>{const j=active.indexOf(i),fall=round?.losers.includes(i)?Math.max(0,(u-.72)/.28):0;p.g.visible=j>=0&&fall<.99;poles[i].visible=p.g.visible;p.score=j<0?plan.rounds.findIndex(r=>r.loser===i)+1:100+active.length-j;if(j<0)return;const a=locations[j],b=pos(front-j*spacing+1,t);const reason=reasons[k];p.g.position.set(a.x+fall*1.1,reason===0?Math.sin(fall*Math.PI)*.35:0,a.z+fall*.8);if(fall>0)events.set(p,[' tripped on the village road!',' grew tired and let go!',' lost their grip on the pole!'][reason]);p.g.rotation.set(0,Math.atan2(b.x-a.x,b.z-a.z),fall*1.4);p.character.parts.rightArm.rotation.x=-2.5+fall*2.3;p.character.parts.leftArm.rotation.x=-2.5+fall*2.3;p.character.parts.rightLeg.rotation.x=Math.sin(t*9)*.45*(1-fall);p.character.parts.leftLeg.rotation.x=-Math.sin(t*9)*.45*(1-fall);if(round&&!round.losers.includes(i)&&j===1&&u>.25&&u<.55){const wobble=Math.sin((u-.25)/.3*Math.PI);p.g.rotation.z=.25*wobble;p.character.parts.rightArm.rotation.x+=.3*wobble;}poles[i].position.set(a.x,(a.y+1.2)/2,a.z);poles[i].scale.y=a.y-1.2;poles[i].rotation.z=fall*1.4;});
 focus.copy(h).lerp(locations.at(-1),.5);radius=Math.max(5,active.length*spacing*.55);if(round&&u>.65){const close=Math.sin((u-.65)/.35*Math.PI)*.65;focus.lerp(players[round.loser].g.position,close);radius=Math.max(5,radius*(1-close*.55));}
 }
 return {animate,get radius(){return radius},focus,events};
}
