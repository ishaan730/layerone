const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
function rng(s){return()=>((s=Math.imul(s^s>>>15,1|s))^(s+=Math.imul(s^s>>>7,61|s)),((s^s>>>14)>>>0)/4294967296)}
const hash=(x,y)=>{let h=Math.sin(x*127.1+y*311.7)*43758.5453;return h-Math.floor(h)};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return (hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v};
const fbm=(x,y)=>noise(x,y)*.6+noise(x*2.1+7,y*2.1+3)*.28+noise(x*4.3,y*4.3+9)*.12;
// cells: tumor islands, immune cells gathering at their edge, stroma flowing between
function cells(W,H,step,seed){const r=rng(seed),o=[];for(let y=-step;y<H+step;y+=step)for(let x=-step;x<W+step;x+=step){
 const px=x+(r()-.5)*step*.95,py=y+(r()-.5)*step*.95,n=fbm(px/W*4.4+seed%7,py/W*4.4+2),a=(fbm(px/W*3+20,py/W*3)*4)*Math.PI/2;
 if(n>.505)o.push({x:px,y:py,t:0,s:step*(.36+r()*.2),a:r()*3.1,k:.72+r()*.28,v:r()});
 else if(n>.44){for(let q=0;q<2;q++)if(r()<.62)o.push({x:px+(r()-.5)*step,y:py+(r()-.5)*step,t:1,s:step*.2,a:0,k:1,v:r()})}
 else if(r()<.42)o.push({x:px,y:py,t:r()<.07?1:2,s:step*.34,a:a+(r()-.5)*.5,k:.3,v:r()})}return o}
function stained(c,W,H,L){const g=c.getContext('2d');g.fillStyle='#fbe3ec';g.fillRect(0,0,W,H);const r=rng(9);
 g.lineCap='round';for(let i=0;i<W*2.6;i++){let x=r()*W,y=r()*H;if(fbm(x/W*4.4+L.seed%7,y/W*4.4+2)>.475)continue;g.strokeStyle=`rgba(${222+r()*20|0},${108+r()*50|0},${152+r()*36|0},${.10+r()*.2})`;g.lineWidth=W/1000*(1+r()*4.5);g.beginPath();g.moveTo(x,y);for(let k=0;k<7;k++){const a=(fbm(x/W*3+20,y/W*3)*4)*Math.PI/2;x+=Math.cos(a)*W/90;y+=Math.sin(a)*W/90;g.lineTo(x,y)}g.stroke()}
 for(const p of L.c)if(p.t===0){g.fillStyle=`rgba(${196+p.v*22|0},${128+p.v*30|0},${196+p.v*16|0},.34)`;g.beginPath();g.ellipse(p.x,p.y,p.s*1.75,p.s*1.55,p.a,0,7);g.fill()}
 for(const p of L.c){g.beginPath();if(p.t===1){g.fillStyle=`rgba(${44+p.v*26|0},${20+p.v*16|0},${98+p.v*30|0},.95)`;g.arc(p.x,p.y,p.s*1.1,0,7);g.fill();continue}
  g.fillStyle=p.t?`rgba(118,62,146,${.5+p.v*.3})`:`rgba(${92+p.v*44|0},${44+p.v*36|0},${148+p.v*30|0},.82)`;g.ellipse(p.x,p.y,p.s,p.s*p.k,p.a,0,7);g.fill();
  if(!p.t){g.fillStyle='rgba(48,18,96,.6)';for(let k=0;k<3;k++){g.beginPath();g.arc(p.x+Math.cos(p.v*9+k*2.2)*p.s*.45,p.y+Math.sin(p.v*9+k*2.2)*p.s*.38*p.k,p.s*.14,0,7);g.fill()}}}}
