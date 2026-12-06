const test=require('node:test');
const assert=require('node:assert/strict');
const {rank,validate}=require('./engine.js');
const p={cpu:2,gpu:2,ram:16,storage:100,genre:'Adventure'};
test('recommendations are ordered by score',()=>{const r=rank(p);assert.ok(r.every((v,i)=>!i||r[i-1].score>=v.score));});
test('all minimum boundaries must be met',()=>{const g={id:'a',min:[2,2,16,100],recommended:[3,3,32,200],genre:'Adventure'};assert.equal(rank(p,[g])[0].fit,true);assert.equal(rank({...p,storage:99},[g])[0].fit,false);});
test('preferred genre improves otherwise equal ranking',()=>{const base={min:[1,1,4,5],recommended:[1,1,4,5]};assert.equal(rank(p,[{...base,id:'a',genre:'Action'},{...base,id:'b',genre:'Adventure'}])[0].id,'b');});
test('invalid input rejected',()=>assert.throws(()=>validate({...p,ram:-1})));
test('recommended requires all thresholds',()=>{const g={id:'x',genre:'Adventure',min:[1,1,4,5],recommended:[2,2,16,101]};assert.equal(rank(p,[g])[0].recommended,false);});