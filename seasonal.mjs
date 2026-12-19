export const themes=['classic','christmas','halloween','chinese-new-year','valentines'];
export const labels={classic:'Classic',christmas:'Christmas',halloween:'Halloween','chinese-new-year':'Lunar New Year',valentines:"Valentine's Day"};
export function resolveTheme(choice='auto',date=new Date(),random=Math.random){
 if(themes.includes(choice))return choice;
 if(choice==='random')return themes[Math.min(themes.length-1,Math.floor(random()*themes.length))];
 const parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/Denver',month:'numeric',day:'numeric'}).formatToParts(date);
 const m=Number(parts.find(p=>p.type==='month').value),d=Number(parts.find(p=>p.type==='day').value);
 if(m===12)return 'christmas';
 if(m===10)return 'halloween';
 if(m===2&&d===14)return 'valentines';
 const lunar=new Intl.DateTimeFormat('en-u-ca-chinese',{timeZone:'America/Denver',month:'numeric',day:'numeric'}).formatToParts(date);
 if(lunar.find(p=>p.type==='month')?.value==='1'&&Number(lunar.find(p=>p.type==='day')?.value)<=15)return 'chinese-new-year';
 return 'classic';
}
export function balanceRounds(count,winners,random=Math.random){
 let active=Array.from({length:count},(_,i)=>i),rounds=[];
 while(active.length>winners){
 const scores=active.map(id=>({id,stability:Math.floor(35+random()*65),tie:random()})).sort((a,b)=>a.stability-b.stability||a.tie-b.tie);
 const loser=scores[0].id;rounds.push({active:[...active],scores,loser});active=active.filter(id=>id!==loser);
 }
 return {rounds,survivors:active};
}
