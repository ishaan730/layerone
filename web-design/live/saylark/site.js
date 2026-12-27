(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hd=$('#hd'),mb=$('.mb');mb.onclick=()=>mb.setAttribute('aria-expanded',hd.classList.toggle('open'));$$('#nav a').forEach(a=>a.onclick=()=>{hd.classList.remove('open');mb.setAttribute('aria-expanded',false)});
function run(cv,draw){let on=false,g,w,h;const size=()=>{const d=Math.min(2,devicePixelRatio||1);w=cv.clientWidth;h=cv.clientHeight;cv.width=w*d;cv.height=h*d;g=cv.getContext('2d');g.scale(d,d);draw(g,w,h,performance.now()/1000)};
 const f=()=>{if(!on)return;draw(g,w,h,performance.now()/1000);requestAnimationFrame(f)};size();addEventListener('resize',size);if(!RM)new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!on){on=true;f()}else if(!v)on=false}).observe(cv);return size}
// the call: who is speaking drives the wave and the captions
const caps=$$('.cap p'),T0=performance.now()/1000-4.3,L=11,seg=[[.6,1.3,0],[2.1,3.5,1],[4.5,6.4,0]];let last=-1;
run($('#wv'),(g,w,h,now)=>{const t=RM?5.5:(now-T0)%L;g.clearRect(0,0,w,h);const n=Math.floor(w/5);let who=-1;
 for(let i=0;i<n;i++){const u=t-(n-1-i)*.045,s=seg.find(s=>u>s[0]&&u<s[1]);let a=1.5,c='#c9d1ca';if(s){const k=(u-s[0])/(s[1]-s[0]);a=4+h*.42*Math.pow(Math.sin(k*Math.PI),.45)*(.35+.65*Math.abs(Math.sin(u*9.3)*Math.sin(u*23.7+1)));c=s[2]?'#1c6545':'#a9b8ae'}g.fillStyle=c;g.beginPath();g.roundRect(i*5+1,h/2-a,2.6,a*2,1.3);g.fill()}
 const st=t<.6?0:t<2.1?1:t<4.5?2:3;if(st!==last){last=st;caps.forEach((c,i)=>c.classList.toggle('off',i>=st))}const s=7+Math.floor(t);$('#tm').textContent='00:'+String(s).padStart(2,'0')});
// devices
$$('.p button').forEach(b=>b.onclick=()=>$$('.p').forEach(p=>{const o=p.contains(b);p.classList.toggle('on',o);p.firstElementChild.setAttribute('aria-expanded',o)}));
// four tones, Chao numbers 55 35 214 51
let k=1,to=1,seen=false;const C=[u=>5,u=>3+2*Math.pow(u,1.35),u=>u<.42?2-1*Math.sin(u/.42*Math.PI/2):1+3*Math.pow((u-.42)/.58,1.5),u=>5-4*Math.pow(u,1.2)];
const tn=run($('#tn'),(g,w,h,t)=>{k+=(to-k)*(RM?1:.075);g.clearRect(0,0,w,h);const Y=v=>h*(.88-(v-1)*.19);
 g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;for(let i=1;i<6;i++){g.beginPath();g.moveTo(0,Math.round(Y(i))+.5);g.lineTo(w,Math.round(Y(i))+.5);g.stroke()}
 for(let q=0;q<4;q++){const x0=w/4*q,W=w/4;if(q){g.strokeStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(Math.round(x0)+.5,0);g.lineTo(Math.round(x0)+.5,h);g.stroke()}
  const pt=(u,j)=>{const e=Math.sin(u*Math.PI),s=(j-6)*(.3+.7*e);return[x0+W*(.16+u*.68),Y(3+(C[q](u)-3)*k)+s*(1.7+.9*Math.sin(t*1.3+u*4+q))*(.35+.65*k)]};
  for(let j=0;j<13;j++){const m=1-Math.abs(j-6)/7;g.beginPath();for(let i=0;i<=40;i++){const p=pt(i/40,j);i?g.lineTo(...p):g.moveTo(...p)}g.strokeStyle=k>.5?`rgba(147,230,179,${.12+m*m*.88})`:`rgba(190,204,195,${.1+m*m*.6})`;g.lineWidth=j===6?2.4:1.1;g.stroke()}
  const u=RM?1:Math.min(1,((t*.42+4-q*.25)%1.0)*1.12),p=pt(u,6);g.fillStyle='#fff';g.beginPath();g.arc(p[0],p[1],4.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.arc(p[0],p[1],11,0,7);g.fill()}});
const B=$$('.seg button'),set=v=>{to=v;seen=true;B.forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v));$('.pn').classList.toggle('flat',!v);if(RM)tn()};B.forEach(b=>b.onclick=()=>set(+b.dataset.v));
})();
