import batches from "./batches.json";
export const fields = ["Interests","Favourite things","Gift ideas","Things to avoid"];
let nextId = 1;
export const roster = batches.flatMap((names, index) =>
  names.map(name => ({id: nextId++, batch: index + 1, name}))
);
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
