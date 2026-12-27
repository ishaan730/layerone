const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
function rng(s){return()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s)),((s^s>>>14)>>>0)/4294967296)}
// ---- draw believable boards ----
const MASK=[['#0b6b49','#0f8059'],['#123f7a','#1a559f'],['#17181b','#2b2d33'],['#8c1d22','#b02c31'],['#0b6b49','#0f8059']];
function makeBoard(seed,H,bare){const r=rng(seed),W=H*(.8+r()*.75),m=MASK[seed%5],P=[],hit=(x,y,w,h)=>P.some(p=>x<p.x+p.w+9&&x+w+9>p.x&&y<p.y+p.h+9&&y+h+9>p.y);
 const put=(k,w,h,n)=>{for(let q=0;q<n;q++)for(let t=0;t<40;t++){const f=r()<.5&&k!=='cpu',a=f?h:w,b=f?w:h,x=16+r()*(W-a-32),y=16+r()*(H-b-44);if(!hit(x,y,a,b)){P.push({k,x,y,w:a,h:b,o:r()});break}}};
 put('cpu',H*.28,H*.28,1);put('chip',H*.17,H*.13,2+(r()*2|0));put('mem',H*.2,H*.075,3);put('can',H*.075,H*.075,5+(r()*4|0));put('conn',H*.24,H*.07,2);put('tan',H*.06,H*.035,4);put('mlcc',H*.026,H*.015,34);
 const c=document.createElement('canvas'),d=Math.min(2,devicePixelRatio||1);c.width=(W+16)*d;c.height=(H+20)*d;const g=c.getContext('2d');g.scale(d,d);
 g.fillStyle='rgba(20,34,26,.28)';rr(g,7,11,W,H,7);g.fill();g.fillStyle=m[0];rr(g,0,0,W,H,7);g.fill();g.save();rr(g,0,0,W,H,7);g.clip();
 g.strokeStyle=m[1];g.lineWidth=1.6;for(let i=0;i<62;i++){let x=r()*W,y=r()*H,dir=r()*8|0;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){const L=14+r()*60,a=dir*Math.PI/4;x+=Math.cos(a)*L;y+=Math.sin(a)*L;g.lineTo(x,y);dir+=r()<.5?1:-1}g.stroke();g.fillStyle='#d9a93a';g.beginPath();g.arc(x,y,1.9,0,7);g.fill();g.fillStyle=m[0];g.beginPath();g.arc(x,y,.8,0,7);g.fill()}
 g.fillStyle='#e3b144';for(let x=W*.18;x<W*.82;x+=7)g.fillRect(x,H-17,4.4,17);
 for(const [x,y] of [[11,11],[W-11,11],[11,H-28],[W-11,H-28]]){g.fillStyle='#d9a93a';g.beginPath();g.arc(x,y,6,0,7);g.fill();g.fillStyle='#cfd5cc';g.beginPath();g.arc(x,y,3.2,0,7);g.fill()}
 if(!bare)P.forEach(p=>part(g,p));g.restore();const rs=P.filter(p=>['cpu','chip','mem'].includes(p.k)&&p.o>.3).length;
 P.forEach(p=>p.res=['cpu','chip','mem'].includes(p.k)&&p.o>.3);P.forEach((p,i)=>p.metal=p.k==='conn'?'Gold':p.k==='mlcc'?'Palladium':p.k==='tan'?'Tantalum':p.k==='can'?'Aluminium':'Copper');const big=P.filter(p=>p.k!=='mlcc');return{W,H,c,P:big,all:P,n:P.length,rs,id:1000+seed*37%900}}
