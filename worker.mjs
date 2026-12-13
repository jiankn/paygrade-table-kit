import {cell} from './keys.mjs'
export default {async fetch(req,env){
 const u=new URL(req.url)
 if(u.pathname!='/validate')return env.ASSETS.fetch(req)
 try{return Response.json(cell(u.searchParams.get('key')))}
 catch{return Response.json({error:'Expected a recognized grade and column, e.g. E5,4'},{status:400})}
}}
