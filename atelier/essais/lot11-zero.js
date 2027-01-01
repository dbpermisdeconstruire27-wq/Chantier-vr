const T=async(n,f,a)=>{try{console.log(n,JSON.stringify(await p.evaluate(f,a)))}catch(e){console.log('KO',n,e.message.slice(0,600))}};
await T('a',()=>{const g=__g;g.caisse.B.sous=1234;g.caisse.garde();g.jump(20);for(let i=0;i<5;i++)g.step(.05);localStorage.setItem('grande-etape','Liteaux');return Object.keys(Object.getOwnPropertyDescriptors(localStorage)).length||localStorage.length});
await T('menu',()=>{__g.zero11();return 1});await p.screenshot({path:'z_menu.png'});
await p.evaluate(()=>{window.avant=1;__g.copie8.zero()});await p.waitForTimeout(25000);
await T('b',()=>[window.avant,__g.caisse.B.sous,__g.ST[0].t,!document.querySelector('#start').hidden,document.querySelector('#stage')?.value,localStorage.getItem('grande-etape')]);
await p.evaluate(()=>{const n=document.querySelector('#start');n.hidden=false;for(const s of n.querySelectorAll('section'))s.hidden=s.id!='p3'});await p.screenshot({path:'z_h.png'});process.exit();
