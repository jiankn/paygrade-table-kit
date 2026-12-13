export const grades=["E-1","E-2","E-3","E-4","E-5","E-6","E-7","E-8","E-9","O-1","O-10","O-1E","O-2","O-2E","O-3","O-3E","O-4","O-5","O-6","O-7","O-8","O-9","W-1","W-2","W-3","W-4","W-5"], bands=[0,2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40];export function grade(raw){
 const g=String(raw).trim().toUpperCase().replace(/^([EOW])[ -]?(\d+E?)$/, '$1-$2')
 if(!grades.includes(g))throw Error('Unknown grade: '+raw)
 return g
}
export function cell(raw){
 const [g,b,...rest]=String(raw).split(',')
 if(rest.length||!bands.map(String).includes(b?.trim()))throw Error('Expected grade,band with a listed column')
 return {grade:grade(g),band:Number(b)}
}
export function run(mode,input){
 const rows=input.trim().split(/\r?\n/)
 if(mode===1)return rows.map(r=>{try{return grade(r)}catch{return 'INVALID'}}).join('\n')
 if(mode===2)return JSON.stringify(cell(input),null,2)
 if(mode===3){
 const seen=new Map()
 return rows.map((r,i)=>{try{const c=cell(r),key=c.grade+','+c.band
 if(seen.has(key))return 'Line '+(i+1)+' repeats line '+seen.get(key)+' ('+key+')'
 seen.set(key,i+1);return ''}catch(e){return 'Line '+(i+1)+': '+e.message}}).filter(Boolean).join('\n')||'All '+rows.length+' keys unique and valid'
 }
 if(mode===4)return JSON.stringify([...new Set(rows.map(grade))].flatMap(grade=>bands.map(band=>({grade,band,value:null}))),null,2)
 return JSON.stringify(rows.map(cell),null,2)
}
