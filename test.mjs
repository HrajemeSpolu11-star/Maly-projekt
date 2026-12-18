import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const html=readFileSync(new URL('./index.html',import.meta.url),'utf8');
const src=html.slice(html.indexOf('function createWorld()'),html.indexOf('const w=createWorld(),initial='));
const {createWorld,smoothMesh}=runInNewContext(src+'\n({createWorld,smoothMesh})');
const w=createWorld(),initial=w.count().total;
assert.equal(initial,93312);
assert.equal(JSON.stringify(w.raycast([36.5,60,36.5],[0,-1,0])),'[36,18,36]');
assert.equal(w.raycast([-2,20,20],[0,-1,0]),null);
const mesh=smoothMesh(w),edges=new Map();
for(const t of mesh.tris)for(let j=0;j<3;j++){const a=t[j],b=t[(j+1)%3],k=Math.min(a,b)+':'+Math.max(a,b);edges.set(k,(edges.get(k)||0)+1);}
assert.ok([...edges.values()].every(x=>x===2));
assert.equal(w.dig(36,18,36),80);assert.equal(w.get(36,18,36),0);assert.equal(w.dig(32,18,32),0);
assert.equal(w.dump(44,18,44),80);assert.equal(w.airborne,80);assert.equal(w.count().total,initial);
let moved=0;for(let i=0;i<150&&w.active;i++){moved+=w.step();assert.equal(w.count().total,initial);}
assert.equal(w.airborne,0);assert.equal(w.active,false);assert.ok(moved>80);
assert.notEqual(smoothMesh(w).tris.length,mesh.tris.length);
for(let k=0;k<120;k++){w.setMoisture(k%3);const x=k*17%72,z=k*29%72;let y=18;while(y>0&&!w.solid(x,y,z))y--;w.dig(x,y,z,k*.1);w.dump((x+7)%72,18,(z+11)%72);for(let j=0;j<3;j++)w.step();assert.equal(w.count().total,initial);assert.ok(w.load<=w.CAP);}
for(let j=0;j<300&&w.active;j++)w.step();assert.equal(w.airborne,0);assert.equal(w.count().total,initial);assert.equal(w.count().base,5184);
w.reset();assert.equal(w.count().total,initial);assert.equal(w.active,false);
console.log('PASS: closed mesh, ray traversal, 120 cycles, in-flight volume, settling, capacity, bedrock and reset.');
