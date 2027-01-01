p='/home/claude/chantier-vr/atelier/chantier.html'
s=open(p).read()
def r(a,b,n=1):
    global s
    c=s.count(a); assert c==n,(c,a[:110]); s=s.replace(a,b)
r("/* stockage d'origine : la page","""/* changer de chantier sans sortir du casque : on note les écoutes de la page et les objets de la carte graphique pour tout rendre ensuite */
if(!window.__ae8){const ae=window.__ae8=EventTarget.prototype.addEventListener,L=window.__ev8=[];EventTarget.prototype.addEventListener=function(...a){const q=this||window;if(q===window||q===document||q.id=='c'||window.XRSession&&q instanceof XRSession)L.push([q,a]);return ae.apply(q,a)};window.__dom8=[...document.body.children].filter(e=>e.id!='c'&&e.tagName!='SCRIPT').map(e=>e.outerHTML).join('');const gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(...a){const g=gc.apply(this,a);if(g&&this.id=='c'&&!window.__gl8&&g.createVertexArray){const S=window.__gl8={g,L:{}};for(const n of['Texture','Buffer','Framebuffer','Renderbuffer','VertexArray','Program','Shader','Sampler']){const q=S.L[n]=new Set(),c=g['create'+n].bind(g),d=g['delete'+n].bind(g);g['create'+n]=(...b)=>{const o=c(...b);q.add(o);return o};g['delete'+n]=o=>{q.delete(o);d(o)}}}return g}}
/* stockage d'origine : la page""")
i=s.index("/* ---------- visite de la maison avant");s=s[:i]+"""/* ---------- recommencer la page sur place : autre maison, visite ; la séance du casque reste ouverte ---------- */
let enR8=0;const relance8=async()=>{if(enR8)return;enR8=1;const s=R.xr.getSession?.()||null;warn('En route…');if(s){const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle='#14202c';x.fillRect(0,0,1024,256);x.fillStyle='#ffb070';x.font='800 110px Overpass,sans-serif';x.textAlign='center';x.fillText('En route…',512,165);const o=new T.Mesh(new T.PlaneGeometry(1.6,.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),depthTest:false,toneMapped:false}));o.renderOrder=99;o.position.set(0,0,-1.8);cam.add(o)}
 await new Promise(r=>setTimeout(r,450));try{R.setAnimationLoop(null);try{ac?.close()}catch{}for(const[q,a]of window.__ev8.splice(0))q.removeEventListener(...a);document.exitPointerLock?.();R.setRenderTarget(null);R.resetState();R.dispose();const S=window.__gl8;if(S)for(const n in S.L){for(const o of[...S.L[n]])S.g['delete'+n](o);S.L[n].clear()}
  for(const e of[...document.body.children])if(e.id!='c'&&e.tagName!='SCRIPT')e.remove();document.querySelector('#c').insertAdjacentHTML('afterend',window.__dom8);const q=[...document.scripts].find(e=>e.textContent.includes('window.__ae8')).textContent,tr=[...document.scripts].find(e=>/three/.test(e.src)).src;document.querySelectorAll('.re8').forEach(e=>e.remove());window.__r9={s};window.__g=null;delete window.__THREE__;scene.clear();
  await new Promise((a,b)=>{const e=document.createElement('script');e.className='re8';e.src=tr;e.onload=a;e.onerror=b;document.body.append(e)});const e=document.createElement('script');e.className='re8';e.textContent=q;document.body.append(e)}catch(e){console.warn('sur place',e.message);location.reload()}};
"""+s[i:]
r("begin(false);await R.xr.setSession(s);taille.neuf();","begin(false);await dansXR(s)}catch(e){vrMsg(e)}}\nasync function dansXR(s){{await R.xr.setSession(s);taille.neuf();")
r(".catch(()=>{})}catch{}cam.rotation.set(0,0,0)}catch(e){vrMsg(e)}}",".catch(()=>{})}catch{}cam.rotation.set(0,0,0)}}")
# appels
r("sessionStorage.setItem('arrive8','1')}catch{}try{await R.xr.getSession()?.end()}catch{}setTimeout(()=>location.reload(),350)};","sessionStorage.setItem('arrive8','1')}catch{}relance8()};")
r("const relance=async n=>{if(n==null)efface();","const relance=async n=>{if(n==null)efface();",1)
r("localStorage.removeItem('grande3-murs')}catch{}try{await R.xr.getSession()?.end()}catch{}location.reload()};","localStorage.removeItem('grande3-murs')}catch{}try{sessionStorage.setItem('arrive8','1')}catch{}ville.E8.moi={m:MAISON,x:0,z:0,a:0,v:0};relance8()};")
# reprise
i=s.rindex("})().catch(e=>{console.error(e);");s=s[:i]+"if(window.__r9){const s=window.__r9.s;window.__r9=null;begin(false);if(s)try{await dansXR(s);const e=new Event('inputsourceschange');e.added=[...s.inputSources];e.removed=[];s.dispatchEvent(e)}catch(e){console.warn(e.message);location.reload()}}\n"+s[i:]
r("})().catch(e=>{console.error(e);","})().catch(e=>{console.error(e);if(window.__r9){window.__r9=null;return location.reload()}")
open(p,'w').write(s);print('ok5')
