(()=>{

const S=6,C=.866,cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-cl(t),3);
const P=(x,y,z=0)=>[((x-y)*C*S).toFixed(1),((x+y)*.5*S-z*S).toFixed(1)];
const pts=a=>a.map(p=>P(...p).join(',')).join(' ');
const poly=(a,f,st='none',sw=.6,ex='')=>`<polygon points="${pts(a)}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${ex}/>`;
const rect=(x,y,w,d,f,z=0,st='none')=>poly([[x,y,z],[x+w,y,z],[x+w,y+d,z],[x,y+d,z]],f,st);
function box(x,y,w,d,h,top,l,r,st='#c4cac6'){if(h<=.02)return'';return poly([[x,y+d,0],[x+w,y+d,0],[x+w,y+d,h],[x,y+d,h]],l,st)+poly([[x+w,y,0],[x+w,y+d,0],[x+w,y+d,h],[x+w,y,h]],r,st)+poly([[x,y,h],[x+w,y,h],[x+w,y+d,h],[x,y+d,h]],top,st)}
function house(x,y,w,d,h,roof){if(h<=.02)return'';const m=y+d/2,rh=h+1.6*h/2.4;return box(x,y,w,d,h,'#f4f1ea','#ebe6dc','#d9d3c6')+poly([[x,y,h],[x+w,y,h],[x+w,m,rh],[x,m,rh]],roof,'#9b6e5b')+poly([[x,m,rh],[x+w,m,rh],[x+w,y+d,h],[x,y+d,h]],roof,'#9b6e5b','.6','style="filter:brightness(.85)"')+poly([[x+w,y,h],[x+w,y+d,h],[x+w,m,rh]],'#e4ded2','#c4cac6')}
function cyl(x,y,r,h,top='#ffffff',g='cg'){if(h<=.02)return'';const[cx,cy]=P(x,y,0).map(Number),[,ty]=P(x,y,h).map(Number),rx=r*S*1.2247,ry=r*S*.7071;return`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#lg-${g})"/><rect x="${cx-rx}" y="${ty}" width="${2*rx}" height="${cy-ty}" fill="url(#lg-${g})"/><ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="${top}" stroke="#c4cac6" stroke-width=".6"/>`}
const boxZ=(x,y,w,d,h,z,top,l,r,st='#c4cac6')=>h<=.02?'':poly([[x,y+d,z],[x+w,y+d,z],[x+w,y+d,z+h],[x,y+d,z+h]],l,st)+poly([[x+w,y,z],[x+w,y+d,z],[x+w,y+d,z+h],[x+w,y,z+h]],r,st)+poly([[x,y,z+h],[x+w,y,z+h],[x+w,y+d,z+h],[x,y+d,z+h]],top,st);
const fL=(x,y,d,u0,u1,z0,z1,c)=>poly([[x+u0,y+d,z0],[x+u1,y+d,z0],[x+u1,y+d,z1],[x+u0,y+d,z1]],c);
const fR=(x,w,y,u0,u1,z0,z1,c)=>poly([[x+w,y+u0,z0],[x+w,y+u1,z0],[x+w,y+u1,z1],[x+w,y+u0,z1]],c);
const SA=.55,SB=.38,SHC='rgba(38,52,46,.2)';
function shBox(x,y,w,d,h){if(h<=.02)return'';const a=h*SA,b=h*SB;return poly([[x,y+d,0],[x,y,0],[x+a,y-b,0],[x+w+a,y-b,0],[x+w+a,y+d-b,0],[x+w,y+d,0]],SHC)}
function shCyl(x,y,r,h){if(h<=.02)return'';const a=h*SA,b=h*SB,[c1x,c1y]=P(x,y).map(Number),[c2x,c2y]=P(x+a,y-b).map(Number),rx=r*S*1.2247,ry=r*S*.7071,an=Math.atan2(c2y-c1y,c2x-c1x)+Math.PI/2,ox=Math.cos(an)*rx,oy=Math.sin(an)*ry;return`<g fill="${SHC}"><ellipse cx="${c2x}" cy="${c2y}" rx="${rx}" ry="${ry}"/><polygon points="${c1x+ox},${c1y+oy} ${c2x+ox},${c2y+oy} ${c2x-ox},${c2y-oy} ${c1x-ox},${c1y-oy}"/></g>`}
function ribs(x,y,r,h,n=9,col='rgba(120,130,125,.35)'){if(h<=.02)return'';const[cx,cy]=P(x,y,0).map(Number),[,ty]=P(x,y,h).map(Number),rx=r*S*1.2247,ry=r*S*.7071;let o='';for(let i=1;i<n;i++){const k=-1+2*i/n,yy=ry*Math.sqrt(1-k*k);o+=`<line x1="${cx+rx*k}" y1="${ty+yy}" x2="${cx+rx*k}" y2="${cy+yy}" stroke="${col}" stroke-width=".7"/>`}for(let j=1;j<4;j++){const yb=cy-(cy-ty)*j/4;o+=`<path d="M${cx-rx} ${yb} A${rx} ${ry} 0 0 0 ${cx+rx} ${yb}" fill="none" stroke="${col}" stroke-width=".6"/>`}return o}
function cone(x,y,r,h,ch,c='#dfe3e6'){if(h<=.02)return'';const[cx,ty]=P(x,y,h).map(Number),[,ay]=P(x,y,h+ch).map(Number),rx=r*S*1.2247,ry=r*S*.7071;return`<path d="M${cx-rx} ${ty} A${rx} ${ry} 0 0 0 ${cx+rx} ${ty} L${cx} ${ay} Z" fill="url(#lg-mg)" stroke="#c4cac6" stroke-width=".6"/>`}
function pole(x,y,h){const[bx,by]=P(x,y,0).map(Number),[tx,ty]=P(x,y,h).map(Number),[ax,ay]=P(x-1.2,y,h-.6).map(Number),[cx2,cy2]=P(x+1.2,y,h-.6).map(Number);return`<ellipse cx="${bx+2}" cy="${by+1}" rx="3" ry="1.2" fill="${SHC}"/><line x1="${bx}" y1="${by}" x2="${tx}" y2="${ty}" stroke="#6d5c48" stroke-width="1.6"/><line x1="${ax}" y1="${ay}" x2="${cx2}" y2="${cy2}" stroke="#6d5c48" stroke-width="1.2"/>`}
function shadow(x,y,rx,ry){const[cx,cy]=P(x,y,0).map(Number);return`<ellipse cx="${cx+rx*.5}" cy="${cy+1}" rx="${rx}" ry="${ry}" fill="rgba(30,50,40,.16)"/>`}
const shd=(c,f)=>'#'+[1,3,5].map(k=>Math.round(Math.min(255,parseInt(c.substr(k,2),16)*f)).toString(16).padStart(2,'0')).join('');
const TC=[['#9ccf7f','#6fa95c','#4a8348','#2f5f36'],['#b4cf7a','#8bae55','#66893f','#45612c'],['#8fc69a','#5f9f72','#3f7d56','#295a3d']];
function treeSh(x,y,hh,rw){const[c1x,c1y]=P(x,y).map(Number),[c2x,c2y]=P(x+hh*SA,y-hh*SB).map(Number);return`<ellipse cx="${(c1x+c2x)/2}" cy="${(c1y+c2y)/2+1}" rx="${Math.hypot(c2x-c1x,c2y-c1y)/2+rw}" ry="${rw*.55}" transform="rotate(${Math.atan2(c2y-c1y,c2x-c1x)*57.3} ${(c1x+c2x)/2} ${(c1y+c2y)/2+1})" fill="rgba(30,48,38,.22)"/>`}
function poplar(x,y,g,t,i){if(g<=0)return'';const[cx,cy]=P(x,y,0).map(Number),h=4.8*g*S,w=.95*S*g,sw=Math.sin(t/900+i*.7)*1.3*g,c=TC[i%3];let o=treeSh(x,y,4.8*g,w)+`<path d="M${cx-1} ${cy} L${cx+sw*.3} ${cy-h*.4} L${cx+1} ${cy} Z" fill="#6a5843"/>`;
 const L=[[.30,1,.22],[.45,.95,.22],[.6,.85,.2],[.74,.68,.17],[.86,.45,.13]];
 L.forEach(([z,k,ry],j)=>{const yy=cy-h*z,xx=cx+sw*z;o+=`<ellipse cx="${xx+w*.12}" cy="${yy+1}" rx="${w*k}" ry="${h*ry}" fill="${c[3]}"/><ellipse cx="${xx}" cy="${yy}" rx="${w*k*.96}" ry="${h*ry*.96}" fill="${c[2]}"/><ellipse cx="${xx-w*k*.25}" cy="${yy-h*ry*.15}" rx="${w*k*.62}" ry="${h*ry*.75}" fill="${c[1]}"/><ellipse cx="${xx-w*k*.45}" cy="${yy-h*ry*.35}" rx="${w*k*.25}" ry="${h*ry*.35}" fill="${c[0]}" opacity=".9"/>`});
 return o}
function roundT(x,y,g,t,i,s=1){if(g<=0)return'';const[cx,cy]=P(x,y,0).map(Number),r=1.7*S*g*s,sw=Math.sin(t/1100+i)*.9*g,c=TC[(i+1)%3];let o=treeSh(x,y,3.6*g*s,r)+`<path d="M${cx-1.6} ${cy} L${cx-.6} ${cy-r*1.3} L${cx-r*.5} ${cy-r*1.7} M${cx+.6} ${cy-r*1.1} L${cx+r*.45} ${cy-r*1.6}" stroke="#6a5843" stroke-width="1.6" fill="none"/><path d="M${cx-1.6} ${cy} L${cx} ${cy-r*1.4} L${cx+1.6} ${cy} Z" fill="#6a5843"/>`;
 const B=[[0,0,1],[-.55,.15,.7],[.55,.2,.72],[-.3,-.45,.68],[.35,-.4,.62],[0,.35,.7]];const cy0=cy-r*1.65;
 B.forEach(([dx,dy,k])=>o+=`<circle cx="${cx+sw+dx*r+r*.08}" cy="${cy0+dy*r+1.2}" r="${r*k}" fill="${c[3]}"/>`);
 B.forEach(([dx,dy,k])=>o+=`<circle cx="${cx+sw+dx*r}" cy="${cy0+dy*r}" r="${r*k*.95}" fill="${c[2]}"/>`);
 B.forEach(([dx,dy,k])=>o+=`<circle cx="${cx+sw+dx*r-r*k*.22}" cy="${cy0+dy*r-r*k*.22}" r="${r*k*.6}" fill="${c[1]}"/>`);
 B.slice(0,4).forEach(([dx,dy,k])=>o+=`<circle cx="${cx+sw+dx*r-r*k*.42}" cy="${cy0+dy*r-r*k*.42}" r="${r*k*.22}" fill="${c[0]}"/>`);
 return o}
function wheel(x,y,z){const[cx,cy]=P(x,y,z).map(Number);return`<ellipse cx="${cx}" cy="${cy}" rx="${.34*S}" ry="${.42*S}" fill="#222"/><ellipse cx="${cx}" cy="${cy}" rx="${.15*S}" ry="${.19*S}" fill="#888"/>`}
function vehicle(x,y,len,dir,col,kind){const w=1.5,fr=dir>0?x+len:x,bk=dir>0?x:x+len,sgn=dir>0?1:-1;let o='';
 const[s1x,s1y]=P(x+.3,y-.2).map(Number),[s2x,s2y]=P(x+len+.6,y-.6).map(Number);o+=`<polygon points="${pts([[x,y+w,0],[x,y,0],[x+.7,y-.5,0],[x+len+.7,y-.5,0],[x+len+.7,y+w-.5,0],[x+len,y+w,0]])}" fill="rgba(20,30,25,.28)"/>`;
 const W=(ax)=>wheel(ax,y+w,.32);
 if(!kind){// auto
  o+=W(x+.65)+W(x+len-.65);
  o+=boxZ(x,y,len,w,.55,.22,col,shd(col,.86),shd(col,.72),shd(col,.6));
  const c0=x+(dir>0?.55:.9),cl2=len-1.45;o+=boxZ(c0,y+.12,cl2,w-.24,.48,.77,shd(col,1.04),'#3b4a56','#2d3a44',shd(col,.6));
  o+=fL(c0,y+.12,w-.24,.25,cl2-.25,.82,1.18,'#5c7384');
  const hx=fr-(dir>0?.05:-.05);o+=`<circle cx="${P(hx,y+w-.25,.55)[0]}" cy="${P(hx,y+w-.25,.55)[1]}" r="1.4" fill="#fff6c8"/><circle cx="${P(bk,y+w-.25,.55)[0]}" cy="${P(bk,y+w-.25,.55)[1]}" r="1.3" fill="#d23a2a"/>`;
 }else{// camión: cabina + carro (astillas si kind==2)
  const cab=1.7,cx0=dir>0?x+len-cab:x,bx0=dir>0?x:x+cab+.15,bl=len-cab-.15;
  o+=W(bx0+.6)+W(bx0+1.5)+W(bx0+bl-.7)+W(dir>0?x+len-.6:x+.6);
  o+=boxZ(x,y+.1,len,w-.2,.2,.3,'#555','#3d3d3d','#333','#333');
  o+=boxZ(cx0,y,cab,w,1.85,.35,col,shd(col,.88),shd(col,.74),shd(col,.6));
  o+=(dir>0?fR(cx0,cab,y,.15,w-.15,1.25,2.0,'#4d6474'):'')+fL(cx0,y,w,.2,cab-.2,1.3,1.95,'#5c7384');
  if(kind==2){o+=boxZ(bx0,y,bl,w,1.5,.5,'#8a6b47','#7c7f80','#6c6f70','#5a5d5e');const[ax,ay]=P(bx0+bl*.5,y+w*.5,2.0).map(Number);o+=`<ellipse cx="${ax}" cy="${ay}" rx="${bl*S*.42}" ry="${w*S*.35}" fill="#a07c52"/><ellipse cx="${ax-3}" cy="${ay-1}" rx="${bl*S*.25}" ry="${w*S*.2}" fill="#b8936a"/>`}
  else{o+=boxZ(bx0,y,bl,w,2.1,.5,'#f6f6f4','#e8eae8','#d6d9d7','#c4cac6')+fL(bx0,y,w,.2,bl-.2,1.1,1.35,col)}
  const hx=fr;o+=`<circle cx="${P(hx,y+w-.25,.7)[0]}" cy="${P(hx,y+w-.25,.7)[1]}" r="1.5" fill="#fff6c8"/>`;
 }
 return o}
// layout (grilla); ruta a lo largo de y=63..70
const A=[6,57],B=[92,57],Cc=[78,6];
const per=[];const lineT=(p,q,n,k,o=0)=>{for(let i=0;i<=n;i++){const t=i/n;per.push({x:p[0]+(q[0]-p[0])*t,y:p[1]+(q[1]-p[1])*t+o,k:k+t})}};
lineT([4,59],[76,3.5],24,0);lineT([80,4],[94,59],16,1);lineT([2,61],[100,61],34,.5);lineT([52,51],[86,51],12,1.2);lineT([12,52],[38,52],9,1.4);
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(7);
const roundTs=[];[[-6,74,1],[2,80,1.2],[10,92,1],[24,90,1.3],[30,76,.9],[58,80,1.1],[66,88,1],[86,78,1.2],[100,86,1],[106,74,.9],[-6,20,1.1],[-4,34,1],[100,6,1.2],[104,30,1],[106,46,1.1],[40,-6,1],[60,-7,1.2],[18,-6,.9]].forEach(([x,y,s])=>roundTs.push({x,y,s}));
for(let i=0;i<10;i++)roundTs.push({x:-8+rnd()*12,y:46+rnd()*14,s:.7+rnd()*.5});
const blot=[];for(let i=0;i<22;i++){let a=rnd(),b=rnd();if(a+b>1){a=1-a;b=1-b}blot.push([A[0]+(Cc[0]-A[0])*a+(B[0]-A[0])*b,A[1]+(Cc[1]-A[1])*a+(B[1]-A[1])*b,6+rnd()*12])}
const bush=[];for(let i=0;i<40;i++){const k=rnd();const e=i%2?[[10,55],[75,6]]:[[80,7],[91,55]];bush.push([e[0][0]+(e[1][0]-e[0][0])*k+(rnd()-.5)*2,e[0][1]+(e[1][1]-e[0][1])*k+(rnd()-.5)*2+1.5,3+rnd()*4])}
const X0=-10,X1=110,Y0=-10,Y1=96;
const tufts=[];for(let i=0;i<260;i++){const x=X0+1+rnd()*(X1-X0-2),y=Y0+1+rnd()*(Y1-Y0-2);if(y>61.5&&y<71.5)continue;if(x>34&&x<66&&y>18&&y<51)continue;const k=rnd();tufts.push([x,y,k,k<.06?'#f2d34f':k<.12?'#ffffff':['#6f9c55','#86b169','#5c8a49'][i%3]])}
const houses=[[0,74,5,4,2.4,'#c9826a'],[7,77,4,4,2.2,'#b8735c'],[14,84,6,4,2.6,'#c9826a'],[2,86,4,5,2.2,'#a86b58'],[20,75,5,3.5,2.2,'#b8735c'],[80,84,5,4,2.4,'#c9826a'],[92,80,4,4,2.2,'#a86b58']];
const gsilos=[[38,79],[43,79],[48,79],[38,85],[43,85],[48,85]];
const fields=[[-8,-8,38,46,'#cfe0bf',0],[30,-8,48,12,'#dde8c9',1],[94,-8,16,66,'#c9dcb6',1],[-8,40,13,18,'#d8e5c6',0],[56,72,26,22,'#d9e2c4',1],[96,72,14,22,'#cddfba',0]];
const route=[[43,72],[43,61],[43,50],[38.5,47]];
const svg=document.getElementById('lg-isvg');
const defs=`<defs><linearGradient id="lg-cg" x1="0" x2="1"><stop offset="0" stop-color="#e4e8e5"/><stop offset=".55" stop-color="#fbfcfb"/><stop offset="1" stop-color="#cdd3cf"/></linearGradient><linearGradient id="lg-mg" x1="0" x2="1"><stop offset="0" stop-color="#d7dbd8"/><stop offset=".55" stop-color="#eef0ee"/><stop offset="1" stop-color="#bfc5c1"/></linearGradient><linearGradient id="lg-tg" x1="0" x2="1"><stop offset="0" stop-color="#8cc47c"/><stop offset="1" stop-color="#4f8f55"/></linearGradient><radialGradient id="lg-rg" cx=".35" cy=".35"><stop offset="0" stop-color="#9fcf86"/><stop offset="1" stop-color="#5a9a5a"/></radialGradient><radialGradient id="lg-rg1" cx=".35" cy=".35"><stop offset="0" stop-color="#b6cf7c"/><stop offset="1" stop-color="#6f8f45"/></radialGradient><radialGradient id="lg-rg2" cx=".35" cy=".35"><stop offset="0" stop-color="#87c08f"/><stop offset="1" stop-color="#3f7c56"/></radialGradient><linearGradient id="lg-tg1" x1="0" x2="1"><stop offset="0" stop-color="#9ccc7a"/><stop offset="1" stop-color="#5b8f45"/></linearGradient><linearGradient id="lg-tg2" x1="0" x2="1"><stop offset="0" stop-color="#7cb98a"/><stop offset="1" stop-color="#3e7a52"/></linearGradient><filter id="lg-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .18  0 0 0 0 .24  0 0 0 0 .14  1.8 0 0 0 -.75"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="lg-patch" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .7  0 0 0 0 .4  2.2 0 0 0 -1"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="lg-soil" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .17  0 0 0 0 .1  2 0 0 0 -.8"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="lg-bl"><feGaussianBlur stdDeviation="18"/></filter><filter id="lg-gw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="lg-sm"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="lg-slab"><polygon points="${pts([[X0,Y0,0],[X1,Y0,0],[X1,Y1,0],[X0,Y1,0]])}"/></clipPath><radialGradient id="lg-cs"><stop offset="0" stop-color="#1c3328" stop-opacity=".16"/><stop offset="1" stop-color="#1c3328" stop-opacity="0"/></radialGradient></defs>`;
const txt=[['Terreno','El lote junto a la ruta, entre potreros, viviendas y silos vecinos.'],['Cortina vegetal','Hileras de álamos y cerco que bordean el perímetro.'],['Planta','Edificios, silo, estanques y patio de maniobras.'],['Acceso','Recorrido de camiones desde la ruta hasta la planta.']];
let gb,gd,bkey='';
function draw(p,t){
 if(!gb){svg.innerHTML=defs+'<g id="lg-gb"></g><g id="lg-gd"></g>';gb=svg.querySelector('#lg-gb');gd=svg.querySelector('#lg-gd')}
 const e1=ease(p*4),e2=cl(p*4-1),e3=cl(p*4-2),e4=cl(p*4-3),g1=ease(p*4*1.3-.3);
 let h='';
 const key=[e1,g1,cl(e3*3)].map(v=>v.toFixed(3)).join();const doBase=key!==bkey;bkey=key;
 if(doBase){
 // losa con estratos de suelo
 const T=9*e1,L=[[0,'#9cc28a',1.2],[1.2,'#b99a72',5],[6.2,'#9a7b5a',T]];
 h+=`<g opacity="${cl(e1*1.5)}" transform="translate(0,${(1-e1)*60})">`;
 L.forEach(([a,c,b])=>{const z0=-a,z1=-Math.min(T,a+b);if(z1>=z0)return;h+=poly([[X0,Y1,z0],[X1,Y1,z0],[X1,Y1,z1],[X0,Y1,z1]],c)+poly([[X1,Y0,z0],[X1,Y1,z0],[X1,Y1,z1],[X1,Y0,z1]],c,'none',0,'style="filter:brightness(.88)"')});
 for(let i=0;i<14;i++){const x=X0+8+i*8.3,z=-2-((i*37)%5);h+=`<circle cx="${P(x,Y1,z)[0]}" cy="${P(x,Y1,z)[1]}" r="${1.2+(i%3)*.6}" fill="#7d6448" opacity=".5"/>`}
 h+=rect(X0,Y0,X1-X0,Y1-Y0,'#e6eedc','0','#cfd9c4');
 // potreros con surcos
 fields.forEach(([x,y,w,d,c,o],i)=>{const g=ease(g1*1.4-i*.08);if(g<=0)return;h+=`<g opacity="${g}">`+rect(x,y,w,d,c);const n=Math.floor((o?w:d)/2.2);for(let j=1;j<n;j++){const a=o?[[x+j*2.2,y,0],[x+j*2.2,y+d,0]]:[[x,y+j*2.2,0],[x+w,y+j*2.2,0]];h+=`<polyline points="${pts(a)}" stroke="#ffffff" stroke-opacity=".55" stroke-width=".8" fill="none"/>`}h+='</g>'});
 // lote
 h+=poly([[...A,0],[...Cc,0],[...B,0]],'#eaf1e3','#cbd9c6');
 blot.forEach(([x,y,rx])=>h+=`<ellipse cx="${P(x,y)[0]}" cy="${P(x,y)[1]}" rx="${rx}" ry="${rx*.4}" fill="#d9e8cc" opacity=".8"/>`);
 // ruta + bermas
 h+=rect(X0,62,X1-X0,1,'#e8e2d2')+rect(X0,63,X1-X0,7,'#c4c9cd')+rect(X0,70,X1-X0,1,'#e8e2d2');
 h+=`<polyline points="${pts([[X0,66.5,0],[X1,66.5,0]])}" stroke="#fff" stroke-width="1.5" stroke-dasharray="10 9" fill="none"/>`;
 h+=`<polyline points="${pts([[X0,63.4,0],[X1,63.4,0]])}" stroke="#fff" stroke-width=".8" fill="none"/><polyline points="${pts([[X0,69.6,0],[X1,69.6,0]])}" stroke="#fff" stroke-width=".8" fill="none"/>`;
 // tierra del otro lado
 h+=poly([[-6,72,0],[32,72,0],[32,94,0],[-6,94,0]],'#ece4d2')+poly([[34,74,0],[54,74,0],[54,92,0],[34,92,0]],'#e3dccb');
 // caminos interiores (acceso y patio)
 const e3a=cl(e3*3);if(e3a>0){h+=`<g opacity="${e3a}">`+poly([[40,62,0],[46,62,0],[46,50,0],[64,50,0],[64,44,0],[42,44,0],[42,26,0],[36,26,0],[36,50,0],[40,50,0]],'#c3c8cb','#b0b6b9')+'</g>'}
 // pasto y flores
 if(g1>.3){h+=`<g opacity="${cl((g1-.3)*2)}">`;tufts.forEach(([x,y,k,c])=>{const[cx,cy]=P(x,y).map(Number);if(k<.12){h+=`<circle cx="${cx}" cy="${cy-1}" r="1.1" fill="${c}"/>`;return}const q=2.5+k*3;h+=`<path d="M${cx-2} ${cy} q.5 ${-q} -1.5 ${-q-1.5} M${cx} ${cy} q0 ${-q-1} .5 ${-q-2.5} M${cx+2} ${cy} q-.4 ${-q} 1.6 ${-q-1}" stroke="${c}" stroke-width=".9" fill="none" stroke-linecap="round"/>`});h+='</g>'}
 // texturas
 h+=`<polygon points="${pts([[X0,Y0,0],[X1,Y0,0],[X1,Y1,0],[X0,Y1,0]])}" fill="#000" filter="url(#lg-patch)" opacity=".45"/>`;
 h+=`<polygon points="${pts([[X0,Y0,0],[X1,Y0,0],[X1,Y1,0],[X0,Y1,0]])}" fill="#000" filter="url(#lg-grain)" opacity=".32"/>`;
 h+=`<polygon points="${pts([[X0,Y1,0],[X1,Y1,0],[X1,Y1,-T],[X0,Y1,-T]])}" fill="#000" filter="url(#lg-soil)" opacity=".7"/><polygon points="${pts([[X1,Y0,0],[X1,Y1,0],[X1,Y1,-T],[X1,Y0,-T]])}" fill="#000" filter="url(#lg-soil)" opacity=".8"/>`;
 h+=`<polygon points="${pts([[X0,Y1,0],[X1,Y1,0],[X1,Y1,-1.3],[X0,Y1,-1.3]])}" fill="#7fae6c" opacity=".6"/><polygon points="${pts([[X1,Y0,0],[X1,Y1,0],[X1,Y1,-1.3],[X1,Y0,-1.3]])}" fill="#6f9c5e" opacity=".6"/>`;
 h+='</g>';
 const sh=P(50,43,-14).map(Number);gb.innerHTML=`<ellipse cx="${sh[0]}" cy="${sh[1]+60}" rx="560" ry="120" fill="rgba(30,40,35,${.35*e1})" filter="url(#lg-bl)"/>`+h;
 }
 h='';
 const items=[],shs=[];
 // entorno
 roundTs.forEach((r,i)=>items.push({d:r.x+r.y,s:roundT(r.x,r.y,ease(g1*1.5-.3-(i%6)*.05),t,i,r.s)}));
 houses.forEach(([x,y,w,d,hh,c],i)=>{const H=hh*ease(g1*1.6-.4-i*.05);shs.push(shBox(x,y,w,d,H*1.3));let o=house(x,y,w,d,H,c);if(H>1)o+=fL(x,y,d,w*.6,w*.6+.9,0,H*.7,'#8a6a55')+fL(x,y,d,w*.15,w*.15+1,H*.4,H*.75,'#8fa3ae')+fR(x,w,y,d*.3,d*.3+1,H*.4,H*.75,'#8fa3ae');items.push({d:x+y+w,s:o})});
 gsilos.forEach(([x,y],i)=>{const H=6.5*ease(g1*1.6-.5-i*.04);shs.push(shCyl(x,y,2.2,H));items.push({d:x+y,s:cyl(x,y,2.2,H,'#e9ecef','mg')+ribs(x,y,2.2,H,10)+cone(x,y,2.2,H,1.6*H/6.5)})});
 if(g1>0){for(let i=0;i<9;i++){const x=-6+i*14;items.push({d:x+71.5,s:pole(x,71.5,7.5*ease(g1*1.6-.5))})}const ph=7.5*ease(g1*1.6-.5);if(ph>1){let w='';for(let i=0;i<8;i++){const[ax,ay]=P(-6+i*14,71.5,ph-.6).map(Number),[bx,by]=P(-6+(i+1)*14,71.5,ph-.6).map(Number);for(const o of[-5,5])w+=`<path d="M${ax+o} ${ay} Q${(ax+bx)/2+o} ${(ay+by)/2+9} ${bx+o} ${by}" fill="none" stroke="#4b4f4d" stroke-width=".6" opacity=".7"/>`}items.push({d:999,s:w})}}
 bush.forEach(([x,y,z],i)=>{const g=ease(e2*2-.4);if(g<=0||(x>40&&x<72&&y<34&&y>8))return;const[cx,cy]=P(x,y).map(Number);items.push({d:x+y,s:`<ellipse cx="${cx}" cy="${cy-2*g}" rx="${z*g}" ry="${z*.65*g}" fill="${['#7fae6a','#6c9c5b','#93bb74'][i%3]}"/>`})});
 // cerco
 if(e2>0){const fp=[[8,56],[76,5],[90,56],[8,56]];let s='';for(let i=0;i<3;i++){const a=fp[i],b=fp[i+1],k=cl(e2*1.6-i*.25);if(k<=0)continue;const e=[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k];const n=Math.floor(Math.hypot(e[0]-a[0],e[1]-a[1])/3);for(let j=0;j<=n;j++){const u=j/Math.max(n,1),px=a[0]+(e[0]-a[0])*u,py=a[1]+(e[1]-a[1])*u;s+=`<polyline points="${pts([[px,py,0],[px,py,1]])}" stroke="#6b6255" stroke-width="1"/>`}s+=`<polyline points="${pts([[...a,.8],[...e,.8]])}" stroke="#5d6b64" stroke-width="1" fill="none"/>`}h+=s}
 per.forEach((q,i)=>items.push({d:q.x+q.y,s:poplar(q.x,q.y,ease(e2*2.4-q.k*.6),t,i)}));
 // planta (distribución según vista aérea)
 const r=k=>ease(e3*2.2-k);
 {const H=7*r(0);shs.push(shBox(42,26,13,8,H));let b=box(42,26,13,8,H,'#ffffff','#eef0ee','#dfe3e0');if(H>1){for(let i=0;i<6;i++)b+=fL(42,26,8,1+i*2,2.1+i*2,H*.55,H*.75,'#8fa3ae');b+=fR(42,13,26,1.2,3.6,0,H*.5,'#cfd5d9')+fR(42,13,26,4.6,7,0,H*.5,'#cfd5d9');for(let i=1;i<6;i++){b+=`<polyline points="${pts([[55,27.2,H*.5*i/6],[55,29.6,H*.5*i/6]])}" stroke="#b5bcc0" stroke-width=".5"/><polyline points="${pts([[55,30.6,H*.5*i/6],[55,33,H*.5*i/6]])}" stroke="#b5bcc0" stroke-width=".5"/>`}b+=`<polygon points="${pts([[42.3,26.3,H],[54.7,26.3,H],[54.7,33.7,H],[42.3,33.7,H]])}" fill="none" stroke="#d5dad7" stroke-width="1.4"/>`+boxZ(45,28,2,2,.9,H,'#f2f4f3','#dfe3e1','#cfd4d1')+boxZ(48,28,2,2,.9,H,'#f2f4f3','#dfe3e1','#cfd4d1')+boxZ(51,29,1.5,3,.6,H,'#f2f4f3','#dfe3e1','#cfd4d1')}items.push({d:42+26+3,s:b})}
 {const H=4.5*r(.2);shs.push(shBox(42,35,8,6,H));let b=box(42,35,8,6,H,'#ffffff','#eef0ee','#dfe3e0');if(H>1){for(let i=0;i<3;i++)b+=fL(42,35,6,1+i*2.4,2.4+i*2.4,H*.5,H*.75,'#8fa3ae');b+=fR(42,8,35,1.5,4,0,H*.62,'#cfd5d9')}items.push({d:42+35+3,s:b})}
 shs.push(shBox(57,20,7,5,3.4*r(.3)));items.push({d:57+20,s:box(57,20,7,5,3.4*r(.3),'#a9d6dd','#c7e6ea','#93c3cb')+(r(.3)>.5?fL(57,20,5,1,3,0,2.2,'#7fb3bd')+fR(57,7,20,1,4,1.6,2.6,'#86b9c2'):'')});
 // estructura caldera (marco)
 const fh=10*r(.35);shs.push(shBox(56,26,8,9,fh*.85));if(fh>0){let s=box(56,26,8,9,.4,'#d3d8d5','#c9cfcb','#bfc5c1');for(const[x,y]of[[56,26],[64,26],[56,35],[64,35]])s+=`<polyline points="${pts([[x,y,0],[x,y,fh]])}" stroke="#6b7671" stroke-width="1.6"/>`;for(const z of[fh*.5,fh])s+=`<polygon points="${pts([[56,26,z],[64,26,z],[64,35,z],[56,35,z]])}" fill="none" stroke="#6b7671" stroke-width="1.2"/>`;s+=box(58,28,4,4,fh*.8,'#8d9893','#a1aba6','#7d8883');items.push({d:60+30,s})}
 shs.push(shCyl(61,29,.8,18*r(.5)));items.push({d:61+29,s:cyl(61,29,.8,18*r(.5),'#e9ecea')+(r(.5)>.9?`<ellipse cx="${P(61,29,18)[0]}" cy="${P(61,29,18)[1]}" rx="5" ry="2.8" fill="#55605b"/>`:'')});
 {const H=8.5*r(.4);shs.push(shCyl(52.5,40,3.3,H));let o=cyl(52.5,40,3.3,H)+ribs(52.5,40,3.3,H,12)+cone(52.5,40,3.3,H,1.6*r(.4),'#eee');if(H>1){const[lx,ly]=P(53.3,43.2,0).map(Number),[,lt]=P(53.3,43.2,H).map(Number);o+=`<line x1="${lx}" y1="${ly}" x2="${lx}" y2="${lt}" stroke="#8a948f" stroke-width="1.6" stroke-dasharray="1 1.2"/>`}items.push({d:52.5+40,s:o})}
 [[57.5,40.5],[60,40.5],[62.5,40.5]].forEach(([x,y],i)=>{const H=6*r(.5+i*.06);shs.push(shCyl(x,y,1.1,H));items.push({d:x+y,s:cyl(x,y,1.1,H)+ribs(x,y,1.1,H,5)+cone(x,y,1.1,H,.9*r(.5))})});
 // patio eléctrico
 if(r(.7)>0){const k=r(.7);items.push({d:66+42,s:box(65,40,6,6,.25,'#dfe3e0','#d0d6d2','#c8cec9')+box(66,41,1.6,1.6,2.2*k,'#f0f2f0','#e3e7e4','#cdd3cf')+box(68.5,41,1.6,1.6,2.2*k,'#f0f2f0','#e3e7e4','#cdd3cf')+box(66,43.8,4,1.6,1.4*k,'#f0f2f0','#e3e7e4','#cdd3cf')})}
 // camiones estacionados en patio
 if(r(.8)>0){items.push({d:37+30,s:vehicle(36.5,30,6,1,'#2f6f8f',2)});items.push({d:37+38,s:vehicle(36.5,37,6,1,'#c0392b',2)})}
 // autos en la ruta
 if(e1>.6){const cars=[[0,64.2,'#c8432b',0],[.37,64.2,'#2f6f8f',2],[.7,64.2,'#9aa5ad',0],[.15,67.6,'#e6e6e2',0],[.55,67.6,'#3d7a4f',1],[.85,67.6,'#1f2b36',0]];cars.forEach(([o,y,c,tr],i)=>{const dir=y<66?1:-1,len=tr?7:3,u=((t/(tr?26000:16000))+o)%1,x=dir>0?X0+u*(X1-X0-len):X1-len-u*(X1-X0-len);items.push({d:x+y,s:`<g opacity="${cl((e1-.6)*3)}">`+vehicle(x,y,len,dir,c,tr)+'</g>'})})}
 h+=shs.join('');items.sort((a,b)=>a.d-b.d);h+=items.map(i=>i.s).join('');
 // vapor
 if(e3>.75){const[cx,cy]=P(61,29,18).map(Number);for(let i=0;i<8;i++){const k=((t/5200)+i/8)%1;h+=`<circle cx="${cx+k*45}" cy="${cy-k*95}" r="${4+k*24}" fill="url(#lg-sm)" opacity="${(1-k)*.85*cl((e3-.75)*4)}"/>`}}
 // sombras de nubes
 h+='<g clip-path="url(#lg-slab)">';for(let i=0;i<3;i++){const u=((t/48000)+i/3)%1,x=X0-20+u*150,y=10+i*28;const[cx,cy]=P(x,y).map(Number);h+=`<ellipse cx="${cx}" cy="${cy}" rx="150" ry="60" fill="url(#lg-cs)" opacity="${e1}"/>`}h+='</g>';
 // aves
 if(e1>.8){for(let i=0;i<4;i++){const u=((t/22000)+i*.06)%1;const x=-150+u*900+i*14,y=-60+i*9-u*40+Math.sin(t/400+i)*3,f=Math.sin(t/120+i)*3;h+=`<path d="M${x-5} ${y} q2.5 ${-3-f} 5 0 q2.5 ${-3-f} 5 0" fill="none" stroke="#3b4a43" stroke-width="1.1"/>`}}
 // recorrido luminoso + camión
 if(e4>0){const rp=route.map(q=>P(q[0],q[1],0).map(Number));let Lt=0;const seg=[];for(let i=1;i<rp.length;i++){const l=Math.hypot(rp[i][0]-rp[i-1][0],rp[i][1]-rp[i-1][1]);seg.push(l);Lt+=l}
  const dl=Lt*ease(e4*1.6),line=rp.map(q=>q.join(',')).join(' ');h+=`<polyline points="${line}" fill="none" stroke="#5f9cc2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" filter="url(#lg-gw)" stroke-dasharray="${dl} ${Lt}"/>`;
  h+=`<polyline points="${line}" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="6 14" stroke-dashoffset="${-t/40}" opacity="${cl(e4*3-1)}"/>`;
  let k=((t/6000)%1)*Lt;let i=0;while(i<seg.length-1&&k>seg[i]){k-=seg[i];i++}const tt=cl(k/seg[i]),px=rp[i][0]+(rp[i+1][0]-rp[i][0])*tt,py=rp[i][1]+(rp[i+1][1]-rp[i][1])*tt;
  h+=`<g opacity="${cl(e4*3-1)}"><circle cx="${px}" cy="${py}" r="9" fill="#5f9cc2" opacity=".35"/><circle cx="${px}" cy="${py}" r="4" fill="#fff" stroke="#2F5D7C" stroke-width="1.5"/></g>`;
  const lab=(x,y,z,s,o)=>{const[cx,cy]=P(x,y,z).map(Number);const w=s.length*7.6+16;return`<g opacity="${o}"><line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy-34}" stroke="#2F5D7C"/><rect class="lblbg" x="${cx-w/2}" y="${cy-56}" width="${w}" height="22" rx="11"/><text class="lglbl" x="${cx}" y="${cy-41}" text-anchor="middle">${s}</text></g>`};
  const lo=cl(e4*2.5-.8);h+=lab(43,64,0,'Acceso',lo)+lab(47,28,7,'Planta',lo)+lab(78,5,5,'Cortina vegetal',lo)+lab(52.5,40,8.5,'Silo',lo)+lab(61,29,18,'Chimenea',lo)+lab(43,82,6.5,'Silos vecinos',lo);
 }
 gd.innerHTML=h;
}
const iso=document.getElementById('lg-iso'),ih=document.getElementById('lg-ih'),ip=document.getElementById('lg-ip'),inn=document.getElementById('lg-in'),bars=[...document.querySelectorAll('#lg-ist b')];
let ip0=-1;
function isoP(){const r=iso.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))}
// noche
const noche=document.getElementById('lg-noche'),lote=document.getElementById('lg-lote'),ncam=document.getElementById('lg-ncam'),nimg=document.getElementById('lg-nimg'),ngr=document.getElementById('lg-ngr'),luces=document.getElementById('lg-luces'),labs=[...document.querySelectorAll('#lg-gloria .nlbls div')];
const LL=lote.getTotalLength();lote.style.strokeDasharray=LL;
let lh='';[[468,178],[478,170],[490,186],[500,176],[512,190],[458,190],[445,215],[438,232]].forEach(([x,y],i)=>lh+=`<circle class="lz" cx="${x}" cy="${y}" r="3" fill="#ffe7a8" filter="url(#lg-gl)" style="opacity:0"/>`);luces.innerHTML=lh;const lzs=[...luces.children];
const ov=document.getElementById('lg-ov');let lastCard=null;
window.lgOpen=c=>{lastCard=c;ov.hidden=false;ov.scrollTop=0;document.body.classList.add('lg-open');document.getElementById('lg-x').focus()};
const lgClose=()=>{ov.hidden=true;document.body.classList.remove('lg-open');lastCard&&lastCard.focus()};
document.getElementById('lg-x').onclick=lgClose;document.getElementById('lg-back').onclick=lgClose;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden&&!document.querySelector('dialog[open]'))lgClose()});
document.getElementById('lg-galb').onclick=()=>{if(lastCard){window.lgSkip=true;lastCard.click()}};
const RM=matchMedia('(prefers-reduced-motion: reduce)');let lastT=0;
function frame(t){
 if(ov.hidden||t-lastT<32){requestAnimationFrame(frame);return}lastT=t;if(RM.matches)t=0;
 const ir=iso.getBoundingClientRect(),nr0=noche.getBoundingClientRect();if((ir.bottom<0||ir.top>innerHeight)&&(nr0.bottom<0||nr0.top>innerHeight)){requestAnimationFrame(frame);return}
 const p=isoP();if(!(ir.bottom<0||ir.top>innerHeight))draw(p,t);const st=Math.min(3,Math.floor(p*4));
 if(st!==ip0){ip0=st;ih.textContent=txt[st][0];ip.textContent=txt[st][1];inn.textContent='0'+(st+1)+' / 04'}
 bars.forEach((b,i)=>b.style.transform=`scaleX(${cl(p*4-i)})`);
 const r=noche.getBoundingClientRect(),q=cl(-r.top/(r.height-innerHeight));
 const n=ease(q*2.2);nimg.style.filter=`brightness(${1-n*.62}) saturate(${1-n*.5}) hue-rotate(${n*-12}deg)`;ngr.style.opacity=n;
 ncam.style.transform=`scale(${1.3+q*.45}) rotate(${q*1.5}deg)`;
 lote.style.strokeDashoffset=LL*(1-ease(q*2.4-.6));
 lzs.forEach((c,i)=>c.style.opacity=cl(q*3-1.2-i*.06)*(.75+.25*Math.sin(t/300+i)));
 labs.forEach((d,i)=>d.classList.toggle('lgon',q>.5+i*.1));
 requestAnimationFrame(frame)}
requestAnimationFrame(frame);
// antes/después
const ba=document.getElementById('lg-ba');let user=false;const set=x=>ba.style.setProperty('--x',cl(x,0,100)+'%');
const mv=e=>{const r=ba.getBoundingClientRect();set((e.clientX-r.left)/r.width*100)};
ba.addEventListener('pointerdown',e=>{user=true;mv(e);ba.setPointerCapture(e.pointerId)});
ba.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='mouse'){user=true;mv(e)}});
(function auto(t){if(!user)set(50+42*Math.sin(t/1800));requestAnimationFrame(auto)})(0);

})();
