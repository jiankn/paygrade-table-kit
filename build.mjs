import {run,bands,grades} from './keys.mjs'
import {mkdirSync,writeFileSync} from 'node:fs'
import {readFileSync} from 'node:fs'
const source=readFileSync('keys.mjs','utf8').replaceAll('export ','')
for(const [i,[dir,title,desc,example,anchor]] of [
['docs','Paygrade Table Kit','JavaScript module · import { cell } from "./keys.mjs" then call cell("E5,4"). Try one grade,band pair per line to preview the parsed objects.','E5,4\nO-2,6','Military Pay Chart'],
['clean','Grade list normalizer','Paste one grade per line. Convert compact or spaced labels to standard keys. INVALID preserves the position of an unrecognized row.','e5\no 3e\nW-2\nX7','pay grade tables'],
['api','Pay table key API','GET /validate?key=E5,4 returns a normalized JSON object or HTTP 400 with an error. Try a single pair locally below. Only send public grade keys to the API.','E5,4','military pay chart'],
['audit','Duplicate cell inspector','Check a two-column export before import. Paste grade,band pairs without a header or quotes. Repeated cells reference the first matching line.','e5,4\nW2,6\nE-5,4\nO2,5','grade and service columns'],
['fixtures','Pay table fixture generator','Build blank JSON records across all service columns for UI tests. Enter one grade per line. Duplicate grades collapse. Null placeholders are intentional.','E5\nW1','Military Pay Chart']
].entries()){
mkdirSync(dir,{recursive:true})
writeFileSync(dir+'/index.html',`<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>${title} · 2026</title>
<style>body{margin:5vh auto;padding:0 5%;max-width:760px;background:#f5f7f2;color:#132f38;font:17px/1.55 system-ui}h1{font: bold clamp(30px,5vw,48px) Georgia;margin:12px 0}a,small{color:#00675d}textarea,pre{display:block;width:100%;box-sizing:border-box;background:white;padding:16px;border:1px solid #abc4bd;border-radius:8px;font:16px/1.5 monospace;max-height:320px;overflow:auto}button{background:#00675d;color:white;border:0;padding:12px 22px;margin:12px 8px 0 0;border-radius:6px;cursor:pointer}footer{font-size:14px}</style>
<small>2026 &nbsp; / &nbsp; TABLE ENGINEERING</small><h1>${title}</h1><p>${desc}</p>
<label>Input<textarea rows=4 id=raw maxlength=20000>${example}</textarea></label><button id=go>Run locally</button><button id=save>Download result</button>
<pre aria-live=polite id=result></pre>
<footer>Compare keys with the <a href="https://militarypaychart.org/">${anchor}</a>. Column labels (${bands.join(', ')}) use 0 for the first column. Keys describe table structure only. A valid pair may have no payable rate.
<details><summary>Accepted grades</summary>${grades.join(' · ')}</details>
<a href="https://github.com/jiankn/paygrade-table-kit">Source &amp; tests</a> · Independent project · MIT · 1.0.0</footer>
<script>${source}
const input=document.querySelector('textarea'),out=document.querySelector('pre')
function refresh(){try{out.textContent=run(${i},input.value)}catch(e){out.textContent=e.message}}
go.onclick=refresh;input.oninput=()=>out.textContent='';refresh()
save.onclick=()=>{refresh();const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([out.textContent]));a.download='${dir}.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
</script></html>`)
}
