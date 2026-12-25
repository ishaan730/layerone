const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>document.querySelector(s);
// benchmarks, exactly as published
const B=[{n:'CAP-Bench',d:'Cross-site work with complex browser actions, like dragging sliders and setting dates.',a:['Brownie','Opus 5.5','Sonnet 5.5','GPT 6.1 Sol'],t:[91,476,331,297],c:[.036,1.24,.72,.77],s:[86.5,84.1,78.1,80.8],h:['1m 31s','$0.036','86.5%']},
{n:'DeepSearchQA',d:'Difficult information-seeking questions that take several steps.',a:['Brownie','Opus 5','GPT 5.6 Sol'],t:[55,142,125],c:[.037,3.32,1.17],s:[84.9,77,73.6],h:['55s','$0.037','84.9%']},
{n:'Odysseys2',d:'Long, real-world tasks. Brownie is far quicker and cheaper here, while Opus 5.5 and Sonnet 5.5 score higher on accuracy.',a:['Brownie','Opus 5.5','Sonnet 5.5','GPT 6.1 Sol'],t:[345,1585,1316,1563],c:[.73,6.52,2.6,3.24],s:[70.6,76.1,73,70.2],h:['5m 45s','$0.73','70.6%']}];
const mt=s=>s<60?s+'s':(s/60|0)+'m '+String(s%60).padStart(2,'0')+'s';
const mets=b=>[['Mean time',b.t,mt,Math.max(...b.t),b.h[0]],['Mean cost per task',b.c,v=>'$'+(v<.1?v.toFixed(3):v.toFixed(2)),Math.max(...b.c),b.h[1]],['Accuracy',b.s,v=>v.toFixed(1)+'%',100,b.h[2]]];
const cols=b=>mets(b).map(m=>`<div class="m"><h3>${m[0]}</h3><div class="bigv">${m[4]}</div>${b.a.map((a,k)=>`<div class="bar${k?'':' us'}"><div><span>${a}</span><span>${m[2](m[1][k])}</span></div><i style="--v:0" data-v="${m[1][k]/m[3]*100}"></i></div>`).join('')}</div>`).join('');
const grow=el=>requestAnimationFrame(()=>requestAnimationFrame(()=>el.querySelectorAll('.bar i').forEach(e=>e.style.setProperty('--v',e.dataset.v))));
// a real answer from the technical report: SFO to Mexico City, January 2027
const F=[['7 to 10 Jan',690,'6:31 AM','8:25 AM',765],['14 to 17 Jan',672,'10:32 PM','8:30 AM',683],['21 to 24 Jan',487,'10:32 PM','8:30 AM',538],['28 to 31 Jan',540,'10:32 PM','8:30 AM',597]];
const TB='<table class="ft"><thead><tr><th>Weekend</th><th>Airline</th><th>Google Flights</th><th>Leaves SFO</th><th>Leaves MEX</th><th>Kayak</th></tr></thead><tbody>'+F.map(f=>`<tr class="${f[1]===487?'best':''}"><td>${f[0]}</td><td>Aeromexico</td><td><b>$${f[1]}</b></td><td>${f[2]}</td><td>${f[3]}</td><td>$${f[4]}</td></tr>`).join('')+'</tbody></table>';
const JS=`{
  "cheapest_weekend": "2027-01-21 to 2027-01-24",
  "table": [
    ...
    {
      "weekend": "2027-01-21 to 2027-01-24",
      "airline": "Aeromexico",
      "cheapest_nonstop_round_trip_usd": 487,
      "kayak_cheapest_nonstop_usd": 538,
      "kayak_airline": "Aeromexico",
      "outbound_sfo_to_mex": "10:32 PM (22:32) SFO-MEX arr 4:55 AM +1",
      "return_mex_to_sfo": "08:30 MEX-SFO arr 11:29",
      ...
    },
    ...
  ]
}`;
const trip=$('#trip');if(trip){trip.innerHTML='<div class="ask"><p>Find the cheapest nonstop round trip from San Francisco to Mexico City for a long weekend in January 2027. Check every Thursday-to-Sunday pair.</p><div class="t">36s<small>from request to answer</small></div></div><div class="ans"><div class="vt"><button aria-pressed="true">What you see</button><button aria-pressed="false">What your agent gets</button><span>Two sites checked</span></div><div id="v0">'+TB+'</div><pre id="v1" hidden tabindex="0"></pre></div>';$('#v1').textContent=JS;const b=[...trip.querySelectorAll('.vt button')];b.forEach((x,i)=>x.onclick=()=>{b.forEach((y,k)=>y.setAttribute('aria-pressed',k===i));$('#v0').hidden=i!==0;$('#v1').hidden=i!==1})}
const cp=$('#copy');if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText($('#cmd').textContent);$('#copy').textContent='Copied'}catch(e){const r=document.createRange();r.selectNodeContents($('#cmd'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent='Selected'}setTimeout(()=>$('#copy').textContent='Copy',1800)};
const mbtn=$('.mb');if(mbtn)mbtn.onclick=()=>{const o=$('header').classList.toggle('open');mbtn.setAttribute('aria-expanded',o);mbtn.textContent=o?'Close':'Menu'};
