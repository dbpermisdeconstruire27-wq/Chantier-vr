import {MeshoptSimplifier as M} from 'meshoptimizer';import fs from 'fs';import {execSync} from 'child_process';
await M.ready;for(const k of[0,1]){execSync(`python3 -c "
import numpy as np
z=np.load('trunk${k}.npz');P=z['P'];key=np.round(np.concatenate([P,z['U']],1),5);u,i,v=np.unique(key,axis=0,return_index=True,return_inverse=True)
v.ravel()[z['I'].ravel()].astype('<u4').tofile('i');np.concatenate([P[i],z['N'][i],z['U'][i]],1).astype('<f4').tofile('v')"`);
const I=new Uint32Array(fs.readFileSync('i').buffer.slice(0)),b=fs.readFileSync('v'),V=new Float32Array(b.buffer.slice(b.byteOffset,b.byteOffset+b.length));const[o,e]=M.simplify(I,V,8,3600,.2,['LockBorder'].slice(1));console.log(I.length,o.length,e);
const m=new Map(),v=[],i2=[];for(const i of o){if(!m.has(i)){m.set(i,m.size);v.push(...V.subarray(i*8,i*8+8))}i2.push(m.get(i))}fs.writeFileSync(`t${k}.json`,JSON.stringify({v,i:i2}))}
