(()=>{
const ov=document.getElementById('pn-ov');let lastCard=null;
window.pnOpen=c=>{lastCard=c;ov.hidden=false;ov.scrollTop=0;document.body.classList.add('lg-open');document.getElementById('pn-x').focus()};
const pnClose=()=>{ov.hidden=true;document.body.classList.remove('lg-open');lastCard&&lastCard.focus()};
document.getElementById('pn-x').onclick=pnClose;document.getElementById('pn-back').onclick=pnClose;
addEventListener('keydown',e=>{if(e.key==='Escape'&&!ov.hidden&&!document.querySelector('dialog[open]'))pnClose()});
document.getElementById('pn-galb').onclick=()=>{if(lastCard){window.lgSkip=true;lastCard.click()}};


const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=t=>1-Math.pow(1-cl(t),3);
// proyección calcada de la lámina A.02.2 (px de la lámina, metros en planta)
const OX=1055,OY=250,EX=[2.1181,.6619],EY=[-1.7630,.8382],KZ=1.5,S=2.2,RX=2.756,RY=1.068,DET=EX[0]*EY[1]-EY[0]*EX[1];
const P=(x,y,z=0)=>[(OX+x*EX[0]+y*EY[0]).toFixed(1),(OY+x*EX[1]+y*EY[1]-z*KZ).toFixed(1)];
const inv=(px,py)=>{const dx=px-OX,dy=py-OY;return[(dx*EY[1]-EY[0]*dy)/DET,(EX[0]*dy-EX[1]*dx)/DET]};
const pts=a=>a.map(p=>P(...p).join(',')).join(' ');
const spts=a=>a.map(p=>p.join(',')).join(' ');
const poly=(a,f,st='none',sw=.6,ex='')=>`<polygon points="${pts(a)}" fill="${f}" stroke="${st}" stroke-width="${sw}" ${ex}/>`;
const spoly=(a,f,ex='')=>`<polygon points="${spts(a)}" fill="${f}" ${ex}/>`;
const SA=.55,SB=.38,SHC='rgba(28,38,32,.32)';
const shd=(c,f)=>'#'+[1,3,5].map(k=>Math.round(Math.min(255,parseInt(c.substr(k,2),16)*f)).toString(16).padStart(2,'0')).join('');
function hull(p){p=p.slice().sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const lo=[],up=[];for(const q of p){while(lo.length>1&&cr(lo[lo.length-2],lo[lo.length-1],q)<=0)lo.pop();lo.push(q)}for(const q of p.slice().reverse()){while(up.length>1&&cr(up[up.length-2],up[up.length-1],q)<=0)up.pop();up.push(q)}return lo.slice(0,-1).concat(up.slice(0,-1))}
// prisma genérico sobre un polígono en planta
function prism(q,z0,h,top,side,st='rgba(90,100,98,.35)'){if(h<=.05)return'';const B=q.map(p=>P(p[0],p[1],z0).map(Number)),T=q.map(p=>P(p[0],p[1],z0+h).map(Number));let ar=0;for(let i=0;i<B.length;i++){const a=B[i],b=B[(i+1)%B.length];ar+=a[0]*b[1]-b[0]*a[1]}let o='';
 for(let i=0;i<B.length;i++){const j=(i+1)%B.length,ex=B[j][0]-B[i][0],ey=B[j][1]-B[i][1];let nx=ar>0?ey:-ey,ny=ar>0?-ex:ex;const L=Math.hypot(nx,ny)||1;nx/=L;ny/=L;if(ny<=0.02)continue;o+=spoly([B[i],B[j],T[j],T[i]],shd(side,.9-.14*nx),`stroke="${st}" stroke-width=".5"`)}
 return o+spoly(T,top,`stroke="${st}" stroke-width=".5"`)}
function shP(q,h,z0=0){if(h<=.05)return'';const a=q.map(p=>P(p[0],p[1],z0).map(Number)).concat(q.map(p=>P(p[0]+h*SA,p[1]-h*SB,z0).map(Number)));return spoly(hull(a),SHC)}
function cyl(x,y,r,h,top='#f4ece4',g='cg'){if(h<=.02)return'';const[cx,cy]=P(x,y,0).map(Number),[,ty]=P(x,y,h).map(Number),rx=r*RX,ry=r*RY;return`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#pn-${g})"/><rect x="${cx-rx}" y="${ty}" width="${2*rx}" height="${cy-ty}" fill="url(#pn-${g})"/><ellipse cx="${cx}" cy="${ty}" rx="${rx}" ry="${ry}" fill="${top}" stroke="#c99c96" stroke-width=".8"/><path d="M${cx-rx} ${cy} A${rx} ${ry} 0 0 0 ${cx+rx} ${cy}" fill="none" stroke="#c99c96" stroke-width=".8"/>`}
function ribs(x,y,r,h,n=12){if(h<=.02)return'';const[cx,cy]=P(x,y,0).map(Number),[,ty]=P(x,y,h).map(Number),rx=r*RX,ry=r*RY;let o='';for(let i=1;i<n;i++){const k=-1+2*i/n,yy=ry*Math.sqrt(1-k*k);o+=`<line x1="${cx+rx*k}" y1="${ty+yy}" x2="${cx+rx*k}" y2="${cy+yy}" stroke="rgba(150,120,115,.25)" stroke-width=".6"/>`}return o}
function shCyl(x,y,r,h){if(h<=.02)return'';const[c1x,c1y]=P(x,y).map(Number),[c2x,c2y]=P(x+h*SA,y-h*SB).map(Number),rx=r*RX,ry=r*RY;return`<g fill="${SHC}"><ellipse cx="${c2x}" cy="${c2y}" rx="${rx}" ry="${ry}"/><polygon points="${c1x},${c1y-ry} ${c2x},${c2y-ry} ${c2x},${c2y+ry} ${c1x},${c1y+ry}"/><ellipse cx="${c1x}" cy="${c1y}" rx="${rx}" ry="${ry}"/></g>`}
function mound(x,y,R,h,c){const[cx,cy]=P(x,y,0).map(Number),ty=cy-h*KZ,rx=R,ry=R*.42;return`<ellipse cx="${cx+3}" cy="${cy+1}" rx="${rx}" ry="${ry}" fill="rgba(28,38,32,.25)"/><path d="M${cx-rx} ${cy} Q${cx-rx*.4} ${ty} ${cx} ${ty} Q${cx+rx*.4} ${ty} ${cx+rx} ${cy} A${rx} ${ry} 0 0 1 ${cx-rx} ${cy} Z" fill="${c}"/><path d="M${cx-rx*.55} ${cy-(cy-ty)*.55} Q${cx-rx*.2} ${ty+1} ${cx+rx*.1} ${ty+1}" stroke="rgba(255,255,255,.35)" stroke-width="1" fill="none"/>`}
const TC=[['#9ccf7f','#6fa95c','#4a8348','#2f5f36'],['#b4cf7a','#8bae55','#66893f','#45612c'],['#8fc69a','#5f9f72','#3f7d56','#295a3d']];
function treeSh(x,y,hh,rw){const[c1x,c1y]=P(x,y).map(Number),[c2x,c2y]=P(x+hh*SA,y-hh*SB).map(Number);return`<ellipse cx="${(c1x+c2x)/2}" cy="${(c1y+c2y)/2+1}" rx="${Math.hypot(c2x-c1x,c2y-c1y)/2+rw}" ry="${rw*.55}" transform="rotate(${Math.atan2(c2y-c1y,c2x-c1x)*57.3} ${(c1x+c2x)/2} ${(c1y+c2y)/2+1})" fill="rgba(24,36,28,.32)"/>`}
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
const I=a=>a.map(p=>inv(p[0],p[1]));
// --- geometría calcada (px de la lámina) ---
const LOT=[[140,685],[1055,250],[1232,287],[1102,377],[1200,399],[1255,375],[1300,381],[1470,412],[1550,362],[1675,390],[1640,430],[1638,455],[1500,550],[1375,584],[1390,640],[1462,670],[1445,725],[1330,790],[1327,852],[1280,890],[1292,945],[1195,1012]];
const defs=`<defs><linearGradient id="pn-cg" x1="0" x2="1"><stop offset="0" stop-color="#e4e8e5"/><stop offset=".55" stop-color="#fbfcfb"/><stop offset="1" stop-color="#cdd3cf"/></linearGradient><linearGradient id="pn-mg" x1="0" x2="1"><stop offset="0" stop-color="#d7dbd8"/><stop offset=".55" stop-color="#eef0ee"/><stop offset="1" stop-color="#bfc5c1"/></linearGradient><linearGradient id="pn-tg" x1="0" x2="1"><stop offset="0" stop-color="#8cc47c"/><stop offset="1" stop-color="#4f8f55"/></linearGradient><radialGradient id="pn-rg" cx=".35" cy=".35"><stop offset="0" stop-color="#9fcf86"/><stop offset="1" stop-color="#5a9a5a"/></radialGradient><radialGradient id="pn-rg1" cx=".35" cy=".35"><stop offset="0" stop-color="#b6cf7c"/><stop offset="1" stop-color="#6f8f45"/></radialGradient><radialGradient id="pn-rg2" cx=".35" cy=".35"><stop offset="0" stop-color="#87c08f"/><stop offset="1" stop-color="#3f7c56"/></radialGradient><linearGradient id="pn-tg1" x1="0" x2="1"><stop offset="0" stop-color="#9ccc7a"/><stop offset="1" stop-color="#5b8f45"/></linearGradient><linearGradient id="pn-tg2" x1="0" x2="1"><stop offset="0" stop-color="#7cb98a"/><stop offset="1" stop-color="#3e7a52"/></linearGradient><filter id="pn-grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .18  0 0 0 0 .24  0 0 0 0 .14  1.8 0 0 0 -.75"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="pn-patch" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="9"/><feColorMatrix values="0 0 0 0 .55  0 0 0 0 .7  0 0 0 0 .4  2.2 0 0 0 -1"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="pn-soil" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".35" numOctaves="3" seed="2"/><feColorMatrix values="0 0 0 0 .25  0 0 0 0 .17  0 0 0 0 .1  2 0 0 0 -.8"/><feComposite in2="SourceGraphic" operator="in"/></filter><filter id="pn-bl"><feGaussianBlur stdDeviation="18"/></filter><filter id="pn-gw" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><radialGradient id="pn-sm"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><clipPath id="pn-slab"><polygon points="${LOT.map(q=>q.join(',')).join(' ')}"/></clipPath><linearGradient id="pn-roof" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9dcdd"/><stop offset="1" stop-color="#b9bec1"/></linearGradient><linearGradient id="pn-pv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3d5f8c"/><stop offset=".5" stop-color="#22395c"/><stop offset="1" stop-color="#2f4d78"/></linearGradient><radialGradient id="pn-cs"><stop offset="0" stop-color="#1c3328" stop-opacity=".16"/><stop offset="1" stop-color="#1c3328" stop-opacity="0"/></radialGradient></defs>`;
const PAT=[[292,676],[470,582],[840,628],[1300,692],[1392,718],[1345,752],[1290,782],[1262,812],[1266,850],[1228,898],[1228,948],[1192,972]];
const YARD=[[1000,684],[1110,708],[1192,748],[1085,802],[985,868],[890,858]];
const RING=[[200,684],[445,571],[840,612],[1300,676],[1365,660]];
const FRONT=[[200,684],[800,887],[1195,985]];
const MAIN=[[1665,391],[1620,420],[1615,450],[1550,485],[1450,530],[1350,570],[1330,600],[1335,625],[1365,660],[1400,690],[1395,715],[1345,755],[1290,785],[1265,810],[1270,850],[1250,880],[1230,905],[1235,950],[1195,985]];
const LOOP=[[1480,450],[1500,415],[1530,387],[1665,391]];
const PVR=[[1480,450],[1585,460],[1615,450]];
const PVT=[[1062,382],[1480,450]],PVL=[[1062,382],[1040,384],[830,606],[840,612]],PVM=[[935,495],[1390,550]],PVD=[[1530,387],[1450,480],[1390,550],[1325,598]];
// galpones (techo en px de lámina, altura m)
const roofQ=(a,h)=>a.map(p=>inv(p[0],p[1]+h*KZ));
const SHA=roofQ([[760,727],[905,652],[965,680],[832,750]],10),SHB=roofQ([[760,815],[987,682],[1092,715],[867,850]],10),SHC2=roofQ([[935,822],[995,794],[1055,813],[1005,850]],8),BLD=roofQ([[1117,715],[1162,686],[1237,710],[1190,740]],16),PL=roofQ([[1280,670],[1377,685],[1372,700],[1278,688]],5);
const T1=inv(1097,762+11*KZ),T2=inv(1048,790+10*KZ);
const cen=q=>q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length],[0,0]);
const dep=q=>{const c=cen(q);return c[0]+c[1]};
// filas fotovoltaicas (px de lámina)
const RL=[[1525,395],[1330,592]];
function xAt(L,y){const[a,b]=L;return a[0]+(b[0]-a[0])*(y-a[1])/(b[1]-a[1])}
const ROWS=[];const D=[.9895,.1432];
for(let i=0;i<8;i++){const s=[1050-9.6*i,395+10.6*i];let e=xAt(RL,s[1]+(xAt(RL,s[1])-s[0])*D[1]/D[0])-8;if(i>=6)e=1285;const len=(e-s[0])/D[0];ROWS.push([s,len,i*.04])}
for(let i=0;i<10;i++){let s=[930-9.6*i,510+10.6*i];if(i==0)s=[1160,527-10.6+10.6*0];if(i==1)s=[1080,527];if(i==0)s=[1160,517];let e=xAt([[1392,545],[1300,662]],s[1]+40)-10;const len=Math.max(40,(e-s[0])/D[0]);ROWS.push([s,len,.35+i*.04])}
// árboles
function along(L,step){const o=[];for(let i=0;i<L.length-1;i++){const[a,b]=[L[i],L[i+1]],d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(d/step));for(let k=0;k<n;k++)o.push([a[0]+(b[0]-a[0])*k/n,a[1]+(b[1]-a[1])*k/n])}return o}
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);
const TB=[],TF=[];
along([[178,682],[442,556]],20).forEach(p=>TB.push(p));along([[455,557],[830,596]],22).forEach(p=>TB.push(p));
[[700,430],[860,330],[610,500],[990,300],[520,560],[1590,425],[1180,330]].forEach(p=>TB.push(p));
along([[192,703],[800,905],[1185,1000]],22).forEach(p=>TF.push(p));along([[1388,600],[1415,665],[1418,712],[1360,768],[1305,800],[1302,852],[1262,898],[1262,948],[1215,995]],21).forEach(p=>TF.push(p));
const tb=TB.map(p=>{const[x,y]=inv(...p);return{x,y,s:1.3+rnd()*.5}}).sort((a,b)=>a.x+a.y-b.x-b.y),tf=TF.map(p=>{const[x,y]=inv(...p);return{x,y,s:1.3+rnd()*.5}}).sort((a,b)=>a.x+a.y-b.x-b.y);
function pip(p,P0){let c=false;for(let i=0,j=P0.length-1;i<P0.length;j=i++){const a=P0[i],b=P0[j];if((a[1]>p[1])!=(b[1]>p[1])&&p[0]<(b[0]-a[0])*(p[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
const PVA=[[1040,384],[1480,450],[1390,550],[1300,676],[840,612]];
const tufts=[];for(let i=0;i<900&&tufts.length<230;i++){const p=[140+rnd()*1540,250+rnd()*760];if(!pip(p,LOT)||pip(p,PAT)||pip(p,PVA))continue;const k=rnd();tufts.push([p[0],p[1],k,k<.06?'#f2d34f':k<.1?'#fff':['#5f8f45','#77a85a','#4e7d3c'][i%3]])}
const txt=[['Emplazamiento','PMGD Panimávida, Colbún. Terreno de 519 × 491 m con anillo vial perimetral, borde arbolado y camino de acceso.'],['Recepción y clasificación','Patio de maniobras de 60.279 m² y galpones de pre clasificación y celdas de acopio por tipo de material.'],['Central','Central de 28.029 m²: gas de pirólisis, estanques conectados por cañerías, edificio de 1.000 m² y paneles solares al lado de la planta.'],['Paneles solares y punto limpio','Paneles solares al lado de la planta y punto limpio de 1.797 m² con cinco contenedores.']];
const FLOW=[[1665,391],[1615,450],[1450,530],[1350,570],[1335,625],[1300,676],[1180,700],[1000,700],[930,760],[1040,820],[1070,800],[1097,775],[1150,735]];
const P1=I(MAIN.slice().reverse()),P2=I([[445,571],[840,612],[1300,676]]),P3=I(FRONT);
function at(path,u){const seg=[];let L=0;for(let i=0;i<path.length-1;i++){const d=Math.hypot(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);seg.push(d);L+=d}let s=u*L;for(let i=0;i<seg.length;i++){if(s<=seg[i]||i==seg.length-1){const k=s/seg[i],a=path[i],b=path[i+1],d=[(b[0]-a[0])/seg[i],(b[1]-a[1])/seg[i]];return[[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k],d]}s-=seg[i]}}
function truck(c,d,col,kind){const n=[-d[1],d[0]],L=13,W=3.2,cab=3.6;const Q=(a,b,w0,w1)=>[[c[0]+d[0]*a+n[0]*w0,c[1]+d[1]*a+n[1]*w0],[c[0]+d[0]*b+n[0]*w0,c[1]+d[1]*b+n[1]*w0],[c[0]+d[0]*b+n[0]*w1,c[1]+d[1]*b+n[1]*w1],[c[0]+d[0]*a+n[0]*w1,c[1]+d[1]*a+n[1]*w1]];
 const body=Q(-L/2,L/2-cab-.4,-W/2,W/2),cb=Q(L/2-cab,L/2,-W/2,W/2);let o=shP(Q(-L/2,L/2,-W/2,W/2),3.6);
 o+=prism(body,.8,kind==2?2.6:3.2,kind==2?'#a07c52':'#f4f4f2',kind==2?'#7c7f80':'#e2e5e3')+prism(cb,.6,3,col,col)+prism(Q(L/2-cab+.3,L/2-.3,-W/2+.3,W/2-.3),3.6,.01,'#5c7384','#5c7384');return o}
function carP(c,d,col){const n=[-d[1],d[0]];const Q=(a,b,w)=>[[c[0]+d[0]*a+n[0]*w,c[1]+d[1]*a+n[1]*w],[c[0]+d[0]*b+n[0]*w,c[1]+d[1]*b+n[1]*w],[c[0]+d[0]*b-n[0]*w,c[1]+d[1]*b-n[1]*w],[c[0]+d[0]*a-n[0]*w,c[1]+d[1]*a-n[1]*w]];return shP(Q(-2.2,2.2,.9),1.4)+prism(Q(-2.2,2.2,.9),.3,.8,col,col)+prism(Q(-1.1,1,.75),1.1,.6,'#3b4a56','#3b4a56')}
const road=(L,w,c='#cbcbc6',e='#b4b4ae')=>`<polyline points="${spts(L)}" fill="none" stroke="${e}" stroke-width="${w+2}" stroke-linejoin="round" stroke-linecap="round"/><polyline points="${spts(L)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
let gb,gd,gf,bkey='',fkey='';
function trees(arr,g,s0){let o='';arr.forEach((r,i)=>o+=roundT(r.x,r.y,ease(g*1.5-.3-(i%6)*.05),0,i+s0,r.s));return o}
function soil(T){let ar=0;for(let i=0;i<LOT.length;i++){const a=LOT[i],b=LOT[(i+1)%LOT.length];ar+=a[0]*b[1]-b[0]*a[1]}let o='';const Ls=[[0,'#6f8d4f',.18],[.18,'#6d5641',.5],[.5,'#4f3e2f',1]];
 for(let i=0;i<LOT.length;i++){const a=LOT[i],b=LOT[(i+1)%LOT.length],ex=b[0]-a[0],ey=b[1]-a[1],ny=ar>0?-ex:ex;if(ny<=0)continue;const f=ex<0?.88:1;Ls.forEach(([u,c,v])=>o+=spoly([[a[0],a[1]+T*u],[b[0],b[1]+T*u],[b[0],b[1]+T*v],[a[0],a[1]+T*v]],shd(c,f)));o+=spoly([[a[0],a[1]],[b[0],b[1]],[b[0],b[1]+T],[a[0],a[1]+T]],'#000','filter="url(#pn-soil)" opacity=".7"')}return o}
function draw(p,t){
 if(!gb){svg.innerHTML=defs+'<g id="pn-gb"></g><g id="pn-gd"></g><g id="pn-gf"></g>';gb=svg.querySelector('#pn-gb');gd=svg.querySelector('#pn-gd');gf=svg.querySelector('#pn-gf')}
 const e1=ease(p*4),e2=cl(p*4-1),e3=cl(p*4-2),e4=cl(p*4-3),g1=ease(p*4*1.3-.3),pv=cl(e3*1.6-.5+e4);
 let h='';const k2=ease(e2*2),k3=ease(e3*2),key=[e1,g1,k2,k3,pv].map(v=>(+v).toFixed(3)).join();
 if(key!==bkey){bkey=key;
  h+=`<g opacity="${cl(e1*1.5)}" transform="translate(0,${(1-e1)*50})">`;
  h+=soil(30*e1)+spoly(LOT,'#a9c48a','stroke="#93ad75" stroke-width="1"');
  // franjas de corte y campo
  h+=`<g clip-path="url(#pn-slab)">`;for(let i=-30;i<40;i++){const a=[140+i*30,685-i*14],b=[a[0]+900,a[1]+280];h+=`<polyline points="${spts([a,b])}" stroke="rgba(255,255,255,.07)" stroke-width="9"/>`}h+='</g>';
  h+=`<polygon points="${spts(LOT)}" fill="#000" filter="url(#pn-patch)" opacity=".4"/><polygon points="${spts(LOT)}" fill="#000" filter="url(#pn-grain)" opacity=".35"/>`;
  // patio (etapa 2) y patio claro (etapa 3)
  if(k2>0){h+=`<g opacity="${k2}">`+spoly(PAT,'#9da2a4','stroke="#878c8e" stroke-width="1"')+`<polygon points="${spts(PAT)}" fill="#000" filter="url(#pn-grain)" opacity=".4"/>`;
   {const u=[.889,-.46],v=[.954,.298],o=[748,822];h+=`<defs><clipPath id="pn-patc"><polygon points="${spts(PAT)}"/></clipPath></defs><g clip-path="url(#pn-patc)">`;
    [70,150,230,310,390].forEach(d=>{const b=[o[0]-v[0]*d,o[1]-v[1]*d];h+=`<polyline points="${spts([[b[0]-u[0]*120,b[1]-u[1]*120],[b[0]+u[0]*330,b[1]+u[1]*330]])}" stroke="rgba(255,255,255,.5)" stroke-width="1" stroke-dasharray="8 7"/>`});
    for(let k=-60;k<300;k+=13){const b=[o[0]-v[0]*430+u[0]*k,o[1]-v[1]*430+u[1]*k];h+=`<polyline points="${spts([b,[b[0]-v[0]*14,b[1]-v[1]*14]])}" stroke="rgba(255,255,255,.55)" stroke-width=".9"/>`}
    h+='</g>';for(let k=0;k<=240;k+=48){const c=[o[0]-v[0]*58+u[0]*k,o[1]-v[1]*58+u[1]*k];h+=`<path transform="translate(${c[0]} ${c[1]}) rotate(17.3) scale(1 .62)" d="M9 -7 L0 -7 A7 7 0 0 0 0 7 L9 7" stroke="#f4f4f2" stroke-width="2" fill="none"/>`}}


   h+='</g>'}
  if(k3>0)h+=`<g opacity="${k3}">`+spoly(YARD,'#ddd6c8')+`<polygon points="${spts(YARD)}" fill="#000" filter="url(#pn-grain)" opacity=".25"/></g>`;
  // caminos
  h+=road(RING,9)+road(FRONT,9)+road(MAIN,10)+road(LOOP,8)+road(PVR,8)+road(PVT,7)+road(PVL,7)+road(PVM,6)+road(PVD,7);
  h+=`<polyline points="${spts(MAIN)}" fill="none" stroke="#fff" stroke-width=".8" stroke-dasharray="6 7"/>`;
  // filas PV (etapa 4)
  if(pv>0)ROWS.forEach(([s,len,d0])=>{const q=ease(pv*2-d0);if(q<=0)return;const L=len*q,e=[s[0]+D[0]*L,s[1]+D[1]*L],w=[-6.6,7.2],up=4;
   h+=spoly([[s[0]+2,s[1]+1],[e[0]+2,e[1]+1],[e[0]+w[0]+5,e[1]+w[1]+2],[s[0]+w[0]+5,s[1]+w[1]+2]],'rgba(25,40,30,.35)')+spoly([s,e,[e[0]+w[0],e[1]+w[1]-up],[s[0]+w[0],s[1]+w[1]-up]],'url(#pn-pv)','stroke="#6d8fbd" stroke-width=".4"');
   for(let k=14;k<L;k+=14){const a=[s[0]+D[0]*k,s[1]+D[1]*k];h+=`<polyline points="${spts([a,[a[0]+w[0],a[1]+w[1]-up]])}" stroke="rgba(160,190,225,.6)" stroke-width=".4"/>`}});
  if(g1>.3){h+=`<g opacity="${cl((g1-.3)*2)}">`;tufts.forEach(([cx,cy,k,c])=>{if(k<.1){h+=`<circle cx="${cx}" cy="${cy-1}" r="1" fill="${c}"/>`;return}const q=2+k*2.5;h+=`<path d="M${cx-1.6} ${cy} q.4 ${-q} -1.2 ${-q-1.2} M${cx} ${cy} q0 ${-q-1} .4 ${-q-2} M${cx+1.6} ${cy} q-.3 ${-q} 1.3 ${-q-.8}" stroke="${c}" stroke-width=".8" fill="none" stroke-linecap="round"/>`});h+='</g>'}
  h+=trees(tb,g1,0)+'</g>';
  gb.innerHTML=`<polygon points="${spts(LOT.map(q=>[q[0]+30,q[1]+60]))}" fill="rgba(30,40,35,${.3*e1})" filter="url(#pn-bl)"/>`+h;
 }
 const fk=g1.toFixed(3)+e1.toFixed(3);if(fk!==fkey){fkey=fk;gf.innerHTML=`<g opacity="${cl(e1*1.5)}" transform="translate(0,${(1-e1)*50})">`+trees(tf,g1,7)+'</g>'}
 h='';const items=[],shs=[];
 // galpones
 if(e2>0){const w=ease(e2*1.6);[[SHA,10,0],[SHB,10,.15]].forEach(([q,H,d0])=>{const hh=H*ease(e2*1.8-d0);shs.push(shP(q,hh));let o=prism(q,0,hh,'url(#pn-roof)','#e8ebec');
   if(hh>3){const c=q.map(p=>P(p[0],p[1],hh).map(Number));for(let k=1;k<16;k++){const u=k/16,a=[c[0][0]+(c[1][0]-c[0][0])*u,c[0][1]+(c[1][1]-c[0][1])*u],b=[c[3][0]+(c[2][0]-c[3][0])*u,c[3][1]+(c[2][1]-c[3][1])*u];o+=`<polyline points="${spts([a,b])}" stroke="rgba(255,255,255,${k%4?0.18:0.45})" stroke-width="${k%4?.5:1.2}"/>`}
    const b0=q[3],b1=q[2];for(let k=0;k<5;k++){const u0=.12+k*.17,u1=u0+.08,A=[b0[0]+(b1[0]-b0[0])*u0,b0[1]+(b1[1]-b0[1])*u0],Bq=[b0[0]+(b1[0]-b0[0])*u1,b0[1]+(b1[1]-b0[1])*u1];o+=poly([[A[0],A[1],0],[Bq[0],Bq[1],0],[Bq[0],Bq[1],hh*.7],[A[0],A[1],hh*.7]],'#59636a')}}
   items.push({d:dep(q),s:o})});
  if(e2>.5){const u=(Math.sin(t/2600)+1)/2,c=inv(520+u*140,690+u*50),d=[.95,.31];items.push({d:c[0]+c[1],s:prism([[c[0],c[1]],[c[0]+5,c[1]],[c[0]+5,c[1]+3],[c[0],c[1]+3]],0,2,'#f4c542','#e0b034')+prism([[c[0]+1,c[1]+.4],[c[0]+3.4,c[1]+.4],[c[0]+3.4,c[1]+2.6],[c[0]+1,c[1]+2.6]],2,2,'#3b4a56','#2d3a44')});
   [[inv(600,700),'#2f6f8f',2],[inv(420,660),'#c8432b',1]].forEach(([c,col,k])=>items.push({d:c[0]+c[1],s:truck(c,[.98,.2],col,k)}))}
 }
 // central
 const r=k=>ease(e3*2.2-k);
 if(e3>0){const h3=8*r(0);shs.push(shP(SHC2,h3));items.push({d:dep(SHC2),s:prism(SHC2,0,h3,'url(#pn-roof)','#e8ebec')+(h3>3?prism(cen(SHC2).map((v,i)=>v).length?[[cen(SHC2)[0]+6,cen(SHC2)[1]-2],[cen(SHC2)[0]+8,cen(SHC2)[1]-2],[cen(SHC2)[0]+8,cen(SHC2)[1]],[cen(SHC2)[0]+6,cen(SHC2)[1]]]:[],h3,14*r(.2),'#9aa3a0','#8b9491'):'')});
  const hb=16*r(.15);shs.push(shP(BLD,hb));let ob=prism(BLD,0,hb,'#b9bec1','#efe6d6');if(hb>4){const b0=BLD[3],b1=BLD[0];for(let k=0;k<6;k++){const u0=.08+k*.15,u1=u0+.09,A=[b0[0]+(b1[0]-b0[0])*u0,b0[1]+(b1[1]-b0[1])*u0],B2=[b0[0]+(b1[0]-b0[0])*u1,b0[1]+(b1[1]-b0[1])*u1];ob+=poly([[A[0],A[1],hb*.55],[B2[0],B2[1],hb*.55],[B2[0],B2[1],hb*.8],[A[0],A[1],hb*.8]],'#8fa3ae')}}items.push({d:dep(BLD),s:ob});
  [[T1,10,11,.3],[T2,9.5,10,.38]].forEach(([c,R,H,k0])=>{const hh=H*r(k0);shs.push(shCyl(c[0],c[1],R,hh));items.push({d:c[0]+c[1],s:cyl(c[0],c[1],R,hh)+ribs(c[0],c[1],R,hh)})});
  const pr=r(.6);if(pr>0){const pp=(a,z)=>a.map(q=>{const v=inv(q[0],q[1]+z*KZ);return[v[0],v[1],z]});[[[1015,755],[1052,768],[1062,795]],[[1085,722],[1132,733],[1118,752]],[[990,775],[1030,790]]].forEach(L=>{const a=pp(L,4);items.push({d:dep(a)+1,s:`<polyline points="${pts(a)}" fill="none" stroke="#7d8f9a" stroke-width="${3.6*pr}" stroke-linejoin="round" opacity="${pr}"/><polyline points="${pts(a)}" fill="none" stroke="#cfe0ea" stroke-width="${2*pr}" stroke-linejoin="round" opacity="${pr}"/>`})})}
  const ka=r(.65);if(ka>0)[[1150,885],[1170,870],[1190,858],[1172,895]].forEach((q,i)=>{const c=inv(...q);items.push({d:c[0]+c[1],s:mound(c[0],c[1],16*ka,6*ka,['#a8a39a','#b5afa4','#9c978e'][i%3])})});
 }
 // punto limpio
 if(e4>0){const q=ease(e4*1.8-.2),hp=5*q;shs.push(shP(PL,hp));let o=prism(PL,0,hp,'#dfe3e5','#f1f3f2');if(hp>2){const b0=PL[3],b1=PL[2];for(let k=0;k<5;k++){const u0=.04+k*.19,u1=u0+.15,A=[b0[0]+(b1[0]-b0[0])*u0,b0[1]+(b1[1]-b0[1])*u0],B2=[b0[0]+(b1[0]-b0[0])*u1,b0[1]+(b1[1]-b0[1])*u1];o+=poly([[A[0],A[1],0],[B2[0],B2[1],0],[B2[0],B2[1],hp*.75],[A[0],A[1],hp*.75]],'#3d7cc9')}}items.push({d:dep(PL),s:o});
  ROWS.forEach(([s,len],i)=>{const u=((t/6000)+i*.13)%1,a=[s[0]+D[0]*len*u,s[1]+D[1]*len*u];h+=''});
 }
 // vehículos
 if(e1>.6){[[0,'#2f6f8f',2,P1],[.5,'#e6e6e2',1,P1],[.25,'#c8432b',1,P2],[.7,'#1f2b36',2,P3]].forEach(([o,c,k,path])=>{const u=((t/30000)+o)%1,[pnt,d]=at(path,u);items.push({d:pnt[0]+pnt[1],s:truck(pnt,d,c,k)})})}
 h+=shs.join('');items.sort((a,b)=>a.d-b.d);h+=items.map(i=>i.s).join('');
 // brillo paneles
 if(pv>.6)ROWS.forEach(([s,len],i)=>{const u=((t/5200)+i*.11)%1,a=[s[0]+D[0]*len*u,s[1]+D[1]*len*u],b=[a[0]+D[0]*18,a[1]+D[1]*18];h+=spoly([a,b,[b[0]-4.6,b[1]+1.8],[a[0]-4.6,a[1]+1.8]],'#fff',`opacity="${.3*cl((pv-.6)*3)}"`)});
 // flujo
 if(e2>.6){const k=cl((e2-.6)*1.2+e3*.6+e4*.2);let Lt=0;for(let i=1;i<FLOW.length;i++)Lt+=Math.hypot(FLOW[i][0]-FLOW[i-1][0],FLOW[i][1]-FLOW[i-1][1]);const line=spts(FLOW);
  h+=`<polyline points="${line}" fill="none" stroke="#5f9cc2" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" filter="url(#pn-gw)" stroke-dasharray="${Lt*k} ${Lt}"/><polyline points="${line}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="5 12" stroke-dashoffset="${-t/35}" opacity="${k}"/>`}
 // nubes
 h+='<g clip-path="url(#pn-slab)">';for(let i=0;i<2;i++){const u=((t/40000)+i/2)%1;h+=`<ellipse cx="${200+u*1500}" cy="${450+i*250+u*80}" rx="230" ry="90" fill="url(#pn-cs)" opacity="${e1}"/>`}h+='</g>';

 // etiquetas (px de lámina)
 const lab=(x,y,s,L,o)=>{if(o<=0)return'';const w=s.length*7.3+14;return`<g opacity="${o}"><line x1="${x}" y1="${y}" x2="${x}" y2="${y-L}" stroke="#1A2027"/><circle cx="${x}" cy="${y}" r="2" fill="#1A2027"/><rect class="pn-lblbg" x="${x-w/2}" y="${y-L-16}" width="${w}" height="16" rx="8"/><text class="pn-lbl" style="font-size:8px" x="${x}" y="${y-L-5.5}" text-anchor="middle">${s}</text></g>`};
 {const o1=cl(e1*3-2)*(1-cl(e2*3)),o2=cl(e2*2.5-1.2)*(1-cl(e3*3-1.5)),o3=cl(e3*2.5-1.2)*(1-cl(e4*3-2)),o4=cl(e4*2.5-.5);
  h+=lab(1500,520,'Camino de acceso',30,o1)+lab(600,450,'Área libre',30,o1)+lab(800,900,'Anillo vial',30,o1);
  h+=lab(520,730,'Patio de maniobras',30,o2)+lab(830,700,'Pre clasificación',40,o2)+lab(930,760,'Celdas por material',50,o2);
  h+=lab(1180,615,'Paneles solares',40,o3)+lab(1000,820,'Gas pirólisis',34,o3)+lab(1075,772,'Estanques',40,o3)+lab(1180,712,'Edificio 1.000 m²',34,o3)+lab(1170,870,'Áridos',26,o3);
  h+=lab(1150,470,'Paneles solares',30,o4)+lab(1330,680,'Punto limpio',30,o4)+lab(520,730,'Recepción',30,o4)+lab(1080,760,'Central',40,o4)}
 // cámara
 {const z=ease(cl((p*4-1.9)/.9))*(1-.95*ease(cl((p*4-2.9)/.8))),B=[60,180,1700,900],Tg=[760,560,680,360],vb=B.map((v,i)=>v+(Tg[i]-v)*z);svg.setAttribute('viewBox',vb.map(v=>v.toFixed(1)).join(' '))}
 gd.innerHTML=h;
}
const svg=document.getElementById('pn-svg');
const iso=document.getElementById('pn-iso'),ih=document.getElementById('pn-ih'),ip=document.getElementById('pn-ip'),bars=[...document.querySelectorAll('#pn-ist b')];
let ip0=-1;const RM=matchMedia('(prefers-reduced-motion: reduce)');let lastT=0;
function isoP(){const r=iso.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))}
function frame(t){if(ov.hidden||t-lastT<32){requestAnimationFrame(frame);return}lastT=t;if(RM.matches)t=0;const p=isoP();draw(p,t);const st=Math.min(3,Math.floor(p*4));
 if(st!==ip0){ip0=st;ih.textContent=txt[st][0];ip.textContent=txt[st][1]}
 bars.forEach((b,i)=>b.style.transform=`scaleX(${cl(p*4-i)})`);requestAnimationFrame(frame)}
requestAnimationFrame(frame);

})();
