const fs=require('fs');const L=JSON.parse(process.argv[2]);let s=fs.readFileSync(process.argv[3],'utf8');
s=s.replace("if(process.env.MA)await p.addInitScript(m=>{try{","if(process.env.MA)await p.addInitScript(m=>{try{if(window.PL9&&0){}");
s=s.replace("await p.goto('http://x.test/');","await p.addInitScript(q=>{try{localStorage.setItem('chantier-plans',JSON.stringify({terrain1:q}));localStorage.setItem('chantier-maison','terrain1')}catch{}},"+JSON.stringify(L)+");await p.goto('http://x.test/');");
fs.writeFileSync(process.argv[4],s);
