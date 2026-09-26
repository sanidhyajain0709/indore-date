/* ===== SECRET CODES — one 4-digit PIN per stop, in route order. Change them here. ===== */
const PINS=["2409","1402","1911","0512","1808","1717","3110","0606","2501","1414"];
const $=(s,r=document)=>r.querySelector(s),RM=matchMedia('(prefers-reduced-motion: reduce)').matches,pick=a=>a[Math.random()*a.length|0],P=['#a44559','#e58ea0','#b8934a','#f2b48a','#8e2a45'];
const S=[
{t:"10:00 AM – 10:10 AM",n:"Bapat Square",i:"❤️",d:"Pick her up.\nGive her the little flower.\nStart the playlist.\nAnd let the day begin.",bt:"Open a little note 💌",m:"Aaj ka plan simple hai —\nbas tumhare saath poora din. ❤️"},
{t:"10:10 AM – 10:50 AM",n:"Khajrana Ganesh Mandir",i:"🕊️",d:"First stop.\nA little prayer, a little peace,\nand a beautiful beginning to our day.",bt:"Open a little note 💌",m:"May this day become one of those memories\nwe smile about long after it's over."},
{t:"10:50 AM – 11:30 AM",n:"Lal Bagh Palace",i:"📸",d:"Walk slowly.\nTake a few pictures.\nForget about the clock.",bt:"Open a little note 💌",m:"One day we'll look back at these pictures\nand remember how young, happy and in love we were."},
{t:"11:30 AM – 12:00 PM",n:"Kanch Mandir",i:"🤍",d:"A quiet little pause in the middle of our day.",bt:"Open a little note 💌",m:"If I could freeze one thing today,\nit wouldn't be a place.\n\nIt would be this feeling of\nhaving you beside me."},
{t:"12:00 PM – 12:45 PM",n:"Lunch Together",i:"🍜",d:"No fancy restaurant.\nJust good food and better company.",k:"lunch",m:""},
{t:"12:45 PM – 1:05 PM",n:"Bada Ganpati Mandir",i:"🙏",d:"One more little blessing\nbefore we go on.",bt:"Open a little note 💌",m:"Wherever we go today,\nI just hope we carry this peace with us."},
{t:"1:05 PM – 1:40 PM",n:"Airport Road Ride",i:"🌙",d:"This is where we slow everything down.",k:"ride",m:""},
{t:"1:40 PM – 2:20 PM",n:"Hinkargiri Temple",i:"🤍",d:"One more peaceful stop before the ride home.",bt:"Open a little note 💌",m:"Let's always make time\nfor days that don't need a reason."},
{t:"2:20 PM – 3:00 PM",n:"Slow Airport Road Ride",i:"❤️",d:"",big:["Don't rush home yet.","Let's take the road slowly."],bt:"Open a little note 💌",m:"The day is almost over,\nbut I hope this feeling stays a little longer."},
{t:"3:00 PM – 3:20 PM",n:"Bapat Square — Goodbye",i:"💌",d:"Back where we started.",big:["And somehow,\nI'd still choose this day again."],bt:"Open a little note 💌",m:"Thank you for spending your day with me.\n\nThe places were beautiful,\nbut you were my favourite part of all of them.\n\n❤️"}];
const N=[["For when you miss me","💭","If I'm not beside you,\nremember that somewhere,\nI'm probably smiling because\nI have you."],["For when you're smiling","😊","Keep that smile.\nI hope I get to be one of the reasons\nbehind it for a very long time."],["For our next date","🗓️","This day isn't the end of our plans.\nIt's just another memory\nbefore the next one."],["For a bad day","🌧️","You don't have to be okay all the time.\nOn the days you aren't,\nI'm still here."],["For when you need a hug","🤗","Consider this your digital hug\nuntil I can give you the real one. 🤍"],["For our future","✨","I don't know every place we'll go,\nbut I know who I want beside me."],["For today","🌸","Today isn't about expensive places.\nIt's about having you beside me."],["Just because ❤️","💌","I love the little moments with you\nthat nobody else gets to see."]];
const L={pr:["Paint our first memory together.","Paint how you see me.","Paint our perfect future date.","Paint the feeling of being with me.","Paint us without using faces.","Paint the happiest version of us."],lr:["One dish each, then share dessert.","Order one thing neither of us has tried.","You choose my food, I choose yours.","No phones during lunch.","First person to laugh buys the next drink."]};
const CH="THE CANVAS CHALLENGE\n\nPaint each other without trying to make it perfect.\n\nThen write on the back:\n“Our Indore Date\n28 September 2026 ❤️”\n\nKeep the painting.\nKeep the memory.";
const QS=["Today isn't about how many places we visit.\n\nIt's about how much time we get to spend together.","So let's slow down.","Every place today is a little secret.\n\nAnd only you get to unlock it. ❤️"];
const FQ=["Some days don't need a reason, only a person.","Home isn't always a place. Sometimes it's someone.","Slow roads feel shorter with you beside me.","Every little moment with you becomes a memory.","I'd pick an ordinary day with you, every time.","Where we're going matters less than who's beside me.","You make the quiet moments the loudest ones in my heart.","Just a bike, a road, and you."];
const M=S.map(s=>s.m).concat(N.map(n=>n[2]));
let st={p:'hero',i:0,r:0,g:[]},T,qn,v='',lock=0;
try{const x=JSON.parse(localStorage.getItem('indore-date'));if(x&&x.p)st=x}catch(e){}
const save=()=>{try{localStorage.setItem('indore-date',JSON.stringify(st))}catch(e){}};
const btn=(a,t,x='')=>`<button class="btn ${x}" ${a}>${t}</button>`;
const road=g=>`<div class="road ${g?'go':''}" aria-hidden="true"><i class="ln"></i>${[0,1,2,3].map(n=>`<i class="sk" style="--y:${16+n*15};--d:-${n*.35}s"></i>`).join('')}<span class="bk">🏍️</span></div>`;
const ra=(i,r)=>r?`<span class="stamp">✓ Reached · ${r}</span>${btn('data-a="next"','Continue ❤️','pri')}`:btn('data-a="reach"',"We've reached 📍",'pri big-btn');
const V={
hero:()=>`<section class="pg hero"><div class="hearts" aria-hidden="true"></div><div class="hin"><p class="eye">28 • 09 • 2026</p><h1>Just You <em>&amp;</em> Me</h1><p class="sub">Our little day in Indore ❤️</p><p class="hrs">10 AM — 5 PM</p><span class="pill">Bike Date • Indore</span><br>${btn('data-a="begin"','Begin Our Day ❤️','pri big-btn')}</div></section>`,
quotes:()=>`<section class="pg"><div class="qs" data-a="tap"><p class="qt ser" aria-live="polite"></p><small>tap to continue</small></div>${btn('id="qgo" data-a="qgo" hidden','Enter the code ❤️','pri big-btn')}</section>`,
pin:i=>`<section class="pg"><div class="fq" aria-hidden="true">${FQ.map((q,j)=>`<span style="--x:${[2,27,52,10,40,50,20,45][j]}%;--t:${16+j*2}s;--d:-${j*2.4}s">${q}</span>`).join('')}</div><div class="pc"><p class="eye">A little surprise awaits</p><h2 class="ser">Enter the secret code</h2><p class="mu">Ask him for it. Where we go next is still a surprise. ❤️</p><div class="dots" id="dots" role="img" aria-label="4 digit code"><i></i><i></i><i></i><i></i></div><p class="pe" id="pe" role="alert"></p><div class="kp">${[1,2,3,4,5,6,7,8,9,'',0,'⌫'].map(k=>k===''?'<i></i>':`<button class="key" data-k="${k=='⌫'?'x':k}" aria-label="${k=='⌫'?'Delete':k}">${k}</button>`).join('')}</div></div></section>`,
place:i=>{const s=S[i];let x='',a='';
if(s.k=='road')x=road(1);
if(s.k=='paint'){x='<div class="out" id="ch"></div><p class="pr" id="pr" aria-live="polite"></p>';a=btn('data-a="ch"','Reveal our little challenge ✨','pri')+btn('data-a="rand" data-t="pr"','Give us a random prompt 🎲')}
if(s.k=='lunch'){x='<p class="pr" id="lr" aria-live="polite"></p>';a=btn('data-a="rand" data-t="lr"','Pick a rule for this stop 🎲','pri')}
if(s.k=='ride'){x=road(0)+'<div class="out ser" id="rd">No destination.\nNo rush.\nJust music,\nthe road,\nand you.</div>';a=btn('data-a="ride"','Start the slow ride 🌙','pri')}
if(s.bt)a+=btn(`data-m="${i}"`,s.bt,s.k?'':'pri');
const big=(s.big||[]).map((t,j)=>`<p class="lg ${j?'it':''}">${t}</p>`).join('');
return `<section class="pg"><article class="card ${s.k=='paint'?'paint':''}"><p class="time">Surprise unlocked ✨</p><span class="ic" aria-hidden="true">♥</span><h2>A moment for us ❤️</h2>${big}${x}<div class="acts">${a}</div><div class="ra" id="ra">${ra(i,st.r)}</div></article></section>`},
snap:()=>`<section class="pg snap"><div class="vf" aria-hidden="true">📸</div><h2>Before we move on…</h2><p class="t">Take a few pictures together.\nA selfie, a silly one, a quiet one.\nThese are the moments we'll look back at.</p>${btn('data-a="snap"','We took some 📸','pri big-btn')}</section>`,
end:()=>`<section class="pg fin"><h2>Until our next little adventure...</h2><p class="d">28 • 09 • 2026</p><p class="t">Just you.\nJust me.\nAnd one beautiful day.</p><span class="hb" aria-hidden="true">♥</span><h3 class="ser">Our day, stop by stop</h3><p class="mu">Started ${st.g[0]||'—'} · Ended ${st.g[9]||'—'}</p><ol class="lgl">${S.map((s,i)=>`<li><b>${i+1}</b><div><strong>${s.n}</strong><small>Planned ${s.t}</small></div><em>${st.g[i]?'✓ '+st.g[i]:'—'}</em></li>`).join('')}</ol><h3 class="ser">Open a Note Whenever You Want ❤️</h3><div class="ng">${N.map((n,j)=>`<button class="note" data-m="${S.length+j}"><span aria-hidden="true">${n[1]}</span>${n[0]}</button>`).join('')}</div>${btn('data-a="replay"','Replay Our Day ❤️','pri')}<div class="sec">${btn('data-a="secret"',"Don't click this 👀")}</div></section>`};
const H={
hero:()=>{if(RM)return;const h=$('.hearts');for(let i=0;i<12;i++){const e=document.createElement('i');e.textContent='♥';e.style.cssText=`left:${Math.random()*100}%;font-size:${10+Math.random()*16}px;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*14}s`;h.append(e)}},
quotes:()=>{let k=0;const p=$('.qt'),g=$('#qgo');qn=()=>{clearTimeout(T);if(k>=QS.length)return;p.classList.remove('on');void p.offsetWidth;p.textContent=QS[k++];p.classList.add('on');if(k<QS.length)T=setTimeout(qn,4800);else g.hidden=false};qn()},
place:i=>{const c=$('#ch');if(c)c.textContent=CH}};
function show(p,i=0,r=0){clearTimeout(T);st={p,i,r,g:st.g||[]};save();v='';lock=0;$('#app').innerHTML=V[p](i);H[p]&&H[p](i);scrollTo(0,0);
}
/* burst / flash */
function burst(x,y,n=10,sp=260){if(RM)return;for(let i=0;i<n;i++){const e=document.createElement('i');e.className='bh';e.textContent=pick(['❤','♥','✦','●','♥']);e.style.cssText=`left:${x}px;top:${y}px;color:${pick(P)};--s:${.6+Math.random()*.9};--dx:${(Math.random()-.5)*sp}px;--dy:${-60-Math.random()*sp*.9}px`;document.body.append(e);setTimeout(()=>e.remove(),1400)}}
const ctr=b=>{const r=b.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function flash(){if(RM)return;const f=document.createElement('div');f.className='fsh';document.body.append(f);setTimeout(()=>f.remove(),600)}
/* modal */
const mo=$('#mo'),mt=$('#mt'),mx=$('#mx');let last;
function open(t,b){last=b;mt.textContent=t;mo.classList.add('on');mo.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';mx.focus()}
function shut(){mo.classList.remove('on');mo.setAttribute('aria-hidden','true');document.body.style.overflow='';last&&last.focus&&last.focus()}
mo.addEventListener('click',e=>{if(e.target===mo||e.target===mx)shut()});
/* PIN */
function key(k){if(st.p!='pin'||lock)return;const d=$('#dots');if(k=='x')v=v.slice(0,-1);else if(v.length<4)v+=k;[...d.children].forEach((s,j)=>s.classList.toggle('f',j<v.length));$('#pe').textContent='';
if(v.length<4)return;lock=1;
if(v==PINS[st.i]){burst(innerWidth/2,innerHeight/2,22,420);setTimeout(()=>show('place',st.i),RM?0:600)}
else{d.classList.add('sh');$('#pe').textContent='Not quite — ask him again 😉';setTimeout(()=>{d.classList.remove('sh');v='';lock=0;[...d.children].forEach(s=>s.classList.remove('f'))},500)}}
addEventListener('keydown',e=>{if(mo.classList.contains('on')){if(e.key=='Escape')shut();if(e.key=='Tab'){e.preventDefault();mx.focus()}return}
if(st.p=='pin'&&e.target.tagName!='BUTTON'||st.p=='pin'&&/^\d$/.test(e.key)||e.key=='Backspace'&&st.p=='pin'){if(/^\d$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('x')}});
/* actions */
document.addEventListener('click',e=>{const b=e.target.closest('[data-m],[data-a],[data-k]');if(!b)return;const[x,y]=ctr(b);
if(b.dataset.k){key(b.dataset.k);return}
if(b.dataset.m!=null){burst(x,y,9);open(M[b.dataset.m],b);return}
const a=b.dataset.a,c=b.closest('.card');
if(a=='begin'){b.classList.add('pop');burst(x,y,16);setTimeout(()=>show('quotes'),RM?0:450)}
if(a=='tap')qn&&qn();
if(a=='qgo')show('pin',0);
if(a=='reach'){const tm=new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});st.r=tm;(st.g=st.g||[])[st.i]=tm;save();$('#ra').innerHTML=ra(st.i,tm);burst(x,y,16)}
if(a=='next')show('snap',st.i);
if(a=='snap'){flash();burst(x,y,12);const i=st.i;setTimeout(()=>i<9?show('pin',i+1):show('end',i),RM?0:650)}
if(a=='ch')$('#ch').classList.toggle('on');
if(a=='rand'){const p=$('#'+b.dataset.t),l=L[b.dataset.t];let s;do s=pick(l);while(s==p.textContent&&l.length>1);p.classList.remove('on');void p.offsetWidth;p.textContent=s;p.classList.add('on');burst(x,y,6,160)}
if(a=='ride'){$('.road',c).classList.add('go');$('#rd').classList.add('on');burst(x,y,8)}
if(a=='replay'){try{localStorage.removeItem('indore-date')}catch(er){}st.g=[];show('hero')}
if(a=='secret'){burst(x,y,46,520);setTimeout(()=>burst(innerWidth/2,innerHeight/2,40,600),250);open("Okay, you clicked it. 😂\n\nHere's the truth:\n\nGetting to spend the whole day with you?\n\nPriceless. ❤️",b)}});
show(st.p,st.i,st.r);