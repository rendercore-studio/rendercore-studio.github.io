import {balanceRounds} from './seasonal.mjs';
export function createDragon(T,scene,block,mat,players,theme,duration,winners){
 const festival=theme==='chinese-new-year', n=players.length, radius=Math.max(3,n*.34);
 const body=mat(festival?0xc52532:theme==='christmas'?0x9eddf5:theme==='halloween'?0x657b68:0x25212f),trim=mat(festival?0xffc344:0x9b52e9),eye=mat(0xffe8ff),poleMat=mat(festival?0xd83930:0x77604a);
 scene.background=new T.Color(festival?0xe9a263:0x29243e);
 block(0,-.55,0,mat(festival?0x986443:0xb6ad83),scene,radius*2+9,1,radius*2+9);
 for(let i=0;i<8;i++){let a=i*Math.PI/4,x=Math.cos(a)*(radius+3),z=Math.sin(a)*(radius+3);block(x,1.8,z,mat(festival?0xa32b24:0x252333),scene,.65,3.6,.65);block(x,3.7,z,trim,scene,1,.65,1)}
 const segments=Array.from({length:Math.max(8,n)},(_,i)=>{const g=new T.Group();scene.add(g);block(0,0,0,body,g,1.8,.75,.9);block(0,.48,0,trim,g,.6,.3,.45);if(i===0){block(0,.1,.7,body,g,1.35,1.05,1.4);for(const x of [-.43,.43]){block(x,.25,1.42,eye,g,.22,.18,.05);block(x,.85,.45,trim,g,.17,.6,.17)}if(!festival)for(const side of [-1,1])block(side*1.5,.1,0,body,g,2.1,.13,1.7)}return g});
 const poles=players.map(()=>block(0,1.8,0,poleMat,scene,.12,2.7,.12));
 const plan=balanceRounds(n,winners);
 const eliminated=plan.rounds.map(r=>r.loser);
 function animate(t){
 const progress=Math.min(1,t/duration),k=Math.min(plan.rounds.length,Math.floor(progress*plan.rounds.length)),round=plan.rounds[k],u=progress*plan.rounds.length-k,active=round?.active||plan.survivors;
 const wave=t*2+progress*4;
 segments.forEach((g,i)=>{const a=i/segments.length*Math.PI*2+Math.sin(t*.6)*.15;g.position.set(Math.cos(a)*radius,3.2+Math.sin(a*3+wave)*.45,Math.sin(a)*radius);g.rotation.y=-a;g.rotation.z=Math.sin(a*3+wave)*.18});
 players.forEach((p,i)=>{const j=active.indexOf(i),lost=j<0,fall=round?.loser===i?Math.max(0,(u-.72)/.28):0;p.g.visible=!lost&&fall<.99;poles[i].visible=p.g.visible;
 p.score=lost?eliminated.indexOf(i)+1:plan.rounds.length+1+(round?.scores.find(s=>s.id===i)?.stability||100);
 if(lost)return;
 const a=j/active.length*Math.PI*2+Math.sin(t*.6)*.15,x=Math.cos(a)*radius,z=Math.sin(a)*radius,y=3.2+Math.sin(a*3+wave)*.45;
 p.g.position.set(x,0,z);p.g.rotation.set(0,-a,fall*.9+Math.sin(wave+a)*.08);p.character.parts.rightArm.rotation.x=-2.5;p.character.parts.leftArm.rotation.x=-2.5;
 poles[i].position.set(x,(y+1.2)/2-fall,z);poles[i].scale.y=y-1.2;poles[i].rotation.z=fall*1.4;
 });
 if(progress===1){plan.survivors.forEach((id,i)=>players[id].score=1000+plan.survivors.length-i);poles.forEach(p=>p.visible=false)}
 }
 return {animate,radius};
}
