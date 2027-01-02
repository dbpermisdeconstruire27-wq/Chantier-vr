p.setDefaultTimeout(600000);const cp=require('child_process');const rss=()=>cp.execSync("ps -eo rss,args | grep -- '--type=' | grep -v grep | awk '{t=\"autre\"; if($0~/type=renderer/)t=\"page\"; if($0~/type=gpu/)t=\"gpu\"; s[t]+=$1} END{for(k in s)printf k\" \"int(s[k]/1024)\" Mo  \"}'").toString();
const m=async n=>console.log(n,rss(),await p.evaluate(()=>{const g=__g;return Math.round((performance.memory?.usedJSHeapSize||0)/1e6)+' Mo js, géom '+g.R.info.memory.geometries}));
await p.evaluate(()=>{const g=__g;g.begin?.(false);g.R.setAnimationLoop(null);g.HJ.h=12;g.leger7?.()});await m('début');
await p.evaluate(()=>{const g=__g;g.jump(110);g.setV(7,10,.6,-.05)});await m('saut 110');
await p.evaluate(()=>{const g=__g;for(let i=0;i<260;i++)g.step(.03);for(let i=0;i<4;i++)g.elague.rend(.01)});await m('dessiné');
await p.evaluate(()=>{const g=__g;g.setV(-2,1,0,-.05);for(let i=0;i<160;i++)g.step(.03);for(let i=0;i<4;i++)g.elague.rend(.01)});await m('dedans');
await p.evaluate(()=>{const g=__g;g.ville.pose(60,120,.5);for(let i=0;i<200;i++)g.step(.03);for(let i=0;i<4;i++)g.elague.rend(.01)});await m('ville');
process.exit()
