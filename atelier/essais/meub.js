console.log(await p.evaluate(()=>{const g=__g,o=[];g.jump(g.ST.length-1);for(let i=0;i<90;i++)g.step(.03);
 // depuis l'entrée, quelles cases libres sont atteignables à pied ?
 const N=(x,z)=>!g.dansMur(g.v(x,0,z))&&!g.bute.meuble(x,z),K=(i,j)=>i+','+j,s=.1,vu=new Set(),F=[[2,38]];vu.add('2,38');while(F.length){const[i,j]=F.pop();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=i+a,v=j+b;if(Math.abs(u*s)>7.1||Math.abs(v*s)>4.6||vu.has(K(u,v))||!N(u*s,v*s))continue;vu.add(K(u,v));F.push([u,v])}}
 const L=[];for(let j=-46;j<=46;j+=2){let l='';for(let i=-71;i<=71;i+=2)l+=vu.has(K(i,j))||vu.has(K(i+1,j))?'.':g.bute.meuble(i*s,j*s)?'M':g.dansMur(g.v(i*s,0,j*s))?'#':'x';L.push(l)}return L.join('\n')}));process.exit()
