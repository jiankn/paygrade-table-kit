import {run,cell} from './keys.mjs'
import assert from 'node:assert/strict'
import api from './worker.mjs'
assert.throws(()=>cell('E5,5'))
assert.deepEqual(cell('o3e,0'),{grade:'O-3E',band:0})
assert.equal(run(1,'w 2\nx'),'W-2\nINVALID')
assert.match(run(3,'E5,4\ne-5,4'),/repeats/)
assert.equal(JSON.parse(run(4,'E1')).length,22)
for(const k of ['E5,4','X,4'])assert.equal((await api.fetch(new Request('https://example.org/validate?key='+k))).status,k==='X,4'?400:200)