function mapped(c,W,H,L,step){const g=c.getContext('2d');g.fillStyle='#160a31';g.fillRect(0,0,W,H);
 const im=L.c.filter(p=>p.t===1),grid={},G=step*2.4;for(const p of L.c)if(p.t===0)(grid[(p.x/G|0)+','+(p.y/G|0)]??=[]).push(p);
 g.lineWidth=W/1000*.9;for(const p of im){const gx=p.x/G|0,gy=p.y/G|0;let n=0;for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(const q of grid[(gx+i)+','+(gy+j)]||[]){const d=Math.hypot(p.x-q.x,p.y-q.y);if(d<G&&n<4){n++;g.strokeStyle=`rgba(255,127,168,${.5*(1-d/G)+.12})`;g.beginPath();g.moveTo(p.x,p.y);g.lineTo(q.x,q.y);g.stroke()}}}
 for(const p of L.c){g.fillStyle=['#a884ff','#ff7fa8','#7d6cad'][p.t];g.globalAlpha=p.t===0?.55+p.v*.45:1;g.beginPath();g.arc(p.x,p.y,p.t===0?p.s*.62:p.t===1?p.s*.95:p.s*.5,0,7);g.fill()}g.globalAlpha=1}
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
// a glass slide with its frosted label and a piece of tissue on it
const TEX={};function tex(seed,mode){const k=seed+mode;if(TEX[k])return TEX[k];const W=560,H=420,s=11,c=mk(W,H),L={c:cells(W,H,s,seed),seed};mode==='map'?mapped(c,W,H,L,s):stained(c,W,H,L);return TEX[k]=c}
function blob(g,x,y,w,h,seed){const r=rng(seed*7+3),n=11,P=[];for(let i=0;i<n;i++){const a=i/n*6.283,k=.8+r()*.22;P.push([x+w/2+Math.cos(a)*w/2*k,y+h/2+Math.sin(a)*h/2*k])}g.beginPath();for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?g.quadraticCurveTo(a[0],a[1],m[0],m[1]):g.moveTo((P[n-1][0]+a[0])/2,(P[n-1][1]+a[1])/2),i||g.quadraticCurveTo(a[0],a[1],m[0],m[1])}g.closePath()}
function slide(g,x,y,w,h,seed,o={}){g.save();g.globalAlpha=o.a??1;g.fillStyle='rgba(28,18,48,.10)';g.beginPath();g.roundRect(x+w*.012,y+h*.05,w,h,h*.05);g.fill();g.fillStyle=o.bg||'#fdfbff';g.strokeStyle=o.on?'#5b2f9e':'#cfc5de';g.lineWidth=o.on?Math.max(1.6,h*.014):1;g.beginPath();g.roundRect(x,y,w,h,h*.05);g.fill();g.stroke();
 g.save();g.beginPath();g.roundRect(x,y,w,h,h*.05);g.clip();g.fillStyle=o.on?'#e6dcf5':'#eeeaf4';g.fillRect(x,y,w*.2,h);g.fillStyle='#8f84a5';const r=rng(seed);if(h>40)for(let i=0,q=x+w*.045;i<11&&q<x+w*.155;i++){const b=w*(.003+r()*.006);g.fillRect(q,y+h*.62,b,h*.2);q+=b+w*.005}g.restore();
 g.save();blob(g,x+w*.29,y+h*.13,w*.62,h*.74,seed);g.clip();g.drawImage(tex(o.t||23,o.map?'map':'st'),x+w*.27,y+h*.08,w*.66,h*.84);g.restore();g.restore()}
function fit(cv,ratio,draw){const f=()=>{const w=cv.clientWidth,h=w*ratio,d=Math.min(2,devicePixelRatio||1);cv.style.height=h+'px';cv.width=w*d;cv.height=h*d;const g=cv.getContext('2d');g.scale(d,d);draw(g,w,h)};f();let q;addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(f,120)})}
const mbtn=$('.mb');if(mbtn)mbtn.onclick=()=>{const o=$('header').classList.toggle('open');mbtn.setAttribute('aria-expanded',o);mbtn.textContent=o?'Close':'Menu'};
const endc=$('#endc');if(endc){const W=1500,H=900;endc.width=W;endc.height=H;endc.style.objectFit='cover';mapped(endc,W,H,{c:cells(W,H,26,41)},26)}
