(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],R=document.documentElement,RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
const hd=$('#hd'),mb=$('.mb');mb.onclick=()=>mb.setAttribute('aria-expanded',hd.classList.toggle('open'));$$('#nav a').forEach(a=>a.onclick=()=>{hd.classList.remove('open');mb.setAttribute('aria-expanded',false)});
// [note, hour it peaks, how long it stays]
const S={gl:{n:'Grapefruit & Lily',h:[239,106,91],m:['Citrus, sharp and awake.','The fruit rounds off. Flowers start to show.','Lily and peony, in full.','Vanilla orchid and musk, close to the skin.'],k:[['Grapefruit',.4,1.6],['Passionfruit',1,1.6],['Peach',1.7,1.7],['Lily',3.4,1.7],['Peony',4,1.7],['Vanilla orchid',5.2,1.8],['Tonka bean',6.8,1.9],['Musk',7.6,2]]},
br:{n:'Blackcurrant & Rose',h:[122,79,184],m:['Dark berries, almost inky.','Saffron warms the fruit.','Rose, with the lights low.','Amber and patchouli, for the way home.'],k:[['Blackcurrant',.4,1.7],['Blackberry',1.1,1.7],['Saffron',2.2,1.7],['Rose',4,2],['Patchouli',6.4,1.9],['Amber',7.5,2]]},
rl:{n:'Rhubarb & Lychee',h:[217,86,127],m:['Tart enough to make you smile.','Lychee sweetens it. Bergamot keeps it light.','Damascene rose, very soft.','Vetiver, musk and cashmeran, like a soft shawl.'],k:[['Rhubarb',.4,1.6],['Lychee',1.2,1.7],['Bergamot',2.2,1.7],['Damascene rose',4.1,2],['Vetiver',5.9,1.7],['Musk',6.9,1.9],['Cashmeran',7.7,2]]},
bf:{n:'Belgium & Fudge',h:[124,65,40],m:['Belgian chocolate, just melted.','Cacao, then something from the oven.','Fudge, warm and slow.','Vanilla and caramel. People will ask.'],k:[['Belgian chocolate',.4,1.9],['Cacao',1.9,1.7],['Cupcake',3.2,1.7],['Fudge',4.5,1.8],['Vanilla',6.4,1.9],['Caramel',7.5,2]]}};
let s='gl',v=.6,drag=false,auto=!RM;const T=$('#t');
const st=(k,h)=>Math.max(0,1-Math.pow((h-k[1])/k[2],2));
function paint(){const o=S[s],m=Math.round(v*60/5)*5+540,H=Math.floor(m/60);$('#hh').textContent=(H>12?H-12:H)+':'+String(m%60).padStart(2,'0');$('#ap').textContent=H<12?'am':'pm';
 $('#ph2').textContent=o.m[v<1.4?0:v<3?1:v<5.2?2:3];[...$('#notes').children].forEach((l,i)=>{const a=st(o.k[i],v);l.style.opacity=.2+a*.8})}
function pick(k){s=k;R.dataset.s=k;$$('.tabs button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$$('#ph img').forEach(i=>i.classList.toggle('on',i.dataset.k===k));$('#notes').innerHTML=S[k].k.map(n=>'<li>'+n[0]+'</li>').join('');paint();air();mist()}
$$('.tabs button').forEach(b=>b.onclick=()=>pick(b.dataset.k));$$('.col').forEach(a=>a.onclick=()=>pick(a.dataset.k));
T.oninput=()=>{auto=false;v=+T.value;paint()};
const fit=c=>{const d=Math.min(2,devicePixelRatio||1),w=c.clientWidth,h=c.clientHeight;c.width=w*d;c.height=h*d;const g=c.getContext('2d');g.scale(d,d);return[g,w,h]};
// every note as a soft hill along the day
function air(){const[g,w,h]=fit($('#air')),o=S[s],[r,G,b]=o.h;o.k.forEach((k,i)=>{g.beginPath();g.moveTo(0,h);for(let x=0;x<=w;x+=4)g.lineTo(x,h-st(k,x/w*8)*h*(.5+.42*((i*37%10)/10)));g.lineTo(w,h);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(${r},${G},${b},.42)`);q.addColorStop(1,`rgba(${r},${G},${b},.05)`);g.fillStyle=q;g.fill()})}
// mist: fine droplets, one cone per spray
function mist(){$$('.sg button').forEach(b=>{const n=+b.dataset.n,[g,w,h]=fit(b.querySelector('canvas'));let q=n*97;const r=()=>(q=(q*16807)%2147483647)/2147483647,[R1,G1,B1]=S[s].h;for(let i=0;i<n;i++){const y=h*(i+.5)/n,a=(r()-.5)*.35;for(let j=0;j<Math.min(260,w*1.1);j++){const d=Math.pow(r(),.62)*w*.96,sp=(r()+r()+r()-1.5)*d*.19,x=6+d,Y=y+d*a*.4+sp;g.globalAlpha=.75*(1-d/(w*1.02));g.fillStyle=`rgb(${R1},${G1},${B1})`;g.beginPath();g.arc(x,Y,.5+r()*1.15,0,7);g.fill()}g.globalAlpha=1;g.beginPath();g.arc(5,y,2.6,0,7);g.fill()}})}
$$('.sg button').forEach(b=>b.onclick=()=>{$$('.sg button').forEach(x=>x.setAttribute('aria-pressed',x===b));$('#until').textContent={5:'1:00 pm',7:'3:00 pm',10:'5:00 pm'}[b.dataset.n]});
// layering
const pair=['gl','br'],COL={gl:'#ff9c89',br:'#a98be0',rl:'#f598b5',bf:'#b97a52'};
$$('.row').forEach((r,i)=>{r.innerHTML=Object.keys(S).map(k=>`<button class="${k}" data-k="${k}" aria-label="${S[k].n}"><img src="${$('.col.'+k+' img').src.replace('width=900','width=300')}" alt="" loading="lazy"></button>`).join('');r.onclick=e=>{const b=e.target.closest('button');if(!b)return;const o=pair[1-i];if(b.dataset.k===o)pair[1-i]=pair[i];pair[i]=b.dataset.k;mix()}});
function mix(){$$('.row').forEach((r,i)=>[...r.children].forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===pair[i])));$('.m0').style.background=`radial-gradient(circle at 32% 36%,${COL[pair[0]]} 0,${COL[pair[0]]}88 30%,transparent 62%)`;$('.m1').style.background=`radial-gradient(circle at 66% 56%,${COL[pair[1]]} 0,${COL[pair[1]]}88 30%,transparent 62%)`;const a=S[pair[0]].k,b=S[pair[1]].k;$('#mx').textContent=a[0][0]+' and '+b[0][0].toLowerCase()+' to start. '+a.at(-1)[0]+' and '+b.at(-1)[0].toLowerCase()+' by evening.'}
pick('gl');mix();addEventListener('resize',()=>{air();mist()});
// drift slowly through the day until someone takes over
if(!RM){let on=false,l=0;const f=t=>{if(!on||!auto)return;if(l)v=(v+(t-l)/2600)%8;l=t;T.value=v;paint();requestAnimationFrame(f)};new IntersectionObserver(e=>{on=e[0].isIntersecting;l=0;if(on)requestAnimationFrame(f)},{threshold:.25}).observe($('.stage'))}
})();
