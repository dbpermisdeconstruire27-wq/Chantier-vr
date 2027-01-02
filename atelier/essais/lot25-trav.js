p.setDefaultTimeout(900000);
/* un marcheur essaie de traverser chaque porte, fenêtre, cloison, meuble */
console.log(await p.evaluate((ET)=>{const g=__g,R=[];g.HJ.h=12;g.leger7?.();const k=Math.min(ET,g.ST.length-1);g.jump(k);for(let i=0;i<200;i++)g.step(.03);R.push('étape '+k+' '+g.ST[g.si].t);
 const va=(x0,z0,x1,z1)=>{const a=Math.atan2(-(x1-x0),-(z1-z0));g.setV(x0,z0,a,0);for(let i=0;i<40;i++)g.step(.02);const l=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/l,uz=(z1-z0)/l;for(let i=0;i<l/.025+10;i++){g.marche(ux*.025,uz*.025);g.step(.016);const e=g.eye();if((e.x-x0)*ux+(e.z-z0)*uz>l-.05)return 'PASSE'}const e=g.eye();return 'arrêté à '+((e.x-x0)*ux+(e.z-z0)*uz).toFixed(2)+' sur '+l.toFixed(2)};
 const W=g.wall;for(const o of g.OP){const q=W[o[0]];if(!q)continue;const u=(o[1]+o[2])/2,s=q.s||Math.sign(q.c);const P=q.ax=='x'?[u,q.c+s*1.3,u,q.c-s*1.2]:[q.c+s*1.3,u,q.c-s*1.2,u];R.push('dehors→dedans '+o.join(',')+' : '+va(...P));}
 const F=g.furn||[];for(const f of F.slice(0,40)){if(!f.visible)continue;const b=new THREE.Box3().setFromObject(f),c=b.getCenter(g.v(0,0,0)),z=b.getSize(g.v(0,0,0));if(z.y<.3||b.min.y>1.2||z.x*z.z<.05)continue;const r=z.x/2+.75;let t;t=va(c.x-r,c.z,c.x+r,c.z);const t2=va(c.x,c.z-z.z/2-.75,c.x,c.z+z.z/2+.75);R.push('meuble '+(f.name||'')+' '+z.toArray().map(v=>v.toFixed(1))+' : '+t+' | '+t2)}
 return R.join('\n')},+(process.env.ET||999)));process.exit()
