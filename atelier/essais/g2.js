const n1=await p.evaluate(()=>__g.ST.map(s=>s.t));let k=0;
for(let q=1;q<n1.length;q++){const e=await p.evaluate(q=>{const f=[];try{__g.jump(q);for(let i=0;i<3;i++)__g.step(.02);__g.plan?.maj?.(1)}catch(e){return e.stack.slice(0,420)}return ''},q);if(e){console.log(q,n1[q],e);if(++k>1)break}}
if(!k)console.log('TOUT PASSE',n1.length);process.exit()