function rr(g,x,y,w,h,r){g.beginPath();g.roundRect(x,y,w,h,r)}
function part(g,p){const{x,y,w,h,k}=p;
 if(k==='can'){const R=w/2;g.fillStyle='rgba(0,0,0,.25)';g.beginPath();g.arc(x+R+2,y+R+3,R,0,7);g.fill();const q=g.createRadialGradient(x+R*.7,y+R*.6,1,x+R,y+R,R);q.addColorStop(0,'#fff');q.addColorStop(.6,'#c4cac8');q.addColorStop(1,'#8b9492');g.fillStyle=q;g.beginPath();g.arc(x+R,y+R,R,0,7);g.fill();g.fillStyle='#20272a';g.beginPath();g.arc(x+R,y+R,R*.86,-.9,.9);g.fill();return}
 if(k==='mlcc'){g.fillStyle='#d8d8d2';g.fillRect(x,y,w,h);g.fillStyle='#b08c5c';w>h?g.fillRect(x+w*.25,y,w*.5,h):g.fillRect(x,y+h*.25,w,h*.5);return}
 if(k==='tan'){g.fillStyle='#e9a21f';rr(g,x,y,w,h,1);g.fill();g.fillStyle='#7c4a06';w>h?g.fillRect(x,y,w*.2,h):g.fillRect(x,y,w,h*.2);return}
 if(k==='conn'){g.fillStyle='#f2f0e6';rr(g,x,y,w,h,2);g.fill();g.fillStyle='#c5982e';const L=w>h;for(let i=5;i<(L?w:h)-4;i+=6)L?g.fillRect(x+i,y+h*.3,3,h*.4):g.fillRect(x+w*.3,y+i,w*.4,3);return}
 g.fillStyle='#c9cfcb';if(k!=='cpu'){const L=w>h;for(let i=3;i<(L?w:h)-2;i+=5)L?(g.fillRect(x+i,y-3.5,2.6,h+7)):(g.fillRect(x-3.5,y+i,w+7,2.6))}
 g.fillStyle='rgba(0,0,0,.3)';rr(g,x+2,y+3,w,h,2);g.fill();
 if(k==='cpu'){g.fillStyle='#2b6b51';rr(g,x,y,w,h,3);g.fill();g.fillStyle='#e3b144';for(let i=5;i<w-4;i+=6){g.fillRect(x+i,y+2,3,4);g.fillRect(x+i,y+h-6,3,4);g.fillRect(x+2,y+i,4,3);g.fillRect(x+w-6,y+i,4,3)}const q=g.createLinearGradient(x,y,x+w,y+h);q.addColorStop(0,'#e9edea');q.addColorStop(.5,'#b6bebb');q.addColorStop(1,'#dfe4e1');g.fillStyle=q;rr(g,x+w*.17,y+h*.17,w*.66,h*.66,4);g.fill();return}
 g.fillStyle='#1b1d20';rr(g,x,y,w,h,2);g.fill();g.fillStyle='#4a4e53';g.beginPath();g.arc(x+7,y+7,2,0,7);g.fill();g.fillStyle='#565b61';g.fillRect(x+w*.28,y+h*.42,w*.42,1.6);g.fillRect(x+w*.28,y+h*.58,w*.28,1.6)}
function fit(cv,ratio,draw){let st={};const f=()=>{const w=cv.clientWidth,h=w*(typeof ratio==='function'?ratio():ratio),d=Math.min(2,devicePixelRatio||1);cv.style.height=h+'px';cv.width=w*d;cv.height=h*d;const g=cv.getContext('2d');g.scale(d,d);draw(g,w,h)};f();document.fonts.ready.then(f);let q;addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(f,120)});return f}
const put=(g,b,x,y,s=1)=>g.drawImage(b.c,x,y,(b.W+16)*s,(b.H+20)*s);
function tag(g,t,x,y,c){g.font='600 13px Arch,sans-serif';const w=g.measureText(t).width+14;g.fillStyle=c;g.fillRect(x,y,w,22);g.fillStyle='#032a1d';g.fillText(t,x+7,y+15.5);return w}
function outline(g,b,x,y,s,both=true){for(const p of b.P){g.strokeStyle=p.res?'#fff':'#ffc93f';g.lineWidth=2;const m=2;g.strokeRect(x+p.x*s-m,y+p.y*s-m,p.w*s+2*m,p.h*s+2*m)}}
function dirt(g,x,y,w,h,seed,n=70){const r=rng(seed);g.save();g.beginPath();g.roundRect(x,y,w,h,5);g.clip();g.fillStyle='rgba(92,74,46,.26)';g.fillRect(x,y,w,h);for(let i=0;i<n*14;i++){const c=r()*7|0,cx=x+w*((c*.37+.1)%1),cy=y+h*((c*.61+.2)%1),a=r()*6.3,d=Math.pow(r(),.7)*w*.42;g.fillStyle=`rgba(${84+r()*44|0},${66+r()*34|0},${40+r()*24|0},${.08+r()*.3})`;g.beginPath();g.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d*.8,.6+Math.pow(r(),4)*w*.028,0,7);g.fill()}g.strokeStyle='rgba(222,212,190,.34)';g.lineWidth=1;for(let i=0;i<7;i++){const X=x+r()*w,Y=y+r()*h;g.beginPath();g.moveTo(X,Y);g.lineTo(X+(r()-.3)*w*.4,Y+(r()-.5)*h*.2);g.stroke()}g.restore()}
const mbtn=$('.mb');if(mbtn)mbtn.onclick=()=>{const o=$('header').classList.toggle('open');mbtn.setAttribute('aria-expanded',o);mbtn.textContent=o?'Close':'Menu'};
