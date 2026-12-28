const L9=JSON.parse(process.argv[2]);let i=1;
for(const n of L9){const d=await p.evaluate(n=>{const g=__g,q=g.ST.findIndex(s=>s.t==n);if(q<0)return 'x';g.jump(q);g.step(.02);g.plan.maj(1);return g.plan.c.toDataURL('image/jpeg',.85)},n);if(d=='x'){console.log('?',n);continue}fs.writeFileSync(D+'q_'+(i++)+'.jpg',Buffer.from(d.split(',')[1],'base64'))}
process.exit()
