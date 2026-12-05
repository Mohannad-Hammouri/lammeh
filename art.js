/* ================= لمّة — game cover art (hand-built SVG) ================= */
const INK='#1b1530';
let CID=0;
const f1=v=>Math.round(v*10)/10;
function shade(hex,amt){const n=parseInt(hex.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const t=amt<0?0:255,q=Math.abs(amt);r=Math.round((t-r)*q+r);g=Math.round((t-g)*q+g);b=Math.round((t-b)*q+b);return '#'+((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}
function lerpC(a,b,t){const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16);const r=Math.round((A>>16)+((B>>16)-(A>>16))*t),g=Math.round((A>>8&255)+((B>>8&255)-(A>>8&255))*t),bb=Math.round((A&255)+((B&255)-(A&255))*t);return '#'+((1<<24)+(r<<16)+(g<<8)+bb).toString(16).slice(1)}
function rnd(seed){let a=seed;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const stops=s=>s.map(x=>`<stop offset="${x[0]}" stop-color="${x[1]}" stop-opacity="${x[2]===undefined?1:x[2]}"/>`).join('');
const lg=(id,s,at='x1="0" y1="0" x2="0" y2="1"')=>`<linearGradient id="${id}" ${at}>${stops(s)}</linearGradient>`;
const rgs=(id,s,at='')=>`<radialGradient id="${id}" ${at}>${stops(s)}</radialGradient>`;
const rg=(id,c,o1=1,o2=0,at='')=>rgs(id,[[0,c,o1],[1,c,o2]],at);
const star4=(x,y,r,fill='#fff',cls='',st='')=>`<path${cls?` class="${cls}"`:''}${st?` style="${st}"`:''} d="M${x} ${y-r}Q${x} ${y} ${x+r} ${y}Q${x} ${y} ${x} ${y+r}Q${x} ${y} ${x-r} ${y}Q${x} ${y} ${x} ${y-r}Z" fill="${fill}"/>`;
function dots(seed,n,x0,x1,y0,y1,r0,r1,fill,o0=.3,o1=1){const R=rnd(seed);let s='';for(let i=0;i<n;i++)s+=`<circle cx="${f1(x0+R()*(x1-x0))}" cy="${f1(y0+R()*(y1-y0))}" r="${f1(r0+R()*(r1-r0))}" fill="${fill}" opacity="${f1(o0+R()*(o1-o0))}"/>`;return s}
const baseDefs=p=>lg(p+'hl',[[0,'#fff',.55],[.5,'#fff',0]],'x1="0" y1="0" x2=".85" y2="1"')+rgs(p+'sh',[[0,'#000',.42],[.7,'#000',0]],'cx=".8" cy="1" r="1"')+rgs(p+'vig',[[.55,'#000',0],[1,'#000',.62]],'cx=".5" cy=".46" r=".74"')+rg(p+'redglow','#ff2a4a',.95,0);
const wrap=(p,inner,defs)=>`<svg viewBox="0 0 800 800" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>${baseDefs(p)}${defs}</defs>${inner}<rect width="800" height="800" fill="url(#${p}vig)"/></svg>`;

function beanPath(x,y,w,h){const r=w/2,b=r*.62,t=y-h;return `M${f1(x-r)} ${f1(t+r)}A${f1(r)} ${f1(r)} 0 0 1 ${f1(x+r)} ${f1(t+r)}L${f1(x+r)} ${f1(y-b)}Q${f1(x+r)} ${f1(y)} ${f1(x+r-b)} ${f1(y)}L${f1(x-r+b)} ${f1(y)}Q${f1(x-r)} ${f1(y)} ${f1(x-r)} ${f1(y-b)}Z`}

/* the لمّة bean — shared character for every game */
function bean(p,o){
 const {x,y,w=90,h=120,c='#ff4f7b',face='happy',look=0,tilt=0,arms='',blush=false,tuft=false,shadow=true,sweat=false}=o;
 const r=w/2,top=y-h,dk=shade(c,-.42),d=beanPath(x,y,w,h);
 const aw=Math.max(7,r*.34),sy=top+h*.6;
 const limb=a=>{const [x1,y1,cx,cy,x2,y2]=a.map(f1);const dd=`M${x1} ${y1}Q${cx} ${cy} ${x2} ${y2}`;return `<path d="${dd}" stroke="${dk}" stroke-width="${f1(aw+5)}" stroke-linecap="round" fill="none"/><path d="${dd}" stroke="${c}" stroke-width="${f1(aw)}" stroke-linecap="round" fill="none"/>`};
 const Lx=x-r*.78,Rx=x+r*.78;let back='',front='';
 const A={
  up:()=>{back=limb([Lx,sy,x-r*1.32,sy-r*.4,x-r*1.12,top-r*.08])+limb([Rx,sy,x+r*1.32,sy-r*.4,x+r*1.12,top-r*.08])},
  cheer:()=>{back=limb([Lx,sy,x-r*1.55,sy-r*.2,x-r*1.62,top+r*.15])+limb([Rx,sy,x+r*1.55,sy-r*.2,x+r*1.62,top+r*.15])},
  pointR:()=>{back=limb([Lx,sy,x-r*1.25,sy+r*.25,x-r*1.12,y-r*.3]);front=limb([Rx-r*.15,sy+r*.05,x+r*1.3,sy-r*.25,x+r*1.9,sy-r*.5])},
  pointL:()=>{back=limb([Rx,sy,x+r*1.25,sy+r*.25,x+r*1.12,y-r*.3]);front=limb([Lx+r*.15,sy+r*.05,x-r*1.3,sy-r*.25,x-r*1.9,sy-r*.5])},
  run:()=>{back=limb([Lx,sy,x-r*1.35,sy+r*.05,x-r*1.55,sy+r*.6]);front=limb([Rx-r*.2,sy,x+r*1.15,sy-r*.55,x+r*1.6,sy-r*.45])},
  side:()=>{back=limb([Lx,sy,x-r*1.2,sy+r*.3,x-r*1.05,y-r*.28])+limb([Rx,sy,x+r*1.2,sy+r*.3,x+r*1.05,y-r*.28])}
 };
 if(A[arms])A[arms]();
 const ey=top+r*.98,ex=r*.4,erx=r*.25,ery=r*.31,pr=r*.135,px=look*erx*.45,my=ey+r*.6,sw=f1(Math.max(2.4,r*.085));
 const eye=(s,{sc=1,dy=0,pc=INK,big=1}={})=>{const cx=x+s*ex;return `<ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="${f1(erx*big)}" ry="${f1(ery*big)}" fill="#fff"/><g class="pp" data-m="${f1(erx*big*.42)}"><circle cx="${f1(cx+px)}" cy="${f1(ey+dy)}" r="${f1(pr*sc)}" fill="${pc}"/><circle cx="${f1(cx+px-pr*.38)}" cy="${f1(ey+dy-pr*.42)}" r="${f1(pr*.34*Math.max(sc,.7))}" fill="#fff"/></g>`};
 const lid=(s,inner,outer)=>{const cx=x+s*ex,id=p+'k'+(CID++),xi=cx-s*erx*1.25,xo=cx+s*erx*1.25;return `<clipPath id="${id}"><ellipse cx="${f1(cx)}" cy="${f1(ey)}" rx="${f1(erx)}" ry="${f1(ery)}"/></clipPath><g clip-path="url(#${id})"><path d="M${f1(xo)} ${f1(ey-ery-6)}L${f1(xi)} ${f1(ey-ery-6)}L${f1(xi)} ${f1(ey-ery*inner)}L${f1(xo)} ${f1(ey-ery*outer)}Z" fill="${c}"/><path d="M${f1(xi)} ${f1(ey-ery*inner)}L${f1(xo)} ${f1(ey-ery*outer)}" stroke="${INK}" stroke-width="${f1(sw*1.7)}" stroke-linecap="round"/></g>`};
 const line=(d,k=1)=>`<path d="${d}" stroke="${INK}" stroke-width="${f1(sw*k)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 let f='';
 switch(face){
  case 'happy':f=eye(-1)+eye(1)+line(`M${f1(x-r*.26)} ${f1(my)}Q${f1(x)} ${f1(my+r*.32)} ${f1(x+r*.26)} ${f1(my)}`);break;
  case 'laugh':f=[-1,1].map(s=>{const cx=x+s*ex;return line(`M${f1(cx-erx)} ${f1(ey+ery*.25)}Q${f1(cx)} ${f1(ey-ery*.95)} ${f1(cx+erx)} ${f1(ey+ery*.25)}`,1.2)}).join('')+`<path d="M${f1(x-r*.36)} ${f1(my-r*.06)}Q${f1(x)} ${f1(my+r*.62)} ${f1(x+r*.36)} ${f1(my-r*.06)}Z" fill="${INK}"/><ellipse cx="${f1(x)}" cy="${f1(my+r*.2)}" rx="${f1(r*.15)}" ry="${f1(r*.08)}" fill="#ff7a9a"/>`;break;
  case 'worried':f=eye(-1,{sc:.85,dy:-ery*.15})+eye(1,{sc:.85,dy:-ery*.15})+[-1,1].map(s=>line(`M${f1(x+s*(ex+erx*.9))} ${f1(ey-ery*1.25)}L${f1(x+s*(ex-erx*.7))} ${f1(ey-ery*1.65)}`)).join('')+line(`M${f1(x-r*.24)} ${f1(my+r*.08)}q${f1(r*.12)} ${f1(-r*.12)} ${f1(r*.24)} 0t${f1(r*.24)} 0`);break;
  case 'sly':case 'evil':{const ev=face==='evil',pc=ev?'#ff2a4a':INK;f=(ev?[-1,1].map(s=>`<circle cx="${f1(x+s*ex)}" cy="${f1(ey)}" r="${f1(erx*2.1)}" fill="url(#${p}redglow)"/>`).join(''):'')+eye(-1,{pc})+eye(1,{pc})+lid(-1,.05,.62)+lid(1,.05,.62)+line(`M${f1(x-r*.24)} ${f1(my+r*.04)}Q${f1(x+r*.06)} ${f1(my+r*.2)} ${f1(x+r*.3)} ${f1(my-r*.1)}`);break}
  case 'scared':f=eye(-1,{sc:.55,big:1.12})+eye(1,{sc:.55,big:1.12})+`<ellipse cx="${f1(x)}" cy="${f1(my+r*.08)}" rx="${f1(r*.12)}" ry="${f1(r*.16)}" fill="${INK}"/>`;break;
  case 'determined':f=eye(-1)+eye(1)+[-1,1].map(s=>line(`M${f1(x+s*(ex+erx*1.05))} ${f1(ey-ery*1.45)}L${f1(x+s*(ex-erx*.6))} ${f1(ey-ery*1.02)}`,1.15)).join('')+line(`M${f1(x-r*.22)} ${f1(my+r*.06)}Q${f1(x)} ${f1(my-r*.04)} ${f1(x+r*.22)} ${f1(my+r*.06)}`);break;
  case 'wow':f=eye(-1,{sc:.9})+eye(1,{sc:.9})+`<ellipse cx="${f1(x)}" cy="${f1(my+r*.1)}" rx="${f1(r*.15)}" ry="${f1(r*.2)}" fill="${INK}"/>`;break;
 }
 const blushS=blush?[-1,1].map(s=>`<ellipse cx="${f1(x+s*r*.64)}" cy="${f1(ey+ery*1.2)}" rx="${f1(r*.17)}" ry="${f1(r*.09)}" fill="#ff5f95" opacity=".55"/>`).join(''):'';
 const tuftS=tuft?`<path d="M${f1(x-r*.05)} ${f1(top+5)}C${f1(x-r*.12)} ${f1(top-r*.45)} ${f1(x+r*.48)} ${f1(top-r*.52)} ${f1(x+r*.36)} ${f1(top-r*.14)}C${f1(x+r*.26)} ${f1(top-r*.3)} ${f1(x+r*.06)} ${f1(top-r*.26)} ${f1(x+r*.16)} ${f1(top+7)}Z" fill="${c}" stroke="${dk}" stroke-width="3" stroke-linejoin="round"/>`:'';
 const sweatS=(sweat||face==='scared')?`<path d="M${f1(x+r*.98)} ${f1(top+r*.3)}q${f1(-r*.17)} ${f1(r*.27)} 0 ${f1(r*.35)}q${f1(r*.17)} ${f1(-r*.08)} 0 ${f1(-r*.35)}Z" fill="#c8f1ff" stroke="#7fd3f0" stroke-width="1.5"/>`:'';
 return `<g${tilt?` transform="rotate(${tilt} ${f1(x)} ${f1(y)})"`:''}>${shadow?`<ellipse cx="${f1(x)}" cy="${f1(y+2)}" rx="${f1(r*1.1)}" ry="${f1(r*.2)}" fill="#000" opacity=".38"/>`:''}${tuftS}${back}<path d="${d}" fill="${c}" stroke="${dk}" stroke-width="3"/><path d="${d}" fill="url(#${p}sh)"/><path d="${d}" fill="url(#${p}hl)"/><ellipse cx="${f1(x-r*.68)}" cy="${f1(top+r*.55)}" rx="${f1(r*.11)}" ry="${f1(r*.22)}" transform="rotate(28 ${f1(x-r*.68)} ${f1(top+r*.55)})" fill="#fff" opacity=".42"/>${blushS}${f}${sweatS}${front}</g>`;
}

function eyeGeo(x,y,w,h){const r=w/2,top=y-h;return {ey:top+r*.98,ex:r*.4,erx:r*.25,ery:r*.31,pr:r*.135}}
function splat(cx,cy,r,seed,n=16){const R=rnd(seed);const pts=[];for(let i=0;i<n;i++){const a=i/n*Math.PI*2;const rr=r*(.7+R()*.45)*(i%4===0?1.28:1);pts.push([cx+Math.cos(a)*rr,cy+Math.sin(a)*rr])}const m=(a,b)=>`${f1((a[0]+b[0])/2)} ${f1((a[1]+b[1])/2)}`;let d=`M${m(pts[n-1],pts[0])}`;for(let i=0;i<n;i++){const q=pts[(i+1)%n];d+=`Q${f1(pts[i][0])} ${f1(pts[i][1])} ${m(pts[i],q)}`}return d+'Z'}
function gear(cx,cy,ro,ri,n,hole){const st=Math.PI*2/n;let pts=[];for(let i=0;i<n;i++){const a=i*st;[[a-st*.25,ri],[a-st*.13,ro],[a+st*.13,ro],[a+st*.25,ri]].forEach(([aa,rr])=>pts.push(`${f1(cx+Math.cos(aa)*rr)} ${f1(cy+Math.sin(aa)*rr)}`))}return `M${pts.join('L')}ZM${cx+hole} ${cy}A${hole} ${hole} 0 1 0 ${cx-hole} ${cy}A${hole} ${hole} 0 1 0 ${cx+hole} ${cy}Z`}

const SC={};

/* ---------- مين فينا ---------- */
SC['meen-feena']=p=>{
 const D=lg(p+'bg',[[0,'#3b0e4a'],[.5,'#4b1046'],[1,'#13041b']])+lg(p+'bm',[[0,'#fff',.24],[1,'#fff',0]])+lg(p+'bmp',[[0,'#ff7ac6',.4],[1,'#ff7ac6',0]])+lg(p+'bmc',[[0,'#5fe3ff',.32],[1,'#5fe3ff',0]])+rg(p+'spot','#ffe3f4',.5,0)+rg(p+'bk','#ff8fd0',.32,0)+lg(p+'gold',[[0,'#fff1a8'],[.5,'#ffcc33'],[1,'#d99400']])+lg(p+'flr',[[0,'#26082f'],[1,'#0d0312']]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`;
 [[140,150,80],[690,110,100],[610,330,46],[170,420,54],[700,520,70],[120,300,30],[430,90,40]].forEach(([x,y,r])=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}bk)"/>`);
 s+=`<g class="a-swing" style="transform-origin:110px -20px;transform-box:view-box;animation-duration:7s"><polygon points="70,-20 150,-20 380,640 250,640" fill="url(#${p}bmp)"/></g>`;
 s+=`<g class="a-swing" style="transform-origin:690px -20px;transform-box:view-box;animation-duration:8s;animation-delay:-3s"><polygon points="650,-20 730,-20 550,640 420,640" fill="url(#${p}bmc)"/></g>`;
 s+=`<polygon points="352,-20 448,-20 640,650 160,650" fill="url(#${p}bm)"/>`;
 s+=`<rect y="600" width="800" height="200" fill="url(#${p}flr)"/><ellipse cx="400" cy="642" rx="270" ry="60" fill="url(#${p}spot)"/>`;
 s+=`<g class="a-hop" style="animation-delay:-.3s">`+bean(p,{x:292,y:612,w:84,h:104,c:'#ff8a3d',face:'laugh'})+`</g>`;
 s+=`<g class="a-hop" style="animation-delay:-.75s">`+bean(p,{x:510,y:612,w:84,h:104,c:'#a36bff',face:'laugh'})+`</g>`;
 s+=`<g class="a-wow">`+bean(p,{x:400,y:642,w:150,h:196,c:'#ffc23d',face:'wow',blush:true})+`</g>`;
 s+=`<g class="a-float"><g transform="rotate(-8 400 400)"><path d="M346 426L338 370L372 396L400 350L428 396L462 370L454 426Z" fill="url(#${p}gold)" stroke="#a86b00" stroke-width="3" stroke-linejoin="round"/><rect x="342" y="416" width="116" height="17" rx="7" fill="#ffcc33" stroke="#a86b00" stroke-width="3"/><circle cx="400" cy="350" r="8" fill="#ff4f7b"/><circle cx="338" cy="370" r="6.5" fill="#39d4ff"/><circle cx="462" cy="370" r="6.5" fill="#7cf29a"/><circle cx="400" cy="406" r="7" fill="#ff4f7b"/><circle cx="372" cy="408" r="4.5" fill="#fff" opacity=".8"/><circle cx="428" cy="408" r="4.5" fill="#fff" opacity=".8"/></g></g>`;
 s+=star4(326,340,13,'#fff','a-twinkle')+star4(478,330,10,'#fff','a-twinkle','animation-delay:-.8s')+star4(452,282,7,'#ffe7a0','a-twinkle','animation-delay:-1.5s');
 s+=`<g class="a-giggle">`+bean(p,{x:205,y:668,w:122,h:156,c:'#39d4ff',face:'laugh',arms:'pointR',tilt:-5})+`</g>`;
 s+=`<g class="a-giggle" style="animation-delay:-.2s">`+bean(p,{x:598,y:668,w:122,h:156,c:'#7cf29a',face:'laugh',arms:'pointL',tilt:5})+`</g>`;
 s+=`<g class="a-boing"><g class="a-float" style="animation-delay:-1s"><path d="M150 178h170a30 30 0 0 1 30 30v40a30 30 0 0 1-30 30h-60l-26 36-6-36h-78a30 30 0 0 1-30-30v-40a30 30 0 0 1 30-30z" fill="#fff"/><text x="235" y="253" text-anchor="middle" font-family="Lalezar" font-size="56" fill="#ff3d8b">هههه</text></g></g>`;
 s+=`<g class="a-boing" style="animation-delay:-1.2s"><g class="a-float" style="animation-delay:-2.2s"><path d="M488 150h150a30 30 0 0 1 30 30v36a30 30 0 0 1-30 30h-50l6 34-30-34h-76a30 30 0 0 1-30-30v-36a30 30 0 0 1 30-30z" fill="#fff"/><text x="563" y="224" text-anchor="middle" font-family="Lalezar" font-size="58" fill="#7b3bff">هو!</text></g></g>`;
 const R=rnd(7),cols=['#ffc23d','#39d4ff','#7cf29a','#ff7ac6','#fff'];
 for(let i=0;i<24;i++){const x=130+R()*540,y=80+R()*420,w=6+R()*9,a=R()*180;s+=`<g class="a-flut" style="animation-duration:${f1(1.6+R()*1.4)}s;animation-delay:-${f1(R()*2)}s"><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(w*.5)}" rx="1.5" fill="${cols[i%5]}" opacity="${f1(.45+R()*.5)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"/></g>`}
 return wrap(p,s,D);
};

/* ---------- الدخيل ---------- */
SC['between-us']=p=>{
 const D=lg(p+'bg',[[0,'#2b0b17'],[.62,'#15050c'],[1,'#070206']])+rgs(p+'beam',[[0,'#ff2d55',.42],[1,'#ff2d55',0]],'gradientUnits="userSpaceOnUse" cx="400" cy="40" r="660"')+rg(p+'aura','#ff2d55',.55,0)+lg(p+'metal',[[0,'#3a2a3c'],[1,'#140b16']])+rgs(p+'btn',[[0,'#ff9aac'],[.45,'#ff2d55'],[1,'#a3001f']],'cx=".38" cy=".3" r=".85"')+rgs(p+'space',[[0,'#2a3577'],[1,'#0a0d26']],'cx=".4" cy=".35" r=".8"')+lg(p+'strip',[[0,'#ff2d55',0],[.5,'#ff2d55',.32],[1,'#ff2d55',0]]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`;
 for(let x=100;x<800;x+=100)s+=`<line x1="${x}" y1="0" x2="${x}" y2="560" stroke="#fff" stroke-opacity=".035" stroke-width="2"/>`;
 s+=`<line x1="0" y1="150" x2="800" y2="150" stroke="#fff" stroke-opacity=".05" stroke-width="2"/><line x1="0" y1="440" x2="800" y2="440" stroke="#fff" stroke-opacity=".05" stroke-width="2"/>`;
 s+=`<rect y="196" width="800" height="80" fill="url(#${p}strip)"/><rect y="232" width="800" height="7" fill="#ff2d55" opacity=".6"/>`;
 [[168,330],[632,330]].forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y}" r="60" fill="#24141f" stroke="#4a2f42" stroke-width="6"/><circle cx="${x}" cy="${y}" r="45" fill="url(#${p}space)"/>`;const R=rnd(3+i);for(let k=0;k<10;k++){const a=R()*6.28,d=R()*37;s+=`<circle cx="${f1(x+Math.cos(a)*d)}" cy="${f1(y+Math.sin(a)*d)}" r="${f1(.8+R()*1.6)}" fill="#fff" opacity="${f1(.4+R()*.6)}"/>`}s+=`<path d="M${x-31} ${y-18}A37 37 0 0 1 ${x+6} ${y-37}" stroke="#fff" stroke-opacity=".35" stroke-width="5" fill="none" stroke-linecap="round"/>`;for(let k=0;k<8;k++){const a=k/8*6.283;s+=`<circle cx="${f1(x+Math.cos(a)*53)}" cy="${f1(y+Math.sin(a)*53)}" r="3" fill="#6a4a5f"/>`}});
 s+=`<g class="a-spin" style="transform-origin:400px 40px;transform-box:view-box;animation-duration:5s"><polygon points="400,40 -170,620 110,790" fill="url(#${p}beam)"/><polygon points="400,40 970,620 690,790" fill="url(#${p}beam)"/></g>`;
 s+=`<circle cx="400" cy="40" r="90" fill="url(#${p}aura)" class="a-pulse"/><rect x="366" y="0" width="68" height="30" rx="6" fill="#2a1a22"/><path d="M370 28A30 30 0 0 0 430 28Z" fill="#ff2d55"/><path d="M380 34A18 18 0 0 0 392 48" stroke="#fff" stroke-opacity=".55" stroke-width="4" fill="none" stroke-linecap="round"/>`;
 s+=`<rect y="560" width="800" height="240" fill="#0b0409"/><ellipse cx="400" cy="608" rx="340" ry="70" fill="#ff2d55" opacity=".08"/>`;
 s+=`<ellipse cx="400" cy="470" rx="135" ry="165" fill="url(#${p}aura)" class="a-pulse" style="animation-duration:2.2s"/>`;
 s+=`<g class="a-shiver">`+bean(p,{x:226,y:628,w:112,h:146,c:'#39a9ff',face:'worried',look:1})+`</g>`;
 s+=`<g class="a-shiver" style="animation-delay:-.07s">`+bean(p,{x:576,y:628,w:112,h:146,c:'#ffc23d',face:'scared',look:-1})+`</g>`;
 s+=bean(p,{x:400,y:612,w:134,h:184,c:'#2ee6c5',face:'evil'});
 s+=`<g class="a-float"><text x="222" y="452" text-anchor="middle" font-family="Lalezar" font-size="86" fill="#fff">؟</text></g><g class="a-float" style="animation-delay:-1.4s"><text x="586" y="446" text-anchor="middle" font-family="Lalezar" font-size="76" fill="#fff" opacity=".9">؟</text></g>`;
 s+=`<ellipse cx="400" cy="702" rx="322" ry="98" fill="#0a050b"/><ellipse cx="400" cy="678" rx="322" ry="94" fill="url(#${p}metal)" stroke="#4d3346" stroke-width="3"/><ellipse cx="400" cy="678" rx="262" ry="70" fill="none" stroke="#fff" stroke-opacity=".06" stroke-width="3"/>`;
 s+=`<circle cx="400" cy="642" r="125" fill="url(#${p}aura)" class="a-pulse" style="animation-duration:1.3s"/><ellipse cx="400" cy="664" rx="66" ry="20" fill="#241820"/><path d="M346 660Q348 612 400 610Q452 612 454 660Z" fill="url(#${p}btn)" stroke="#7a0016" stroke-width="3"/><ellipse cx="381" cy="628" rx="15" ry="8" fill="#fff" opacity=".55"/>`;
 s+=dots(21,14,120,680,380,560,1,2.4,'#ffb3c1',.15,.5);
 // blackout: the room goes dark, only eyes are left
 s+=`<rect class="a-dark" width="800" height="800" fill="#030007" opacity="0"/>`;
 let E='';
 [[226,628,112,146,1,.8],[576,628,112,146,-1,.7]].forEach(([x,y,w,h,lk,o])=>{const g=eyeGeo(x,y,w,h);[-1,1].forEach(sd=>{const cx=x+sd*g.ex;E+=`<g opacity="${o}"><ellipse cx="${f1(cx)}" cy="${f1(g.ey)}" rx="${f1(g.erx)}" ry="${f1(g.ery)}" fill="#e9e4ff"/><g class="pp" data-m="${f1(g.erx*.42)}"><circle cx="${f1(cx+lk*g.erx*.45)}" cy="${f1(g.ey)}" r="${f1(g.pr*.8)}" fill="#030007"/></g></g>`})});
 {const g=eyeGeo(400,612,134,184);[-1,1].forEach(sd=>{const cx=400+sd*g.ex;E+=`<circle cx="${f1(cx)}" cy="${f1(g.ey+g.ery*.2)}" r="${f1(g.erx*2.6)}" fill="url(#${p}aura)"/><ellipse cx="${f1(cx)}" cy="${f1(g.ey+g.ery*.3)}" rx="${f1(g.erx*1.05)}" ry="${f1(g.ery*.42)}" fill="#ff2a4a"/><ellipse cx="${f1(cx)}" cy="${f1(g.ey+g.ery*.3)}" rx="${f1(g.erx*.45)}" ry="${f1(g.ery*.18)}" fill="#ffd0d8"/>`})}
 s+=`<g class="a-eyes" opacity="0">${E}</g>`;
 return wrap(p,s,D);
};

/* ---------- تحديات السرعة ---------- */
SC['speed']=p=>{
 const D=rgs(p+'bg',[[0,'#4d3900'],[.5,'#1c1400'],[1,'#060400']],'cx=".5" cy=".42" r=".75"')+lg(p+'bolt',[[0,'#fff6b0'],[1,'#ffb300']])+lg(p+'ring',[[0,'#fff0a0'],[.45,'#ffd23c'],[1,'#a87800']],'x1="0" y1="0" x2="1" y2="1"')+rgs(p+'face',[[0,'#2c2300'],[1,'#0e0b00']],'cx=".4" cy=".35" r=".8"')+lg(p+'sl',[[0,'#ffd23c',0],[.65,'#ffd23c',.9],[1,'#ffd23c',0]],'x1="0" y1="0" x2="1" y2="0"');
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`;
 for(let i=0;i<24;i++){const a1=i/24*6.283,a2=a1+.09;s+=`<polygon points="420,380 ${f1(420+Math.cos(a1)*900)},${f1(380+Math.sin(a1)*900)} ${f1(420+Math.cos(a2)*900)},${f1(380+Math.sin(a2)*900)}" fill="#ffd23c" opacity="${i%2?.05:.025}"/>`}
 const R=rnd(11);let L='';for(let i=0;i<26;i++){const x=R()*800,y=60+R()*700,l=80+R()*220,w=2+R()*3,o=.12+R()*.4;[0,800].forEach(dx=>L+=`<rect x="${f1(x+dx)}" y="${f1(y)}" width="${f1(l)}" height="${f1(w)}" rx="${f1(w/2)}" fill="url(#${p}sl)" opacity="${f1(o)}"/>`)}
 s+=`<g class="a-slide">${L}</g>`;
 s+=`<g class="a-pulse" style="animation-duration:1.8s"><path d="M13 2 4 14h7l-1 8 9-12h-7z" transform="translate(118 150) scale(19)" fill="url(#${p}bolt)" opacity=".24"/></g>`;
 const cx=548,cy=318,Rr=150;
 s+=`<rect x="526" y="140" width="44" height="34" rx="8" fill="url(#${p}ring)" stroke="#7a5600" stroke-width="3"/><rect x="508" y="120" width="80" height="26" rx="13" fill="url(#${p}ring)" stroke="#7a5600" stroke-width="3"/><g transform="rotate(45 ${cx} ${cy})"><rect x="${cx-12}" y="${cy-Rr-26}" width="24" height="32" rx="6" fill="url(#${p}ring)" stroke="#7a5600" stroke-width="3"/></g><circle cx="${cx}" cy="${cy}" r="${Rr}" fill="url(#${p}ring)" stroke="#7a5600" stroke-width="4"/><circle cx="${cx}" cy="${cy}" r="${Rr-22}" fill="url(#${p}face)"/>`;
 for(let i=0;i<60;i++){const a=i/60*6.283-1.5708,maj=i%5===0,r1=Rr-30,r2=r1-(maj?16:8);s+=`<line x1="${f1(cx+Math.cos(a)*r1)}" y1="${f1(cy+Math.sin(a)*r1)}" x2="${f1(cx+Math.cos(a)*r2)}" y2="${f1(cy+Math.sin(a)*r2)}" stroke="#ffd23c" stroke-opacity="${maj?.9:.35}" stroke-width="${maj?4:2}" stroke-linecap="round"/>`}
 const ar=86,circ=2*Math.PI*ar;
 s+=`<circle cx="${cx}" cy="${cy}" r="${ar}" fill="none" stroke="#ff4d6a" stroke-opacity=".9" stroke-width="12" stroke-linecap="round" stroke-dasharray="${f1(circ*.38)} ${f1(circ)}" transform="rotate(-90 ${cx} ${cy})"/>`;
 s+=`<g class="a-tick" style="transform-origin:${cx}px ${cy}px;transform-box:view-box"><line x1="${cx}" y1="${cy+22}" x2="${cx}" y2="${cy-104}" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g><circle cx="${cx}" cy="${cy}" r="13" fill="#ffd23c" stroke="#7a5600" stroke-width="3"/><path d="M${cx-108} ${cy-40}A118 118 0 0 1 ${cx-30} ${cy-112}" stroke="#fff" stroke-opacity=".18" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 [0,.8,1.6].forEach(dl=>s+=`<circle cx="612" cy="566" r="30" fill="none" stroke="#ffd23c" stroke-width="4" class="a-ring" style="animation-delay:-${dl}s"/>`);
 s+=`<circle cx="612" cy="566" r="13" fill="#ffd23c"/><circle cx="612" cy="566" r="5" fill="#fff"/>`;
 const bx=290,by=630,bw=132,bh=170;
 [[-150,.035],[-100,.06],[-50,.09]].forEach(([dx,o])=>s+=`<path d="${beanPath(bx+dx,by,bw,bh)}" fill="#ff4f7b" opacity="${o}" transform="rotate(10 ${bx+dx} ${by})"/>`);
 s+=`<g stroke="#fff" stroke-linecap="round" opacity=".55"><line x1="178" y1="520" x2="112" y2="520" stroke-width="7"/><line x1="166" y1="562" x2="122" y2="562" stroke-width="5"/><line x1="190" y1="478" x2="142" y2="478" stroke-width="4"/></g>`;
 s+=bean(p,{x:bx,y:by,w:bw,h:bh,c:'#ff4f7b',face:'determined',look:1,arms:'run',tilt:10,sweat:true});
 s+=`<g class="a-float"><rect x="150" y="170" width="112" height="60" rx="30" fill="#ffd23c"/><text x="206" y="213" text-anchor="middle" direction="ltr" font-family="'Cairo',system-ui,sans-serif" font-weight="700" font-size="36" fill="#1a1300">+3</text></g>`;
 s+=star4(432,196,14,'#fff6c8','a-twinkle')+star4(668,470,10,'#fff','a-twinkle','animation-delay:-.7s')+star4(214,330,9,'#fff6c8','a-twinkle','animation-delay:-1.3s');
 return wrap(p,s,D);
};

/* ---------- الصيّاد ---------- */
SC['sayyad']=p=>{
 const D=lg(p+'wl',[[0,'#2e2414'],[1,'#120d07']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'wr',[[0,'#120d07'],[1,'#2e2414']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'fl',[[0,'#0f0b06'],[1,'#2a2012']])+rg(p+'tg','#ffb347',.5,0)+lg(p+'fm',[[0,'#fff4c8'],[.45,'#ffb347'],[1,'#ff4d1f']])+lg(p+'cone',[[0,'#ffd27a',.6],[1,'#ffd27a',0]],'gradientUnits="userSpaceOnUse" x1="372" y1="526" x2="400" y2="340"')+rg(p+'eg','#ff8a1f',.95,0)+rg(p+'fog','#c9b28a',.2,0)+lg(p+'gold',[[0,'#fff1a8'],[1,'#d99400']]);
 let s=`<rect width="800" height="800" fill="#0b0805"/>`;
 s+=`<polygon points="0,0 800,0 480,280 320,280" fill="#0e0a06"/><polygon points="0,0 320,280 320,440 0,800" fill="url(#${p}wl)"/><polygon points="800,0 480,280 480,440 800,800" fill="url(#${p}wr)"/><polygon points="0,800 320,440 480,440 800,800" fill="url(#${p}fl)"/><rect x="320" y="280" width="160" height="160" fill="#1a140b"/><path d="M336 440V330Q400 272 464 330V440Z" fill="#020101"/>`;
 const ts=[0,.16,.32,.48,.64,.8,1];let w='';
 for(let k=1;k<ts.length-1;k++){const t=ts[k];w+=`<line x1="0" y1="${f1(800*t)}" x2="320" y2="${f1(280+160*t)}"/><line x1="800" y1="${f1(800*t)}" x2="480" y2="${f1(280+160*t)}"/>`}
 for(let k=0;k<ts.length-1;k++){const t0=ts[k],t1=ts[k+1];(k%2?[70,170,260]:[120,215,290]).forEach(x=>{const fr=x/320;const y0=800*t0+(280+160*t0-800*t0)*fr,y1=800*t1+(280+160*t1-800*t1)*fr;w+=`<line x1="${x}" y1="${f1(y0)}" x2="${x}" y2="${f1(y1)}"/><line x1="${800-x}" y1="${f1(y0)}" x2="${800-x}" y2="${f1(y1)}"/>`})}
 s+=`<g stroke="#000" stroke-opacity=".38" stroke-width="3">${w}</g>`;
 [[84,430],[716,430]].forEach(([x,y])=>s+=`<g stroke="#d4a24a" stroke-opacity=".3" stroke-width="6" fill="none" stroke-linecap="round"><ellipse cx="${x}" cy="${y-30}" rx="12" ry="16"/><line x1="${x}" y1="${y-14}" x2="${x}" y2="${y+40}"/><line x1="${x-22}" y1="${y-4}" x2="${x+22}" y2="${y-4}"/></g>`);
 [[146,300],[654,300]].forEach(([x,y],i)=>{s+=`<circle cx="${x}" cy="${y-24}" r="160" fill="url(#${p}tg)" class="a-pulse" style="animation-duration:${i?1.7:1.3}s"/><path d="M${x-12} ${y+44}L${x-8} ${y}H${x+8}L${x+12} ${y+44}Z" fill="#3a2a15"/><path d="M${x-17} ${y}H${x+17}L${x+12} ${y+11}H${x-12}Z" fill="#5a4220"/><g class="a-flicker" style="transform-origin:${x}px ${y}px;transform-box:view-box;animation-delay:-${i*.4}s"><path d="M${x} ${y}C${x-24} ${y-12} ${x-15} ${y-42} ${x} ${y-66}C${x+15} ${y-42} ${x+24} ${y-12} ${x} ${y}Z" fill="url(#${p}fm)"/><path d="M${x} ${y-2}C${x-9} ${y-10} ${x-6} ${y-25} ${x} ${y-36}C${x+6} ${y-25} ${x+9} ${y-10} ${x} ${y-2}Z" fill="#fff8dc"/></g>`});
 for(let i=0;i<8;i++){const t=i/8;const x=330+t*60+(i%2?13:-13)*(1-t*.6),y=770-t*290;s+=`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(10*(1-t*.6))}" ry="${f1(5*(1-t*.6))}" fill="#000" opacity=".4"/>`}
 const mx=400,myy=528,mw=128,mh=188,mt=myy-mh,md=beanPath(mx,myy,mw,mh),cid=p+'mm';
 s+=`<ellipse cx="${mx}" cy="${myy+3}" rx="78" ry="14" fill="#000" opacity=".55"/>`;
 s+=`<g class="a-swing" style="transform-origin:${mx+50}px ${mt+122}px;transform-box:view-box;animation-duration:3s"><path d="M${mx+50} ${mt+122}C${mx+92} ${mt+150} ${mx+72} ${mt+192} ${mx+114} ${mt+224}" stroke="#cbbd9c" stroke-width="12" fill="none" stroke-linecap="round"/></g>`;
 s+=`<path d="${md}" fill="#d6c8a8" stroke="#8f805f" stroke-width="3"/><clipPath id="${cid}"><path d="${md}"/></clipPath><g clip-path="url(#${cid})">`;
 for(let i=0;i<12;i++){const y=mt+12+i*16;s+=`<path d="M${mx-80} ${y+(i%2?10:-6)}L${mx+80} ${y+(i%2?-8:12)}" stroke="#a8987a" stroke-width="4" opacity=".9"/><path d="M${mx-80} ${y+(i%2?16:0)}L${mx+80} ${y+(i%2?-2:18)}" stroke="#efe5cf" stroke-width="3" opacity=".55"/>`}
 s+=`<rect x="${mx-70}" y="${mt+44}" width="140" height="34" fill="#140d06"/><path d="${md}" fill="url(#${p}sh)"/></g>`;
 s+=`<circle cx="${mx-22}" cy="${mt+61}" r="28" fill="url(#${p}eg)" class="a-pulse"/><circle cx="${mx+22}" cy="${mt+61}" r="28" fill="url(#${p}eg)" class="a-pulse"/><circle cx="${mx-22}" cy="${mt+61}" r="7" fill="#ffe08a"/><circle cx="${mx+22}" cy="${mt+61}" r="7" fill="#ffe08a"/>`;
 const arm=(sx,ex)=>`<path d="M${sx} ${mt+98}L${ex} ${mt+116}" stroke="#8f805f" stroke-width="34" stroke-linecap="round"/><path d="M${sx} ${mt+98}L${ex} ${mt+116}" stroke="#d6c8a8" stroke-width="27" stroke-linecap="round"/><path d="M${(sx+ex)/2-6} ${mt+92}L${(sx+ex)/2+6} ${mt+122}M${ex+(ex<sx?14:-14)} ${mt+100}L${ex+(ex<sx?20:-20)} ${mt+128}" stroke="#a8987a" stroke-width="4"/>`;
 s+=arm(mx-50,mx-118)+arm(mx+50,mx+118);
 s+=`<polygon points="372,527 296,332 522,384" fill="url(#${p}cone)" style="mix-blend-mode:screen"/>`;
 s+=`<g><circle cx="560" cy="642" r="13" fill="url(#${p}gold)" stroke="#8a5a00" stroke-width="2"/><circle cx="584" cy="650" r="11" fill="url(#${p}gold)" stroke="#8a5a00" stroke-width="2"/><circle cx="571" cy="628" r="10" fill="url(#${p}gold)" stroke="#8a5a00" stroke-width="2"/></g>`+star4(598,616,13,'#fff6c8','a-twinkle');
 s+=`<g transform="rotate(-20 612 566)"><circle cx="594" cy="566" r="12" fill="none" stroke="#e8b04a" stroke-width="6"/><rect x="605" y="563" width="42" height="6" rx="3" fill="#e8b04a"/><rect x="636" y="563" width="6" height="15" fill="#e8b04a"/><rect x="625" y="563" width="6" height="10" fill="#e8b04a"/></g>`+star4(650,548,9,'#fff6c8','a-twinkle','animation-delay:-1s');
 s+=bean(p,{x:250,y:640,w:118,h:150,c:'#39d4ff',face:'scared',look:1,arms:'pointR',tilt:-6});
 s+=`<g transform="rotate(-32 352 539)"><rect x="328" y="530" width="46" height="18" rx="5" fill="#3a3a48" stroke="#1d1d26" stroke-width="2"/><rect x="371" y="527" width="9" height="24" rx="3" fill="#fff1c2"/></g>`;
 s+=`<g class="a-drift"><ellipse cx="260" cy="732" rx="380" ry="80" fill="url(#${p}fog)"/><ellipse cx="620" cy="702" rx="320" ry="70" fill="url(#${p}fog)"/></g><g class="a-drift" style="animation-direction:alternate-reverse;animation-duration:11s"><ellipse cx="420" cy="764" rx="420" ry="70" fill="url(#${p}fog)"/></g>`;
 s+=dots(5,16,150,650,200,620,1,2.2,'#ffcf8a',.15,.55);
 return wrap(p,s,D);
};

/* ---------- تصرّف طبيعي ---------- */
SC['act-normal']=p=>{
 const L=(a,h)=>[110+290*a,555-145*a-h],W=(a,h)=>[400+290*a,410+145*a-h];
 const P=pts=>pts.map(q=>`${f1(q[0])},${f1(q[1])}`).join(' ');
 const D=lg(p+'wl',[[0,'#3d2466'],[1,'#2a1749']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'wr',[[0,'#24143f'],[1,'#190d2e']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'fl',[[0,'#5a3488'],[1,'#3a2060']])+rg(p+'lamp','#ffcf7a',.5,0)+lg(p+'moon',[[0,'#bfe3ff'],[1,'#4f6fc8']])+rg(p+'bg','#5a2f9a',.45,0)+lg(p+'gem',[[0,'#e8fbff'],[.5,'#5fe3ff'],[1,'#1f8fd6']],'x1="0" y1="0" x2="1" y2="1"')+lg(p+'gold',[[0,'#fff1a8'],[1,'#c98a10']]);
 let s=`<rect width="800" height="800" fill="#0e0719"/><circle cx="400" cy="420" r="420" fill="url(#${p}bg)"/>`;
 s+=`<polygon points="${P([[110,555],[400,410],[400,150],[110,295]])}" fill="url(#${p}wl)"/><polygon points="${P([[400,410],[690,555],[690,295],[400,150]])}" fill="url(#${p}wr)"/><polygon points="${P([[110,555],[400,410],[690,555],[400,700]])}" fill="url(#${p}fl)"/>`;
 let pat='';for(let a=.06;a<.97;a+=.085)for(let h=30;h<250;h+=38)pat+=`<circle cx="${f1(L(a,h)[0])}" cy="${f1(L(a,h)[1])}" r="2.6"/>`;s+=`<g fill="#fff" opacity=".06">${pat}</g>`;
 let st='';for(let a=.05;a<1;a+=.09)st+=`<line x1="${f1(W(a,0)[0])}" y1="${f1(W(a,0)[1])}" x2="${f1(W(a,258)[0])}" y2="${f1(W(a,258)[1])}"/>`;s+=`<g stroke="#fff" stroke-opacity=".035" stroke-width="9">${st}</g>`;
 let tl='';for(let i=1;i<7;i++){const t=i/7;tl+=`<line x1="${f1(110+290*t)}" y1="${f1(555-145*t)}" x2="${f1(400+290*t)}" y2="${f1(700-145*t)}"/><line x1="${f1(110+290*t)}" y1="${f1(555+145*t)}" x2="${f1(400+290*t)}" y2="${f1(410+145*t)}"/>`}
 s+=`<g stroke="#fff" stroke-opacity=".07" stroke-width="2">${tl}</g>`;
 s+=`<polyline points="110,555 400,410 690,555" fill="none" stroke="#1a0e2c" stroke-width="10"/><polyline points="110,295 400,150 690,295" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="3"/><line x1="400" y1="150" x2="400" y2="410" stroke="#000" stroke-opacity=".3" stroke-width="3"/>`;
 s+=`<polygon points="${P([L(.27,112),L(.67,112),L(.67,228),L(.27,228)])}" fill="url(#${p}gold)" stroke="#7a4a0c" stroke-width="3"/><polygon points="${P([L(.3,122),L(.64,122),L(.64,218),L(.3,218)])}" fill="#27426f"/><polygon points="${P([L(.3,122),L(.4,168),L(.47,140),L(.56,186),L(.64,150),L(.64,122)])}" fill="#5ec38a"/><circle cx="${f1(L(.52,198)[0])}" cy="${f1(L(.52,198)[1])}" r="10" fill="#ffd23c"/>`;
 s+=`<polygon points="${P([W(.34,112),W(.68,112),W(.68,236),W(.34,236)])}" fill="url(#${p}moon)" stroke="#e4d8ff" stroke-width="6" stroke-linejoin="round"/><circle cx="${f1(W(.58,200)[0])}" cy="${f1(W(.58,200)[1])}" r="15" fill="#fff7d6"/><line x1="${f1(W(.51,112)[0])}" y1="${f1(W(.51,112)[1])}" x2="${f1(W(.51,236)[0])}" y2="${f1(W(.51,236)[1])}" stroke="#e4d8ff" stroke-width="5"/><line x1="${f1(W(.34,174)[0])}" y1="${f1(W(.34,174)[1])}" x2="${f1(W(.68,174)[0])}" y2="${f1(W(.68,174)[1])}" stroke="#e4d8ff" stroke-width="5"/>`;
 s+=`<polygon points="468,512 566,561 508,590 410,541" fill="#bcd6ff" opacity=".13"/>`;
 s+=`<polygon points="400,505 515,562 400,619 285,562" fill="#8a46b8" opacity=".55" stroke="#d6a8ff" stroke-opacity=".45" stroke-width="3" stroke-dasharray="10 8"/>`;
 s+=`<circle cx="186" cy="388" r="150" fill="url(#${p}lamp)" class="a-pulse" style="animation-duration:3.4s"/><line x1="186" y1="526" x2="186" y2="404" stroke="#2a1a3a" stroke-width="6"/><ellipse cx="186" cy="528" rx="24" ry="8" fill="#2a1a3a"/><path d="M160 404H212L202 370H170Z" fill="#ffcf7a" stroke="#c98a10" stroke-width="2"/>`;
 const bx=560,byy=520,bs=42,bh=56;
 s+=`<polygon points="${bx-bs},${byy} ${bx},${byy+bs/2} ${bx},${byy+bs/2+bh} ${bx-bs},${byy+bh}" fill="#2c1a48"/><polygon points="${bx},${byy+bs/2} ${bx+bs},${byy} ${bx+bs},${byy+bh} ${bx},${byy+bs/2+bh}" fill="#1f1236"/><polygon points="${bx},${byy-bs/2} ${bx+bs},${byy} ${bx},${byy+bs/2} ${bx-bs},${byy}" fill="#5a3a8a"/><ellipse cx="${bx}" cy="${byy-4}" rx="17" ry="8" fill="none" stroke="#ffd23c" stroke-width="2.5" stroke-dasharray="5 4"/>`;
 s+=bean(p,{x:330,y:508,w:70,h:92,c:'#3ee08f',face:'happy'});
 s+=bean(p,{x:244,y:604,w:84,h:110,c:'#ff5a6a',face:'happy',look:-1});
 s+=bean(p,{x:588,y:634,w:88,h:116,c:'#a96bff',face:'sly',look:-1,sweat:true});
 s+=`<g class="a-bob" style="animation-duration:1.6s"><polygon points="642,560 660,578 642,604 624,578" fill="url(#${p}gem)" stroke="#0f6aa8" stroke-width="2"/><path d="M624 578H660M642 560L636 578L642 604L648 578Z" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none"/></g>`+star4(664,552,11,'#fff','a-twinkle')+star4(620,548,6,'#fff','a-twinkle','animation-delay:-1s');
 s+=bean(p,{x:458,y:658,w:84,h:110,c:'#ffc23d',face:'happy',look:1});
 const note=(x,y)=>`<g fill="#ffe7a0"><ellipse cx="${x}" cy="${y}" rx="8" ry="6" transform="rotate(-20 ${x} ${y})"/><rect x="${x+5}" y="${y-28}" width="3.5" height="28"/><path d="M${x+5} ${y-28}q12 4 14 14" stroke="#ffe7a0" stroke-width="3.5" fill="none"/></g>`;
 s+=`<g class="a-rise">${note(512,560)}</g><g class="a-rise" style="animation-delay:-1.5s">${note(532,530)}</g>`;
 return wrap(p,s,D);
};

/* ---------- على الموجة ---------- */
SC['ala-almawja']=p=>{
 const C=[400,470],R=250,r0=72,pt=(a,rr)=>[C[0]+rr*Math.cos(a*Math.PI/180),C[1]+rr*Math.sin(a*Math.PI/180)];
 const wedge=(a0,a1,ra,rb,fill,ex='')=>{const A=pt(a0,rb),B=pt(a1,rb),Cc=pt(a1,ra),Dd=pt(a0,ra);return `<path d="M${f1(A[0])} ${f1(A[1])}A${rb} ${rb} 0 0 1 ${f1(B[0])} ${f1(B[1])}L${f1(Cc[0])} ${f1(Cc[1])}A${ra} ${ra} 0 0 0 ${f1(Dd[0])} ${f1(Dd[1])}Z" fill="${fill}" ${ex}/>`};
 const D=lg(p+'bg',[[0,'#021019'],[.55,'#05283a'],[1,'#0a4256']])+rg(p+'gl','#3fd8ff',.28,0)+lg(p+'card',[[0,'#ffffff'],[1,'#e8f6ff']]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`+dots(31,34,20,780,10,380,1,2.2,'#bfefff',.2,.8);
 s+=`<circle cx="400" cy="470" r="380" fill="url(#${p}gl)"/>`;
 s+=wedge(180,360,0,R+24,'#071a27','stroke="#1e5670" stroke-width="4"');
 for(let i=0;i<9;i++){const t=i/8;const col=t<.5?lerpC('#2f9bff','#8d7dff',t*2):lerpC('#8d7dff','#ff5a8a',(t-.5)*2);s+=wedge(180+i*20,200+i*20,r0,R,col,'opacity=".55"')}
 const c0=304;[[c0-24,c0-16,'#7cf29a','2'],[c0-16,c0-8,'#ff9a3c','3'],[c0-8,c0+8,'#ffd23c','4'],[c0+8,c0+16,'#ff9a3c','3'],[c0+16,c0+24,'#7cf29a','2']].forEach(([a,b,col,n])=>{s+=wedge(a,b,r0+10,R+12,col);const m=pt((a+b)/2,R-34);s+=`<text x="${f1(m[0])}" y="${f1(m[1]+9)}" text-anchor="middle" font-family="'Cairo',system-ui,sans-serif" font-weight="700" font-size="26" fill="#0b2233">${n}</text>`});
 for(let a=180;a<=360;a+=10){const A=pt(a,R+14),B=pt(a,R+24);s+=`<line x1="${f1(A[0])}" y1="${f1(A[1])}" x2="${f1(B[0])}" y2="${f1(B[1])}" stroke="#7fd8ff" stroke-opacity=".5" stroke-width="3" stroke-linecap="round"/>`}
 s+=`<text x="168" y="520" text-anchor="middle" font-family="Lalezar" font-size="38" fill="#7fd8ff">بارد</text><text x="632" y="520" text-anchor="middle" font-family="Lalezar" font-size="38" fill="#ff8aa8">حار</text>`;
 s+=`<g class="a-needle" style="transform-origin:400px 470px;transform-box:view-box"><g transform="rotate(34 400 470)"><polygon points="393,470 407,470 400,232" fill="#ff4d6a" stroke="#a3001f" stroke-width="2" stroke-linejoin="round"/></g></g><circle cx="400" cy="470" r="30" fill="#f4f1ff" stroke="#0b2233" stroke-width="6"/><circle cx="400" cy="470" r="10" fill="#ff4d6a"/>`;
 s+=`<g class="a-float"><g transform="rotate(-3 400 160)"><rect x="294" y="112" width="212" height="104" rx="22" fill="#000" opacity=".25" transform="translate(6 8)"/><rect x="294" y="112" width="212" height="104" rx="22" fill="url(#${p}card)"/><text x="400" y="146" text-anchor="middle" font-family="Lalezar" font-size="22" fill="#3fa8d6">التلميح</text><text x="400" y="198" text-anchor="middle" font-family="Lalezar" font-size="56" fill="#0b2233">شاي</text></g></g>`;
 s+=bean(p,{x:236,y:700,w:100,h:130,c:'#3fa9ff',face:'determined',look:1});
 s+=bean(p,{x:564,y:700,w:100,h:130,c:'#ff8a3d',face:'determined',look:-1});
 s+=bean(p,{x:326,y:722,w:90,h:118,c:'#6cc6ff',face:'worried',look:1});
 s+=bean(p,{x:474,y:722,w:90,h:118,c:'#ffab5c',face:'happy',look:-1});
 const wave=(y,a,l)=>{let d=`M0 ${y}`;for(let x=0;x<1600;x+=l)d+=`q${l/4} ${-a} ${l/2} 0t${l/2} 0`;return d+`V800H0Z`};
 s+=`<g class="a-slide" style="animation-duration:7s"><path d="${wave(742,14,200)}" fill="#3fd8ff" opacity=".16"/></g><g class="a-slide" style="animation-duration:4.5s"><path d="${wave(766,10,160)}" fill="#3fd8ff" opacity=".26"/></g>`;
 return wrap(p,s,D);
};

/* ---------- دبّوس ---------- */
SC['dabbous']=p=>{
 const G=[400,430],r=220,gc=p+'gc';
 const D=rgs(p+'bg',[[0,'#0d5640'],[.55,'#063024'],[1,'#02140f']],'cx=".5" cy=".5" r=".75"')+rgs(p+'oc',[[0,'#3ce6c0'],[.5,'#0f8a6e'],[1,'#053d33']],'cx=".38" cy=".32" r=".75"')+rgs(p+'shd',[[0,'#fff',.22],[.45,'#fff',0],[.8,'#000',.15],[1,'#000',.55]],'cx=".32" cy=".28" r=".85"')+rgs(p+'atm',[[.7,'#7cf29a',0],[.77,'#7cf29a',.32],[1,'#7cf29a',0]],'gradientUnits="userSpaceOnUse" cx="400" cy="430" r="310"')+rgs(p+'pin',[[0,'#ff9aa5'],[.5,'#ff3d55'],[1,'#b0122c']],'cx=".35" cy=".3" r=".8"');
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`+dots(41,40,10,790,10,790,.8,2,'#d8fff0',.15,.7);
 s+=`<circle cx="400" cy="430" r="310" fill="url(#${p}atm)"/><circle cx="400" cy="430" r="${r}" fill="url(#${p}oc)"/>`;
 const cont=`<path d="M120 236q60-20 92 18q20 40-10 70q-30 22-18 60q12 40 42 70q20 30-12 62q-30 20-52-12q-30-50-40-102q-20-60-30-98q-8-44 28-68z"/><path d="M382 252q52-22 92 10q20 30-10 50q42 20 52 72q8 60-32 110q-30 40-62 30q-30-20-30-72q0-40-30-60q-30-30 0-80q10-32 20-60z"/><path d="M528 222q92-30 172 12q40 30 10 60q-30 22-82 10q-20 30 10 60q-30 30-72 10q-40-20-58-62q-20-50 20-90z"/><path d="M604 474q42-20 72 0q20 30-10 52q-42 20-72 0q-10-32 10-52z"/><path d="M250 560q30-10 50 6q10 20-12 30q-30 10-44-8q-6-18 6-28z"/>`;
 s+=`<clipPath id="${gc}"><circle cx="400" cy="430" r="${r}"/></clipPath><g clip-path="url(#${gc})"><g class="a-globe"><g fill="#6fe39a" stroke="#3fb874" stroke-width="4">${cont}<g transform="translate(800 0)">${cont}</g></g></g>`;
 [-150,-75,0,75,150].forEach(dy=>{const rx=Math.sqrt(r*r-dy*dy);s+=`<ellipse cx="400" cy="${430+dy}" rx="${f1(rx)}" ry="10" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/>`});
 [220,150,75].forEach(rx=>s+=`<ellipse cx="400" cy="430" rx="${rx}" ry="${r}" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="2"/>`);
 s+=`</g><circle cx="400" cy="430" r="${r}" fill="url(#${p}shd)"/><circle cx="400" cy="430" r="${r}" fill="none" stroke="#c8ffe6" stroke-opacity=".3" stroke-width="3"/>`;
 s+=`<path d="M218 268Q320 150 478 330" stroke="#fff" stroke-opacity=".55" stroke-width="3.5" fill="none" stroke-dasharray="9 9" class="a-dash" stroke-linecap="round"/>`;
 [0,1.2].forEach(dl=>s+=`<circle cx="482" cy="338" r="12" fill="none" stroke="#ff5a6a" stroke-width="3" class="a-ring" style="animation-delay:-${dl}s"/>`);
 s+=`<ellipse cx="487" cy="341" rx="15" ry="5" fill="#000" opacity=".4"/><g class="a-bob"><line x1="482" y1="338" x2="506" y2="262" stroke="#dfe3ee" stroke-width="7" stroke-linecap="round"/><circle cx="511" cy="240" r="36" fill="url(#${p}pin)" stroke="#8e0c22" stroke-width="3"/><ellipse cx="498" cy="227" rx="11" ry="7" fill="#fff" opacity=".75" transform="rotate(-30 498 227)"/></g>`;
 const flag=(x,y,rot,inner,id,torn)=>`<g class="a-float" style="animation-delay:${(-x/100).toFixed(1)}s"><g transform="translate(${x} ${y}) rotate(${rot})"><clipPath id="${id}"><polygon points="${torn}"/></clipPath><g clip-path="url(#${id})">${inner}</g><polygon points="${torn}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/></g></g>`;
 const tornR='0,0 108,0 116,10 104,20 118,32 106,44 116,56 108,72 0,72',tornL='10,0 120,0 120,72 12,72 2,60 14,48 0,36 12,24 0,12';
 s+=flag(176,196,-12,`<rect width="120" height="24" fill="#111"/><rect y="24" width="120" height="24" fill="#fff"/><rect y="48" width="120" height="24" fill="#1f9e4a"/><polygon points="0,0 52,36 0,72" fill="#d8202c"/><circle cx="15" cy="36" r="4.5" fill="#fff"/>`,p+'fa',tornR);
 s+=flag(548,560,10,`<rect width="120" height="72" fill="#fafafa"/><circle cx="62" cy="36" r="19" fill="#d8202c"/>`,p+'fb',tornL);
 s+=flag(150,520,8,`<rect width="120" height="72" fill="#1f9e4a"/><polygon points="60,8 112,36 60,64 8,36" fill="#ffd23c"/><circle cx="60" cy="36" r="15" fill="#1d3a8f"/>`,p+'fc',tornR);
 s+=`<g class="a-spin" style="animation-duration:40s"><g opacity=".6">${star4(640,176,36,'#e8c06a')}<path d="M640 156L646 176L640 196L634 176Z" fill="#8a6a1a"/><circle cx="640" cy="176" r="44" fill="none" stroke="#e8c06a" stroke-opacity=".5" stroke-width="2"/></g></g>`;
 return wrap(p,s,D);
};

/* ---------- معركة الورقة ---------- */
SC['fold-battle']=p=>{
 const D=lg(p+'desk',[[0,'#161c38'],[1,'#070a16']])+rg(p+'lamp','#ffe2a8',.2,0)+lg(p+'pl',[[0,'#f6f0e2'],[1,'#e4dcc8']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'pr',[[0,'#cfc6ad'],[.35,'#efe8d6'],[1,'#fbf7ec']],'x1="0" y1="0" x2="1" y2="0"')+lg(p+'pen',[[0,'#2a3a9a'],[1,'#141c5c']]);
 const pl=p+'pl_',pr=p+'pr_';
 const inkB='#1d33c9',inkR='#c4302b';
 let s=`<rect width="800" height="800" fill="url(#${p}desk)"/><circle cx="660" cy="110" r="420" fill="url(#${p}lamp)"/>`;
 for(let i=0;i<9;i++)s+=`<path d="M-20 ${80+i*90}q200 -20 420 10t440 -10" stroke="#fff" stroke-opacity=".025" stroke-width="2" fill="none"/>`;
 s+=`<polygon points="150,200 420,182 700,150 688,640 420,676 160,692" fill="#000" opacity=".22"/><polygon points="156,206 420,190 690,158 680,632 420,668 164,684" fill="#000" opacity=".25"/>`;
 const lines=(x0,x1,slope)=>{let o='';for(let y=212;y<700;y+=32)o+=`<line x1="${x0}" y1="${y}" x2="${x1}" y2="${f1(y+(x1-x0)*slope)}"/>`;return `<g stroke="#6f8fd8" stroke-opacity=".5" stroke-width="2">${o}</g>`};
 s+=`<clipPath id="${pl}"><polygon points="140,190 400,170 400,650 150,670"/></clipPath><polygon points="140,190 400,170 400,650 150,670" fill="url(#${p}pl)"/><g clip-path="url(#${pl})">${lines(130,410,-20/260)}<line x1="196" y1="186" x2="204" y2="670" stroke="#e05a5a" stroke-opacity=".65" stroke-width="2.5"/>`;
 const dood=(c,inner)=>`<g stroke="${c}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" fill="none">${inner}</g>`;
 const tank=(x,y,c,dir=1)=>dood(c,`<path d="M${x-55} ${y}h110q8 0 8 8v14q0 8-8 8h-110q-8 0-8-8v-14q0-8 8-8z"/><path d="M${x-25} ${y}q0-22 25-22t25 22"/><line x1="${x+dir*20}" y1="${y-12}" x2="${x+dir*68}" y2="${y-22}"/>${[-42,-20,2,24,44].map(k=>`<circle cx="${x+k}" cy="${y+30}" r="7"/>`).join('')}`);
 const soldier=(x,y,c,dir=1)=>dood(c,`<circle cx="${x}" cy="${y-30}" r="8"/><line x1="${x}" y1="${y-22}" x2="${x}" y2="${y}"/><line x1="${x}" y1="${y}" x2="${x-8}" y2="${y+16}"/><line x1="${x}" y1="${y}" x2="${x+8}" y2="${y+16}"/><line x1="${x}" y1="${y-14}" x2="${x+dir*14}" y2="${y-10}"/><line x1="${x+dir*6}" y1="${y-6}" x2="${x+dir*26}" y2="${y-16}"/>`);
 const plane=(x,y,c,dir=1)=>dood(c,`<path d="M${x-30*dir} ${y+6}L${x+32*dir} ${y-4}"/><path d="M${x-2*dir} ${y-20}L${x+8*dir} ${y+22}"/><path d="M${x-28*dir} ${y-6}L${x-32*dir} ${y+12}"/>`);
 s+=tank(262,300,inkB)+plane(338,246,inkB)+soldier(222,476,inkB)+soldier(318,486,inkB)+soldier(254,560,inkB);
 s+=`<path d="${splat(282,462,50,9)}" fill="#14218f" opacity=".93"/>`+[[214,430,8],[346,420,7],[330,520,9],[236,516,6],[356,474,5],[208,470,5]].map(([x,y,rr])=>`<circle cx="${x}" cy="${y}" r="${rr}" fill="#14218f" opacity=".9"/>`).join('');
 s+=`<path d="M276 508q-4 20 2 30q8 6 6-10z" fill="#14218f" opacity=".9"/>`;
 s+=dood('#14218f',[0,1,2,3,4,5,6,7].map(i=>{const a=i/8*6.283+.3;return `<line x1="${f1(282+Math.cos(a)*74)}" y1="${f1(462+Math.sin(a)*74)}" x2="${f1(282+Math.cos(a)*92)}" y2="${f1(462+Math.sin(a)*92)}"/>`}).join(''));
 s+=`<text x="330" y="404" font-family="Lalezar" font-size="36" fill="#14218f" transform="rotate(-12 330 404)">بووم!</text></g>`;
 s+=`<g class="a-fold" style="transform-origin:400px 410px;transform-box:view-box"><clipPath id="${pr}"><polygon points="400,170 640,130 660,600 400,650"/></clipPath><polygon points="400,170 640,130 660,600 400,650" fill="url(#${p}pr)"/><g clip-path="url(#${pr})">${lines(390,670,-40/240)}`;
 s+=tank(540,284,inkR,-1)+plane(470,230,inkR,-1)+soldier(498,470,inkR,-1)+soldier(586,454,inkR,-1);
 s+=`<path d="${splat(518,462,50,9)}" fill="#14218f" opacity=".85" transform="translate(1036 0) scale(-1 1)"/><rect x="400" y="120" width="70" height="560" fill="#000" opacity=".1"/></g></g>`;
 s+=`<line x1="400" y1="170" x2="400" y2="650" stroke="#000" stroke-opacity=".28" stroke-width="3"/>`;
 s+=`<g transform="rotate(-34 630 210)"><rect x="552" y="198" width="160" height="26" rx="13" fill="url(#${p}pen)" stroke="#0a0f3a" stroke-width="2"/><rect x="648" y="198" width="12" height="26" fill="#e8c06a"/><polygon points="552,200 552,222 516,211" fill="#cfd3de" stroke="#8a8fa0" stroke-width="2"/><line x1="530" y1="211" x2="552" y2="211" stroke="#8a8fa0" stroke-width="2"/></g><circle cx="545" cy="250" r="7" fill="#14218f" class="a-pulse"/>`;
 return wrap(p,s,D);
};

/* ---------- الهروب ---------- */
SC['escape']=p=>{
 const D=rgs(p+'bg',[[0,'#16443b'],[.55,'#0a221d'],[1,'#030b09']],'cx=".5" cy=".48" r=".75"')+lg(p+'rim',[[0,'#f3d48a'],[.5,'#c9a45a'],[1,'#6e4f18']],'x1="0" y1="0" x2="1" y2="1"')+rgs(p+'door',[[0,'#7a8b88'],[.6,'#3b4746'],[1,'#1d2524']],'cx=".4" cy=".35" r=".8"')+rgs(p+'dial',[[0,'#9aaaa8'],[1,'#2b3433']],'cx=".4" cy=".35" r=".8"')+lg(p+'leak',[[0,'#ffe7a3',.75],[1,'#ffe7a3',0]],'x1="0" y1="0" x2="1" y2="0"')+rg(p+'lg','#ffd37a',.55,0)+lg(p+'card',[[0,'#fffaf0'],[1,'#f1e4c4']]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`;
 for(let y=60;y<800;y+=120)s+=`<line x1="0" y1="${y}" x2="800" y2="${y}" stroke="#fff" stroke-opacity=".03" stroke-width="2"/>`;
 s+=`<rect y="96" width="800" height="26" fill="#1c3a33" stroke="#2f554c" stroke-width="2"/>`+[80,240,400,560,720].map(x=>`<rect x="${x-10}" y="90" width="20" height="38" rx="4" fill="#2a4a42"/>`).join('');
 s+=`<g class="a-spin" style="animation-duration:16s"><path d="${gear(168,232,98,80,12,26)}" fill="#22403a" stroke="#38645b" stroke-width="3" fill-rule="evenodd"/></g><g class="a-spinr" style="animation-duration:11s"><path d="${gear(650,252,76,60,10,20)}" fill="#22403a" stroke="#38645b" stroke-width="3" fill-rule="evenodd"/></g><g class="a-spin" style="animation-duration:6s"><path d="${gear(598,140,42,32,8,10)}" fill="#2a4a42" stroke="#38645b" stroke-width="3" fill-rule="evenodd"/></g>`;
 s+=`<g class="a-pulse" style="animation-duration:2.6s"><polygon points="612,342 800,250 800,560 612,458" fill="url(#${p}leak)" opacity=".55"/><polygon points="612,380 800,360 800,430 612,420" fill="url(#${p}leak)" opacity=".7"/></g><circle cx="614" cy="400" r="130" fill="url(#${p}lg)"/>`;
 s+=`<circle cx="400" cy="400" r="216" fill="url(#${p}rim)" stroke="#5a3f10" stroke-width="3"/><circle cx="400" cy="400" r="190" fill="url(#${p}door)" stroke="#1d2524" stroke-width="4"/>`;
 for(let k=0;k<18;k++){const a=k/18*6.283;s+=`<circle cx="${f1(400+Math.cos(a)*203)}" cy="${f1(400+Math.sin(a)*203)}" r="6" fill="#6e4f18"/><circle cx="${f1(400+Math.cos(a)*203-1.5)}" cy="${f1(400+Math.sin(a)*203-1.5)}" r="2.4" fill="#f3d48a"/>`}
 s+=`<circle cx="400" cy="400" r="150" fill="none" stroke="#1d2524" stroke-width="8"/><circle cx="400" cy="400" r="142" fill="none" stroke="#9aaaa8" stroke-opacity=".25" stroke-width="3"/><path d="M${f1(400+212*Math.cos(-.7))} ${f1(400+212*Math.sin(-.7))}A212 212 0 0 1 ${f1(400+212*Math.cos(.7))} ${f1(400+212*Math.sin(.7))}" stroke="#ffe7a3" stroke-width="7" fill="none" stroke-linecap="round" opacity=".9"/>`;
 let spokes='';[90,210,330].forEach(a=>{const r1=a*Math.PI/180,x2=400+Math.cos(r1)*122,y2=400+Math.sin(r1)*122;spokes+=`<line x1="400" y1="400" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#6e4f18" stroke-width="26" stroke-linecap="round"/><line x1="400" y1="400" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#c9a45a" stroke-width="18" stroke-linecap="round"/><circle cx="${f1(x2)}" cy="${f1(y2)}" r="20" fill="url(#${p}rim)" stroke="#5a3f10" stroke-width="3"/>`});
 s+=`<g class="a-spinr" style="transform-origin:400px 400px;transform-box:view-box;animation-duration:24s">${spokes}</g>`;
 let ticks='';for(let k=0;k<24;k++){const a=k/24*6.283,big=k%6===0;ticks+=`<line x1="${f1(400+Math.cos(a)*62)}" y1="${f1(400+Math.sin(a)*62)}" x2="${f1(400+Math.cos(a)*(big?48:54))}" y2="${f1(400+Math.sin(a)*(big?48:54))}" stroke="#1d2524" stroke-width="${big?4:2}"/>`}
 s+=`<g class="a-spin" style="transform-origin:400px 400px;transform-box:view-box;animation-duration:9s"><circle cx="400" cy="400" r="74" fill="url(#${p}dial)" stroke="#c9a45a" stroke-width="6"/>${ticks}<polygon points="400,330 392,344 408,344" fill="#ff4d6a"/></g><circle cx="400" cy="400" r="24" fill="url(#${p}rim)" stroke="#5a3f10" stroke-width="3"/><circle cx="400" cy="396" r="6" fill="#1d2524"/><rect x="397" y="398" width="6" height="12" rx="2" fill="#1d2524"/>`;
 s+=`<path d="M290 546Q330 500 370 548" stroke="#e8c06a" stroke-width="3" fill="none" stroke-dasharray="6 8" class="a-dash"/><path d="M430 548Q470 500 510 546" stroke="#e8c06a" stroke-width="3" fill="none" stroke-dasharray="6 8" class="a-dash"/>`;
 [[256,702,'#ff7ac6','7','happy',1],[400,716,'#39d4ff','3','determined',0],[544,702,'#7cf29a','9','happy',-1]].forEach(([x,y,c,n,fc,lk],i)=>{s+=bean(p,{x,y,w:100,h:128,c,face:fc,look:lk,arms:'up'});const cy=y-128-36;s+=`<g class="a-bob" style="animation-delay:-${i*.5}s"><rect x="${x-35}" y="${cy-42}" width="70" height="82" rx="13" fill="url(#${p}card)" stroke="#c9a45a" stroke-width="3"/><text x="${x}" y="${cy+17}" text-anchor="middle" font-family="'Cairo',system-ui,sans-serif" font-weight="700" font-size="48" fill="${shade(c,-.45)}">${n}</text></g>`});
 s+=dots(51,18,150,650,140,660,1,2.4,'#ffe2a0',.15,.6);
 return wrap(p,s,D);
};

/* ---------- يلا نتحرّك ---------- */
SC['kids-moves']=p=>{
 const D=lg(p+'bg',[[0,'#3d1405'],[.5,'#7a2f08'],[1,'#2a0d03']])+rg(p+'sun','#ffd27a',.5,0)+lg(p+'tv',[[0,'#2a1b4a'],[1,'#120a26']])+lg(p+'gr',[[0,'#4a1c06'],[1,'#1f0a02']])+lg(p+'txt',[[0,'#fff3a0'],[1,'#ffb000']]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/><circle cx="400" cy="330" r="400" fill="url(#${p}sun)"/>`;
 let rays='';for(let i=0;i<18;i++){const a1=i/18*6.283,a2=a1+.17;rays+=`<polygon points="400,330 ${f1(400+Math.cos(a1)*760)},${f1(330+Math.sin(a1)*760)} ${f1(400+Math.cos(a2)*760)},${f1(330+Math.sin(a2)*760)}"/>`}
 s+=`<g class="a-spin" style="transform-origin:400px 330px;transform-box:view-box;animation-duration:50s"><g fill="#ffd27a" opacity=".09">${rays}</g></g>`;
 s+=`<ellipse cx="400" cy="900" rx="580" ry="300" fill="url(#${p}gr)"/>`;
 s+=`<line x1="372" y1="108" x2="342" y2="66" stroke="#2a1b4a" stroke-width="6" stroke-linecap="round"/><line x1="428" y1="108" x2="458" y2="66" stroke="#2a1b4a" stroke-width="6" stroke-linecap="round"/><circle cx="342" cy="64" r="8" fill="#ff7ac6"/><circle cx="458" cy="64" r="8" fill="#39d4ff"/><line x1="340" y1="306" x2="318" y2="340" stroke="#2a1b4a" stroke-width="9" stroke-linecap="round"/><line x1="460" y1="306" x2="482" y2="340" stroke="#2a1b4a" stroke-width="9" stroke-linecap="round"/>`;
 s+=`<rect x="244" y="104" width="312" height="206" rx="30" fill="url(#${p}tv)" stroke="#ffe7c8" stroke-width="7"/><rect x="262" y="122" width="276" height="170" rx="18" fill="#1a0f34"/>`;
 s+=`<g class="a-beat" style="transform-origin:400px 210px;transform-box:view-box"><text x="400" y="240" text-anchor="middle" font-family="Lalezar" font-size="92" fill="url(#${p}txt)">اقفز!</text></g>`+star4(296,152,9,'#ffe7a0','a-twinkle')+star4(506,264,8,'#fff','a-twinkle','animation-delay:-.9s')+star4(510,150,6,'#fff','a-twinkle','animation-delay:-1.6s');
 const kids=[[226,598,'#39d4ff','laugh','up',0],[400,632,'#ff7ac6','happy','up',-.35],[574,598,'#7cf29a','laugh','cheer',-.7]];
 kids.forEach(([x,y,c,fc,ar,dl])=>{s+=`<ellipse cx="${x}" cy="${y+3}" rx="64" ry="12" fill="#000" opacity=".4" class="a-shad" style="animation-delay:${dl}s"/><g class="a-jump" style="transform-origin:${x}px ${y}px;transform-box:view-box;animation-delay:${dl}s">${bean(p,{x,y,w:118,h:136,c,face:fc,arms:ar,tuft:true,shadow:false})}</g>`});
 s+=`<g stroke="#fff" stroke-opacity=".4" stroke-width="5" fill="none" stroke-linecap="round"><path d="M144 500q-22 34 0 68"/><path d="M314 532q22 34 0 68"/><path d="M656 500q22 34 0 68"/><path d="M486 532q-22 34 0 68"/></g>`;
 const R=rnd(61),cols=['#ffd23c','#39d4ff','#7cf29a','#ff7ac6','#fff'];
 for(let i=0;i<20;i++){const x=120+R()*560,y=330+R()*200,w=7+R()*8,a=R()*180;s+=`<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(w*.5)}" rx="1.5" fill="${cols[i%5]}" opacity="${f1(.5+R()*.5)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"/>`}
 return wrap(p,s,D);
};

/* ---------- كاسات ---------- */
SC['cups']=p=>{
 let D=rgs(p+'bg',[[0,'#1d58a8'],[.55,'#0b2550'],[1,'#040d1f']],'cx=".5" cy=".42" r=".75"')+rg(p+'bk','#7fc3ff',.24,0)+lg(p+'tb',[[0,'#1f4a8a'],[1,'#0c2248']]);
 const cupG={};
 const cup=(cx,by,w,h,col,ghost)=>{if(ghost)return `<path d="M${f1(cx-w/2)} ${by}L${f1(cx-w*.31)} ${by-h}H${f1(cx+w*.31)}L${f1(cx+w/2)} ${by}Z" fill="${col}" opacity=".9" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`;
  const id=p+'c'+col.slice(1);if(!cupG[id]){cupG[id]=1;D+=lg(id,[[0,shade(col,-.45)],[.28,shade(col,.3)],[.5,col],[1,shade(col,-.5)]],'x1="0" y1="0" x2="1" y2="0"')}
  const tw=w*.62,dk=shade(col,-.45);
  return `<ellipse cx="${cx}" cy="${by+3}" rx="${f1(w*.56)}" ry="${f1(w*.11)}" fill="#000" opacity=".35"/><path d="M${f1(cx-w/2)} ${by}L${f1(cx-tw/2)} ${by-h}L${f1(cx+tw/2)} ${by-h}L${f1(cx+w/2)} ${by}A${f1(w/2)} ${f1(w*.12)} 0 0 1 ${f1(cx-w/2)} ${by}Z" fill="url(#${id})" stroke="${dk}" stroke-width="2.5"/><ellipse cx="${cx}" cy="${by-h}" rx="${f1(tw/2)}" ry="${f1(tw*.14)}" fill="${shade(col,-.12)}" stroke="${dk}" stroke-width="2.5"/><path d="M${f1(cx-w*.47)} ${f1(by-h*.14)}Q${cx} ${f1(by-h*.14+w*.1)} ${f1(cx+w*.47)} ${f1(by-h*.14)}" stroke="${shade(col,.4)}" stroke-opacity=".6" stroke-width="3" fill="none"/><path d="M${f1(cx-w*.27)} ${by-6}L${f1(cx-tw*.27)} ${by-h+6}" stroke="#fff" stroke-opacity=".45" stroke-width="${f1(w*.06)}" stroke-linecap="round"/>`};
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`;
 [[120,160,70],[700,120,90],[660,420,50],[150,470,40],[300,80,30],[560,60,46]].forEach(([x,y,r])=>s+=`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${p}bk)"/>`);
 s+=`<text x="372" y="78" text-anchor="middle" font-family="Lalezar" font-size="34" fill="#cfe6ff">احفظ الشكل!</text>`;
 s+=`<rect x="250" y="96" width="244" height="170" rx="26" fill="#fff" fill-opacity=".06" stroke="#fff" stroke-opacity=".3" stroke-width="2.5" stroke-dasharray="10 8"/>`;
 const cols=['#ff4f7b','#ffc23d','#7cf29a','#39d4ff','#c48bff','#ff8a3d'];
 s+=cup(318,246,46,46,cols[0],1)+cup(372,246,46,46,cols[1],1)+cup(426,246,46,46,cols[2],1)+cup(345,202,46,46,cols[3],1)+cup(399,202,46,46,cols[4],1)+cup(372,158,46,46,cols[5],1);
 const circ=2*Math.PI*44;
 s+=`<circle cx="602" cy="182" r="44" fill="#08193a" stroke="#fff" stroke-opacity=".15" stroke-width="10"/><circle cx="602" cy="182" r="44" fill="none" stroke="#ffd23c" stroke-width="10" stroke-linecap="round" stroke-dasharray="${f1(circ)}" class="a-timer" transform="rotate(-90 602 182)"/><text x="602" y="195" text-anchor="middle" font-family="'Cairo',system-ui,sans-serif" font-weight="700" font-size="34" fill="#fff">20</text>`;
 s+=`<ellipse cx="400" cy="680" rx="340" ry="88" fill="#06132c"/><ellipse cx="400" cy="662" rx="340" ry="88" fill="url(#${p}tb)"/><ellipse cx="400" cy="662" rx="300" ry="70" fill="none" stroke="#fff" stroke-opacity=".08" stroke-width="3"/>`;
 s+=cup(296,650,98,106,cols[0])+cup(400,650,98,106,cols[1])+cup(504,650,98,106,cols[2]);
 s+=cup(348,552,98,106,cols[3])+cup(452,552,98,106,cols[4]);
 s+=`<g class="a-lift">${cup(400,430,98,106,cols[5])}</g>`;
 s+=star4(472,330,13,'#fff','a-twinkle')+star4(330,352,9,'#fff','a-twinkle','animation-delay:-.8s')+star4(456,290,7,'#ffe7a0','a-twinkle','animation-delay:-1.4s');
 s+=bean(p,{x:640,y:700,w:86,h:104,c:'#ffc23d',face:'wow',look:-1,tuft:true});
 return wrap(p,s,D);
};


/* ---------- الأرضية ---------- */
SC['the-floor']=p=>{
 const D=lg(p+'bg',[[0,'#141238'],[.55,'#0b0c22'],[1,'#05050f']])+lg(p+'bm',[[0,'#b6f23d',.28],[1,'#b6f23d',0]])+lg(p+'bm2',[[0,'#9b7bff',.3],[1,'#9b7bff',0]])+rg(p+'gl','#b6f23d',.35,0)+lg(p+'scr',[[0,'#1d1b4a'],[1,'#0e0d2a']])+rgs(p+'plate',[[0,'#ffffff'],[1,'#d9dbe6']],'cx=".45" cy=".4" r=".7"')+lg(p+'rice',[[0,'#ffe28a'],[1,'#e0a63a']]);
 let s=`<rect width="800" height="800" fill="url(#${p}bg)"/>`+dots(71,30,10,790,10,300,.8,2,'#e8e4ff',.15,.6);
 s+=`<g class="a-swing" style="transform-origin:90px -20px;transform-box:view-box;animation-duration:7s"><polygon points="60,-20 120,-20 330,560 220,560" fill="url(#${p}bm)"/></g><g class="a-swing" style="transform-origin:710px -20px;transform-box:view-box;animation-duration:8s;animation-delay:-3s"><polygon points="680,-20 740,-20 580,560 470,560" fill="url(#${p}bm2)"/></g>`;
 const rows=[430,462,502,556,628,724,850],w=y=>26+(y-430)*.62,cols=8;
 const terr=['#ff7ac6','#39d4ff','#ffc23d','#7cf29a','#9b7bff','#ff8a3d'],R=rnd(5);let tiles='';
 for(let r=0;r<rows.length-1;r++)for(let c=0;c<cols;c++){const y0=rows[r],y1=rows[r+1],x=(y,k)=>400+(k-cols/2)*w(y);const col=terr[Math.floor(R()*terr.length)];
  tiles+=`<polygon points="${f1(x(y0,c))},${y0} ${f1(x(y0,c+1))},${y0} ${f1(x(y1,c+1))},${y1} ${f1(x(y1,c))},${y1}" fill="${col}" opacity="${f1(.18+R()*.3)}"${R()>.8?` class="a-pulse" style="animation-delay:-${f1(R()*2)}s"`:''}/>`}
 s+=`<g stroke="#05050f" stroke-width="3">${tiles}</g>`;
 s+=`<polygon points="${f1(400-1*w(628))},628 ${f1(400)},628 ${f1(400)},724 ${f1(400-1*w(724))},724" fill="#39d4ff" opacity=".75"/><polygon points="${f1(400)},628 ${f1(400+w(628))},628 ${f1(400+w(724))},724 ${f1(400)},724" fill="#ff7ac6" opacity=".75"/>`;
 s+=`<rect x="236" y="96" width="328" height="214" rx="26" fill="url(#${p}scr)" stroke="#b6f23d" stroke-width="5"/><circle cx="400" cy="200" r="190" fill="url(#${p}gl)" class="a-pulse"/>`;
 s+=`<rect x="330" y="76" width="140" height="40" rx="20" fill="#b6f23d"/><text x="400" y="105" text-anchor="middle" font-family="Lalezar" font-size="26" fill="#10140a">أكلاتنا</text>`;
 s+=`<ellipse cx="400" cy="236" rx="112" ry="40" fill="#000" opacity=".3"/><ellipse cx="400" cy="226" rx="112" ry="42" fill="url(#${p}plate)"/><ellipse cx="400" cy="222" rx="86" ry="30" fill="none" stroke="#c8cbd8" stroke-width="2"/><path d="M330 222Q336 150 400 146Q464 150 470 222Z" fill="url(#${p}rice)"/>${[[372,176],[408,168],[430,192],[384,204],[352,200],[446,212]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="15" ry="11" fill="#9a4a1a" stroke="#6e2f0c" stroke-width="2"/>`).join('')}<circle cx="392" cy="188" r="6" fill="#4a7a2a"/><circle cx="420" cy="208" r="5" fill="#4a7a2a"/>`;
 const T="font-family=\"'Cairo',system-ui,sans-serif\" font-weight=\"700\"",circ=2*Math.PI*30;
 [[188,330,'#39d4ff','12'],[612,330,'#ff7ac6','7']].forEach(([x,y,c,n],i)=>s+=`<circle cx="${x}" cy="${y}" r="30" fill="#0e0d2a" stroke="#fff" stroke-opacity=".12" stroke-width="7"/><circle cx="${x}" cy="${y}" r="30" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${f1(circ*(i?.35:.7))} ${f1(circ)}" transform="rotate(-90 ${x} ${y})"/><text x="${x}" y="${y+9}" text-anchor="middle" ${T} font-size="25" fill="#fff">${n}</text>`);
 s+=bean(p,{x:312,y:676,w:104,h:136,c:'#39d4ff',face:'determined',look:1});
 s+=bean(p,{x:488,y:676,w:104,h:136,c:'#ff7ac6',face:'worried',look:-1,sweat:true});
 s+=`<g class="a-float"><path d="M150 404h150a28 28 0 0 1 28 28v28a28 28 0 0 1-28 28h-40l14 30-40-30h-84a28 28 0 0 1-28-28v-28a28 28 0 0 1 28-28z" fill="#fff"/><text x="225" y="470" text-anchor="middle" font-family="Lalezar" font-size="44" fill="#1f7fd6">مئلوبة!</text></g>`;
 s+=`<g stroke="#39d4ff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8" class="a-pulse"><path d="M360 548q14 12 0 26"/><path d="M374 538q24 22 0 46"/></g>`;
 return wrap(p,s,D);
};
/* small helper illustrations for the how-to strip */
const HOW=[
 p=>`<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${baseDefs(p)}${lg(p+'g',[[0,'#ff7ac6'],[1,'#ffc23d']],'x1="0" y1="0" x2="1" y2="0"')}${rg(p+'gl','#ff7ac6',.35,0)}</defs><circle cx="120" cy="72" r="110" fill="url(#${p}gl)"/><rect x="34" y="20" width="172" height="106" rx="14" fill="#15112a" stroke="#ff7ac6" stroke-width="4"/><text x="98" y="86" text-anchor="middle" font-family="Lalezar" font-size="34" fill="url(#${p}g)">لمّة</text>${(()=>{const R=rnd(4);let q='';for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(R()>.45||(i<2&&j<2))q+=`<rect x="${150+i*8}" y="${50+j*8}" width="7" height="7" rx="1.5" fill="#fff"/>`;return q})()}<path d="M108 126h24l8 18h-40z" fill="#2a2440"/></svg>`,
 p=>`<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${baseDefs(p)}${rg(p+'gl','#39d4ff',.35,0)}</defs><circle cx="120" cy="80" r="110" fill="url(#${p}gl)"/><g transform="rotate(-8 92 84)"><rect x="62" y="26" width="60" height="112" rx="13" fill="#15112a" stroke="#39d4ff" stroke-width="4"/>${bean(p,{x:92,y:118,w:36,h:46,c:'#39d4ff',face:'happy',shadow:false})}</g><g transform="rotate(8 152 84)"><rect x="122" y="26" width="60" height="112" rx="13" fill="#15112a" stroke="#ff7ac6" stroke-width="4"/>${bean(p,{x:152,y:118,w:36,h:46,c:'#ff7ac6',face:'laugh',shadow:false})}</g><g stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"><path d="M108 18q14-12 28 0"/><path d="M100 10q22-18 44 0"/></g></svg>`,
 p=>`<svg viewBox="0 0 240 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${baseDefs(p)}${rg(p+'gl','#ffc23d',.35,0)}</defs><circle cx="120" cy="90" r="110" fill="url(#${p}gl)"/>${bean(p,{x:70,y:140,w:54,h:68,c:'#7cf29a',face:'laugh',arms:'cheer'})}${bean(p,{x:170,y:140,w:54,h:68,c:'#ff7ac6',face:'laugh',arms:'cheer'})}${bean(p,{x:120,y:146,w:62,h:80,c:'#ffc23d',face:'happy',arms:'up',blush:true})}${(()=>{const R=rnd(9),c=['#ffd23c','#39d4ff','#7cf29a','#ff7ac6','#fff'];let q='';for(let i=0;i<16;i++){const x=20+R()*200,y=10+R()*60;q+=`<rect x="${f1(x)}" y="${f1(y)}" width="8" height="4" rx="1" fill="${c[i%5]}" transform="rotate(${f1(R()*180)} ${f1(x)} ${f1(y)})"/>`}return q})()}</svg>`
];

const ART=(id,p)=>SC[id](p);

/* ===== pop-out characters (jump out of the card on hover) ===== */
const POPW=(p,inner,defs='',vb='0 0 200 210')=>`<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><defs>${baseDefs(p)}${defs}</defs>${inner}</svg>`;
function popMummy(p){
 const mx=100,y=196,w=120,h=172,t=y-h,d=beanPath(mx,y,w,h),cid=p+'pm';
 let s=`<path d="M${mx+46} ${t+108}C${mx+84} ${t+130} ${mx+70} ${t+160} ${mx+96} ${t+176}" stroke="#cbbd9c" stroke-width="11" fill="none" stroke-linecap="round"/>`;
 s+=`<path d="${d}" fill="#d6c8a8" stroke="#8f805f" stroke-width="3"/><clipPath id="${cid}"><path d="${d}"/></clipPath><g clip-path="url(#${cid})">`;
 for(let i=0;i<11;i++){const yy=t+10+i*16;s+=`<path d="M${mx-75} ${yy+(i%2?10:-6)}L${mx+75} ${yy+(i%2?-8:12)}" stroke="#a8987a" stroke-width="4"/><path d="M${mx-75} ${yy+(i%2?16:0)}L${mx+75} ${yy+(i%2?-2:18)}" stroke="#efe5cf" stroke-width="3" opacity=".55"/>`}
 s+=`<rect x="${mx-66}" y="${t+40}" width="132" height="32" fill="#140d06"/><path d="${d}" fill="url(#${p}sh)"/></g>`;
 s+=`<circle cx="${mx-21}" cy="${t+56}" r="24" fill="url(#${p}eg)"/><circle cx="${mx+21}" cy="${t+56}" r="24" fill="url(#${p}eg)"/><circle cx="${mx-21}" cy="${t+56}" r="7" fill="#ffe08a"/><circle cx="${mx+21}" cy="${t+56}" r="7" fill="#ffe08a"/>`;
 const arm=(sx,ex)=>`<path d="M${sx} ${t+92}L${ex} ${t+106}" stroke="#8f805f" stroke-width="30" stroke-linecap="round"/><path d="M${sx} ${t+92}L${ex} ${t+106}" stroke="#d6c8a8" stroke-width="24" stroke-linecap="round"/><path d="M${(sx+ex)/2-5} ${t+86}L${(sx+ex)/2+5} ${t+114}" stroke="#a8987a" stroke-width="4"/>`;
 return POPW(p,arm(mx-46,mx-92)+s.replace('<path d="'+d+'" fill="#d6c8a8"','<path d="'+d+'" fill="#d6c8a8"')+arm(mx+46,mx+92),rg(p+'eg','#ff8a1f',.95,0));
}
const POP={
 'meen-feena':p=>POPW(p,bean(p,{x:100,y:204,w:120,h:150,c:'#ffc23d',face:'wow',blush:true})+`<g transform="rotate(-8 100 40)"><path d="M58 60L52 20L78 40L100 6L122 40L148 20L142 60Z" fill="url(#${p}gold)" stroke="#a86b00" stroke-width="3" stroke-linejoin="round"/><rect x="54" y="52" width="92" height="14" rx="6" fill="#ffcc33" stroke="#a86b00" stroke-width="3"/><circle cx="100" cy="6" r="6" fill="#ff4f7b"/></g>`,lg(p+'gold',[[0,'#fff1a8'],[.5,'#ffcc33'],[1,'#d99400']]),'0 -10 200 220'),
 'between-us':p=>POPW(p,`<circle cx="100" cy="110" r="95" fill="url(#${p}aura)"/>`+bean(p,{x:100,y:204,w:124,h:168,c:'#2ee6c5',face:'evil'}),rg(p+'aura','#ff2d55',.5,0)),
 'speed':p=>POPW(p,bean(p,{x:96,y:200,w:118,h:150,c:'#ff4f7b',face:'determined',look:1,arms:'run',tilt:10,sweat:true})+`<g stroke="#ffd23c" stroke-width="6" stroke-linecap="round"><line x1="18" y1="120" x2="-10" y2="120"/><line x1="22" y1="150" x2="0" y2="150"/></g>`,'','-10 0 220 210'),
 'the-floor':p=>POPW(p,bean(p,{x:110,y:204,w:116,h:150,c:'#39d4ff',face:'determined',look:-1})+`<path d="M8 22h96a24 24 0 0 1 24 24v14a24 24 0 0 1-24 24h-28l-20 26-4-26h-44a24 24 0 0 1-24-24v-14a24 24 0 0 1 24-24z" fill="#fff"/><text x="56" y="70" text-anchor="middle" font-family="Lalezar" font-size="36" fill="#1f7fd6">مئلوبة!</text>`,'','-30 0 230 210'),
 'sayyad':p=>popMummy(p),
 'act-normal':p=>POPW(p,bean(p,{x:96,y:204,w:118,h:150,c:'#a96bff',face:'sly',look:-1,sweat:true})+`<g transform="translate(150 120)"><polygon points="0,-24 22,0 0,32 -22,0" fill="url(#${p}gem)" stroke="#0f6aa8" stroke-width="2.5"/><path d="M-22 0H22M0 -24L-8 0L0 32L8 0Z" stroke="#fff" stroke-opacity=".6" stroke-width="1.5" fill="none"/></g>`+star4(176,92,10,'#fff'),lg(p+'gem',[[0,'#e8fbff'],[.5,'#5fe3ff'],[1,'#1f8fd6']],'x1="0" y1="0" x2="1" y2="1"')),
 'ala-almawja':p=>POPW(p,bean(p,{x:100,y:206,w:112,h:140,c:'#ff8a3d',face:'happy',arms:'up'})+`<g transform="rotate(-4 100 40)"><rect x="40" y="8" width="120" height="62" rx="16" fill="#fff"/><text x="100" y="54" text-anchor="middle" font-family="Lalezar" font-size="38" fill="#0b2233">شاي</text></g>`,'','0 -10 200 220'),
 'dabbous':p=>POPW(p,`<ellipse cx="100" cy="196" rx="30" ry="8" fill="#000" opacity=".35"/><line x1="100" y1="192" x2="100" y2="110" stroke="#dfe3ee" stroke-width="9" stroke-linecap="round"/><circle cx="100" cy="80" r="58" fill="url(#${p}pin)" stroke="#8e0c22" stroke-width="4"/><ellipse cx="80" cy="60" rx="16" ry="11" fill="#fff" opacity=".75" transform="rotate(-30 80 60)"/>`+star4(166,40,12,'#fff')+star4(34,96,8,'#fff'),rgs(p+'pin',[[0,'#ff9aa5'],[.5,'#ff3d55'],[1,'#b0122c']],'cx=".35" cy=".3" r=".8"')),
 'fold-battle':p=>POPW(p,`<path d="${splat(100,120,66,9)}" fill="#14218f"/>`+[[30,60,9],[176,80,8],[160,180,10],[40,176,7]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#14218f"/>`).join('')+`<ellipse cx="80" cy="110" rx="14" ry="17" fill="#fff"/><ellipse cx="120" cy="110" rx="14" ry="17" fill="#fff"/><circle cx="84" cy="113" r="7" fill="#1b1530"/><circle cx="124" cy="113" r="7" fill="#1b1530"/><path d="M84 142Q100 154 116 142" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/><text x="100" y="40" text-anchor="middle" font-family="Lalezar" font-size="34" fill="#9fb2ff" transform="rotate(-10 100 40)">بووم!</text>`),
 'escape':p=>POPW(p,`<g transform="rotate(-30 100 110)"><circle cx="100" cy="56" r="40" fill="none" stroke="url(#${p}key)" stroke-width="18"/><rect x="91" y="92" width="18" height="100" rx="6" fill="url(#${p}key)"/><rect x="109" y="150" width="30" height="14" rx="4" fill="url(#${p}key)"/><rect x="109" y="172" width="22" height="14" rx="4" fill="url(#${p}key)"/></g>`+star4(160,40,12,'#fff6c8')+star4(40,150,9,'#fff6c8'),lg(p+'key',[[0,'#fff1a8'],[.5,'#e8c06a'],[1,'#9c7420']],'x1="0" y1="0" x2="1" y2="1"')),
 'kids-moves':p=>POPW(p,bean(p,{x:100,y:204,w:120,h:138,c:'#39d4ff',face:'laugh',arms:'up',tuft:true})+star4(30,60,10,'#ffd23c')+star4(172,50,12,'#ffd23c'),'','0 -10 200 220'),
 'cups':p=>{const col='#ff8a3d',dk=shade(col,-.45);return POPW(p,`<ellipse cx="100" cy="198" rx="60" ry="10" fill="#000" opacity=".35"/><path d="M42 192L66 60L134 60L158 192A58 13 0 0 1 42 192Z" fill="url(#${p}cg)" stroke="${dk}" stroke-width="3"/><ellipse cx="100" cy="60" rx="34" ry="9" fill="${shade(col,-.12)}" stroke="${dk}" stroke-width="3"/><path d="M70 186L86 70" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>`+star4(172,40,12,'#fff')+star4(30,80,8,'#fff'),lg(p+'cg',[[0,shade(col,-.45)],[.28,shade(col,.3)],[.5,col],[1,shade(col,-.5)]],'x1="0" y1="0" x2="1" y2="0"'))}
};
