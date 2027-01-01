/* ================= lot 12 : image (lumière calculée, reflets de la pièce, ombres, grain, relief, sol mouillé ou poussiéreux) ================= */
/* réglages partagés par toutes les matières : lumière rebondie, grain, état du sol, reflet de la pièce */
const VO12=[-7.4,.25,-6.1],VS12=[14.8,2.7,12.2],VD12=[32,6,26],SO12=[-13,-6.2],SS12=[20.5,12.4],SD12=[328,200];
const U12=(()=>{const v=new T.Data3DTexture(new Uint8Array(VD12[0]*VD12[1]*VD12[2]*4).fill(128),...VD12);v.format=T.RGBAFormat;v.type=T.UnsignedByteType;v.minFilter=v.magFilter=T.LinearFilter;v.unpackAlignment=1;v.needsUpdate=true;
 const s=new T.DataTexture(new Uint8Array(SD12[0]*SD12[1]*4),...SD12,T.RGBAFormat);s.minFilter=s.magFilter=T.LinearFilter;s.needsUpdate=true;
 /* grain : rouge = fil du bois, vert = grains du béton, bleu = enduit et carton du placo */const N=256,d=new Uint8Array(N*N*4),L=new Float32Array(65536).map(()=>Math.random()),n2=(x,y,p,q)=>{const X=Math.floor(x),Y=Math.floor(y);let f=x-X,g=y-Y;f=f*f*(3-2*f);g=g*g*(3-2*g);const a=((X%p)+p)%p,b=(a+1)%p,c=(((Y%q)+q)%q)*256,e=((((Y+1)%q)+q)%q)*256;return(L[a+c]*(1-f)+L[b+c]*f)*(1-g)+(L[a+e]*(1-f)+L[b+e]*f)*g};
 for(let y=0;y<N;y++)for(let x=0;x<N;x++){const u=x/N,w=y/N,i=(y*N+x)*4,fi=n2(u*6+n2(u*4,w*4,4,4)*.6,w*96,6,96),f2=n2(u*12,w*200,12,200),po=n2(u*40,w*40,40,40),p2=n2(u*110,w*110,110,110),en=n2(u*28,w*28,28,28),e2=n2(u*200,w*200,200,200);d[i]=255*(.62*fi+.38*f2);d[i+1]=255*Math.min(1,Math.max(0,.5*p2+.5*Math.min(1,po*1.9)));d[i+2]=255*(.55*en+.45*e2);d[i+3]=255}
 const g=new T.DataTexture(d,N,N,T.RGBAFormat);g.wrapS=g.wrapT=T.RepeatWrapping;g.magFilter=T.LinearFilter;g.minFilter=T.LinearMipmapLinearFilter;g.generateMipmaps=true;g.needsUpdate=true;
 return{vol12:{value:v},sol12:{value:s},det12:{value:g},env12:{value:null},bx12:{value:new T.Vector4(0,0,0,0)},ce12:{value:new T.Vector4(0,1.5,0,1)},p12:{value:new T.Vector4(0,0,0,1)}}})();
{const cl=T.UniformsUtils.clone;T.UniformsUtils.clone=s=>{const u=cl(s);if(s===T.ShaderLib.physical.uniforms)Object.assign(u,U12);return u};
 const C=T.ShaderChunk,f2=v=>v.map(x=>x.toFixed(3)).join(),remp=(k,a,b)=>{const q=C[k].split(a);if(q.length<2)console.warn('lot12 : motif absent',k,String(a).slice(0,60));C[k]=q.join(b)};
 /* 1 et 2 : lumière rebondie calculée dans un petit volume, lue une fois par point */
 C.lights_pars_begin=C.lights_pars_begin.replace('#ifdef USE_LIGHT_PROBES\nvec4 gBx',`#if defined(USE_LIGHT_PROBES)&&defined(STANDARD)
uniform highp sampler3D vol12;uniform samplerCube env12;uniform vec4 bx12,ce12;
vec4 V12(vec3 P,vec3 N){if(p12.x<.5)return vec4(1.);return texture(vol12,(P+N*.3-vec3(${f2(VO12)}))/vec3(${f2(VS12)}))*2.;}
#else
#define V12(a,b) vec4(1.)
#endif
#ifdef USE_LIGHT_PROBES
vec4 gBx`);
 remp('lights_pars_begin','float o=(am+q*1.05','vec4 v2=V12(P,N);am*=v2.a;float o=(am+q*1.05');remp('lights_pars_begin','gIn=1.;return vec4(mix(vec3(1.),vec3(1.05,1.,.94),.6)*o,o)','gIn=1.;return vec4(mix(vec3(1.),vec3(1.05,1.,.94),.6)*mix(v2.rgb,vec3(1.),.35)*o,o)');
 /* 5 : les surfaces lisses montrent la vraie pièce, photographiée depuis son milieu */
 remp('lights_pars_begin','return mix(dedans*m,dehors,clamp(w,0.,1.)*.92);}',`vec3 q2=mix(dedans*m,dehors,clamp(w,0.,1.)*.92);
#ifdef STANDARD
if(p12.y>.5&&ro<.5&&dot(abs(gBx-bx12),vec4(1.))<.1){vec3 e=textureLod(env12,h-ce12.xyz,ro*7.).rgb;e=pow(e,vec3(2.2));e=e/max(vec3(.1),1.08-e)*.5*ce12.w;q2=mix(e,q2,smoothstep(.25,.5,ro));}
#endif
return q2;}`);
 /* 4 : ombre nette au pied de l'objet, de plus en plus douce quand l'objet est loin du sol ; les zones sans bord coûtent moins qu'avant */
 {const s=C.shadowmap_pars_fragment,i=s.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )'),j=s.indexOf('#elif defined( SHADOWMAP_TYPE_VSM )');if(i>0&&j>i)C.shadowmap_pars_fragment=s.slice(0,i)+`#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
float sz=shadowCoord.z;vec2 t0=1./shadowMapSize;float b=0.,n=0.,z;
#define B12(x,y) z=unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+vec2(x,y)*t0));if(z<sz){b+=z;n+=1.;}
B12(0.,0.)B12(2.1,.9)B12(-.9,2.1)B12(-2.1,-.9)B12(.9,-2.1)
${CASQUE?'const float NB=5.;':'B12(4.6,-1.7)B12(1.7,4.6)B12(-4.6,1.7)B12(-1.7,-4.6)const float NB=9.;'}
if(n<.5)shadow=1.;else if(n>NB-.5)shadow=0.;else{float h=(sz-b/n)*90.;float q=h<.55?1.:h<1.8?${CASQUE?'1.35':'1.6'}:${CASQUE?'1.9':'2.6'};vec2 tx=t0*q,sp=shadowCoord.xy/tx,sc=floor(sp)+.5,sg=sp-sc,uv=sc*tx;vec2 w0=.5*(.5-sg)*(.5-sg),w1=.75-sg*sg,w2=.5*(.5+sg)*(.5+sg);
shadow=w0.y*(w0.x*texture2DCompare(shadowMap,uv-tx,sz)+w1.x*texture2DCompare(shadowMap,uv+vec2(0.,-tx.y),sz)+w2.x*texture2DCompare(shadowMap,uv+vec2(tx.x,-tx.y),sz))
+w1.y*(w0.x*texture2DCompare(shadowMap,uv+vec2(-tx.x,0.),sz)+w1.x*texture2DCompare(shadowMap,uv,sz)+w2.x*texture2DCompare(shadowMap,uv+vec2(tx.x,0.),sz))
+w2.y*(w0.x*texture2DCompare(shadowMap,uv+vec2(-tx.x,tx.y),sz)+w1.x*texture2DCompare(shadowMap,uv+vec2(0.,tx.y),sz)+w2.x*texture2DCompare(shadowMap,uv+tx,sz));}
`+s.slice(j)}
 /* 11 à 13, 18 : relief près des yeux, grain de très près, images mélangées pour casser la répétition */
 C.common+=`
#if defined(STANDARD)&&defined(USE_MAP)
#define M12(a) (a+r12)
vec2 r12=vec2(0.);
#else
#define M12(a) (a)
#endif
#ifdef STANDARD
uniform sampler2D det12,sol12;uniform vec4 p12;
#endif`;
 for(const k of['map_fragment','roughnessmap_fragment','metalnessmap_fragment','aomap_fragment','normal_fragment_maps'])C[k]=C[k].replace(/texture2D\( (map|roughnessMap|metalnessMap|aoMap|normalMap), (v\w+Uv) \)/g,'texture2D( $1, M12($2) )');
 C.map_fragment=`
#if defined(STANDARD)&&defined(USE_MAP)&&defined(FX_REL)
{float d=length(vViewPosition);if(d<2.6){vec3 a=dFdx(-vViewPosition),c=dFdy(-vViewPosition);vec2 u=dFdx(vMapUv),v=dFdy(vMapUv);vec3 Nn=normalize(cross(a,c)),p=cross(c,Nn),q=cross(Nn,a);float D=dot(a,p);vec3 T1=(p*u.x+q*v.x)/D,B1=(p*u.y+q*v.y)/D;vec3 V1=normalize(vViewPosition);vec2 e=vec2(dot(T1,V1),dot(B1,V1))/max(.35,abs(dot(Nn,V1)));float h=dot(texture2D(map,vMapUv).rgb,vec3(.333));h=dot(texture2D(map,vMapUv+e*(h-.45)*.008).rgb,vec3(.333));r12=e*(h-.45)*.016*(1.-smoothstep(1.3,2.6,d));}}
#endif
`+C.map_fragment+`
#if defined(STANDARD)&&defined(USE_MAP)&&defined(FX_VAR)
{vec2 u=M12(vMapUv);float k=smoothstep(.35,.65,texture2D(det12,u*.11).b*.5+texture2D(det12,u*.037+.3).g*.5);vec4 q=texture2D(map,mat2(.8,.6,-.6,.8)*u*.83+.37);diffuseColor.rgb*=mix(vec3(1.),q.rgb/max(sampledDiffuseColor.rgb,vec3(.02)),k*.8);}
#endif
#if defined(STANDARD)&&defined(USE_MAP)&&(defined(FX_GB)||defined(FX_GC)||defined(FX_GP))
#define FX_GRA
float h12=.5,k12=1.-smoothstep(.35,1.5,length(vViewPosition));if(k12>0.){
#ifdef FX_GB
h12=texture2D(det12,M12(vMapUv)*3.).r;
#elif defined(FX_GC)
h12=texture2D(det12,M12(vMapUv)*9.).g;
#else
h12=texture2D(det12,M12(vMapUv)*11.).b;
#endif
diffuseColor.rgb*=1.+(h12-.5)*k12*${'.34'};}
#endif`;
 C.normal_fragment_maps+=`
#ifdef FX_GRA
if(k12>0.){vec3 a=dFdx(-vViewPosition),c=dFdy(-vViewPosition),p=cross(c,normal),q=cross(normal,a);float D=dot(a,p);normal=normalize(abs(D)*normal-sign(D)*(dFdx(h12)*p+dFdy(h12)*q)*.0011*k12);}
#endif`;
 /* 14 : sol mouillé (sombre et brillant), poussiéreux (clair et mat), rayé */
 C.lights_physical_fragment=`
#ifdef USE_LIGHT_PROBES
if(p12.z>.5){vec3 sP=cameraPosition+(vec4(-vViewPosition,0.)*viewMatrix).xyz;if(sP.y>.17&&sP.y<.37&&inverseTransformDirection(normal,viewMatrix).y>.6){vec4 e=texture2D(sol12,(sP.xz-vec2(${f2(SO12)}))/vec2(${f2(SS12)}));float w=smoothstep(.12,.6,e.r),d=smoothstep(.05,1.,e.g)*(1.-w);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.42*w),vec3(.55,.5,.42)*(.8+.4*texture2D(det12,sP.xz*1.7).b),d*.72);roughnessFactor=mix(mix(roughnessFactor,.07,w),1.,d);diffuseColor.rgb*=1.-.3*e.b;}}
#endif
`+C.lights_physical_fragment;
 /* 10 : réglé pour l'écran du casque : noirs un peu plus profonds, couleurs un peu plus franches */
 if(CASQUE)remp('tonemapping_pars_fragment','c=pow(max(c,vec3(0.)),vec3(1.22));','c=pow(max(c-.004,vec3(0.)),vec3(1.27));');if(CASQUE)remp('tonemapping_pars_fragment','c=l+1.14*(c-l)','c=l+1.2*(c-l)');
 /* 6 : vitre : teinte verte sur la tranche, reflet de la pièce quand on regarde de biais */
 remp('opaque_fragment','diffuseColor.a=a;}','outgoingLight*=mix(vec3(1.),vec3(.86,1.,.93),.5*fr);diffuseColor.a=a;}')}
