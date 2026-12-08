export const fields = ["Interests","Favourite things","Gift ideas","Things to avoid"];
const first = ["Aarav","Aditi","Anaya","Dev","Ishaan","Kabir","Meera","Naina","Riya","Vihaan","Zoya"];
const last = ["Sethi","Kapoor","Nair","Shah","Rao","Malik","Singh","Patel"];
export const roster = Array.from({length:83}, (_,i)=>({id:i+1, batch:i<27?1:i<55?2:3,name:first[i%11]+" "+last[Math.floor(i/11)]}));
export function makeDraw(){
  const ids=roster.map(p=>p.id);
  for(let i=ids.length-1;i>0;i--){
    const limit=0x100000000-(0x100000000%(i+1));
    let value;
    do {value=crypto.getRandomValues(new Uint32Array(1))[0]} while(value>=limit);
    const j=value%(i+1);
    [ids[i],ids[j]]=[ids[j],ids[i]];
  }
  return Object.fromEntries(ids.map((id,i)=>[id,ids[(i+1)%ids.length]]));
}
