{
const $=i=>document.getElementById(i),KEY='ais-site-v1',GAP=[0,1,3,7];
const all=CH.flatMap(c=>c.Q.map(q=>(q.ch=c,q))),by=Object.fromEntries(all.map(q=>[q.id,q]));
const today=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S={log:{},runs:{},bw:false};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const due=()=>all.filter(q=>S.log[q.id]&&S.log[q.id].d<=today()),known=c=>c.Q.filter(q=>S.log[q.id]&&S.log[q.id].b>0).length,wrong=c=>c.Q.filter(q=>S.log[q.id]&&S.log[q.id].b===0);
function learn(id,ok){const l=S.log[id],t=today();if(!ok)S.log[id]={b:0,d:t};else if(!l||l.d<=t){const b=Math.min((l?l.b:0)+1,3);S.log[id]={b,d:t+GAP[b]}}}
const view=()=>{const h=location.hash.slice(1);return CH.some(c=>c.k===h)||h==='mix'||h==='today'?h:'home'};
const pick=(v,m)=>{const c=CH.find(c=>c.k===v);
 if(v==='mix')return mix(CH.flatMap(c=>mix(c.Q).slice(0,3)));
 if(v==='today')return mix(due()).slice(0,25);
 if(m==='quick')return mix(mix(c.Q).slice(0,10));
 if(m==='bad')return mix(wrong(c));
 if(m==='all')return mix(c.Q);
 return c.Q.filter(q=>'g'+q.g===m)};
function start(v,m){const ids=pick(v,m).map(q=>q.id),ord={};ids.forEach(i=>ord[i]=by[i].fix||mix(by[i].o.map((_,n)=>n)));S.runs[v]={m,ids,pos:0,ans:{},h:{},e:{},gs:{},ord};save()}
const chips=c=>{const r=S.runs[c.k],n=wrong(c).length;return [['quick','Quick 10'],...c.g.map((t,i)=>['g'+i,t]),['all','All '+c.Q.length],['bad',`My mistakes (${n})`]].map(([k,t])=>`<button data-m="${k}" aria-pressed="${r.m===k}">${t}</button>`).join('')};
function quiz(v){const r=S.runs[v],n=r.ids.length,c=CH.find(c=>c.k===v);if(c)$('chips').innerHTML=chips(c);const el=$('quiz');
 if(!n){el.innerHTML=`<h3 id="q" tabindex="-1">${v==='today'?'Nothing to review right now':'No mistakes here'}</h3><p class="lead">${v==='today'?'Questions you have answered come back here after 1, 3 and 7 days. Wrong answers come back the same day.':'Wrong answers are kept here until you get them right.'}</p><div class="acts"><a class="btn main" href="#mix">Mix all five parts</a></div>`;return}
 if(r.pos>=n)return done(v,r,el);
 const q=by[r.ids[r.pos]],a=r.ans[q.id],ok=a!==undefined;
 el.innerHTML=`<div class="meta"><span>${c?q.ch.g[q.g]:q.ch.n}</span><span>${r.pos+1} of ${n}</span></div><div class="bar"><b style="width:${(r.pos+(ok?1:0))/n*100}%"></b></div>${q.kick?`<p class="kick">${q.kick}</p>`:''}<h3 id="q" tabindex="-1">${q.q}</h3><div class="opts ${q.fix&&!ok?'short':''}" id="opts">`+
 r.ord[q.id].map(i=>{const k=i===0,cl=ok?(k?'r':i===a?'w':''):'',l=k?(a===0?'Correct.':'Right answer.'):i===a?'Your answer is wrong.':'Not this one.';return `<button data-o="${i}" class="${cl}" ${ok?'disabled':''}>${q.o[i][0]}${ok?`<small><em>${l}</em> ${q.o[i][1]}</small>`:''}</button>`}).join('')+'</div>'+
 (r.h[q.id]&&!ok?`<p class="note"><b>Hint:</b> ${q.hint}</p>`:'')+(ok&&r.e[q.id]?`<p class="note"><b>More simply:</b> ${q.easy}</p>`:'')+
 `<div class="acts">${r.pos?'<button data-a="back">Back</button>':''}${ok?(r.e[q.id]?'':'<button data-a="easy">I still don’t understand</button>')+(a===0?`<button data-a="guess" ${r.gs[q.id]?'disabled':''}>${r.gs[q.id]?'It will come back':'I was guessing'}</button>`:''):r.h[q.id]?'':'<button data-a="hint">Give me a hint</button>'}<button data-a="next" id="nextb" class="end ${ok?'main':''}">${ok?(r.pos+1===n?'See my result':'Next question'):'Skip'}</button></div>`}
function done(v,r,el){const g=r.ids.filter(i=>r.ans[i]===0).length,n=r.ids.length,c=CH.find(c=>c.k===v),f=q=>c?q.ch.g[q.g]:q.ch.n,ks=[...new Set(r.ids.map(i=>f(by[i])))];
 el.innerHTML=`<h3 id="q" tabindex="-1">You got ${g} of ${n}</h3><p class="lead">${g===n?'All correct. Come back tomorrow: a second day helps you keep it.':g/n>=.8?'Good level. Repeat your mistakes, then come back tomorrow.':'Read the one-page sheet, then try the weakest group again.'}</p><div class="res">${ks.map(k=>{const s=r.ids.filter(i=>f(by[i])===k),o=s.filter(i=>r.ans[i]===0).length;return `<div><b>${k}</b><span>${o} of ${s.length}</span><i><u style="width:${o/s.length*100}%"></u></i></div>`}).join('')}</div><div class="acts">${c&&wrong(c).length?'<button class="main" data-m="bad">Repeat my mistakes</button>':''}${v==='today'?'':`<button data-m="${r.m==='bad'?'quick':r.m}">${c?'Another round':'New mix'}</button>`}<a class="btn" href="#home">All parts</a></div>`}
const glyph=k=>`<svg viewBox="0 0 124 108" aria-hidden="true">${GLYPH[k]}</svg>`;
function home(){const d=due().length;return `<header class="band top"><div class="in"><h1>AIS exam revision</h1><p>Choose a part of the exam. Each one keeps its own colour everywhere.</p></div></header>
<nav class="doors" aria-label="Exam parts">${CH.map(c=>`<a href="#${c.k}" class="door c-${c.k}">${glyph(c.k)}<strong>${c.n}</strong><span>${c.t}</span><i><u style="width:${known(c)/c.Q.length*100}%"></u></i><small>${known(c)} of ${c.Q.length} learned</small></a>`).join('')}</nav>
<section class="band"><div class="in two"><a class="big" href="#today"><strong>Today’s review</strong><span>${d?d+(d===1?' question is':' questions are')+' waiting for you':'Nothing is waiting yet. Start with a part above.'}</span></a><a class="big" href="#mix"><strong>Mix all five parts</strong><span>15 questions in random order, like the real exam</span></a></div></section>
<section class="band alt"><div class="in"><h2>The day before the exam</h2><ol class="steps"><li><b>Say it first.</b> Open each part and answer the three or four memory questions aloud.</li><li><b>Do today’s review.</b> It brings back what you got wrong or guessed.</li><li><b>Draw on paper.</b> One MOT, one BPMN and one fish, then compare with the solution.</li><li><b>Finish with the mix.</b> The exam doesn’t tell you which lesson a question comes from.</li></ol></div></section>
<section class="band"><div class="in"><h2>Why the site works this way</h2><div class="why"><p><b>Questions before rereading.</b> A large review of ten study techniques rated practice tests and spaced study highest, and rereading low. <a href="https://scholars.duke.edu/publication/954654">Dunlosky et al.</a></p><p><b>Wrong answers explained.</b> Multiple choice can leave false ideas behind. Feedback reduces this. <a href="https://pubmed.ncbi.nlm.nih.gov/18491500/">Butler and Roediger</a></p><p><b>Parts mixed together.</b> Mixing helps most when categories look alike, such as strength and opportunity. <a href="https://pubmed.ncbi.nlm.nih.gov/31556629/">Brunmair and Richter</a></p><p><b>Colour as a code, then removed.</b> In one study, people who learned with colour cues and were tested without them did worst. Your exam may be black and white, so use Exam view. <a href="https://link.springer.com/article/10.1007/s10639-021-10796-6">Skulmowski</a></p></div><p class="src">The questions were written from your teacher’s slides, TDs and classes. They are not real exam questions. Your progress is saved in this browser only.</p></div></section>`}
function chapter(c){return `<header class="band hero c-${c.k}"><div class="in"><a href="#home">All parts</a><div class="ht">${glyph(c.k)}<div><h1>${c.n}</h1><p>${c.exam}</p></div></div><div class="trick"><h2>${c.trick[0]}</h2><p>${c.trick[1]}</p></div></div></header>
<section class="band"><div class="in"><h2>Say it first</h2><p class="lead">Answer aloud before you open each one. Trying to remember is what builds the memory.</p><div class="rec">${c.recall.map(r=>`<details><summary>${r[0]}</summary><p>${r[1]}</p></details>`).join('')}</div></div></section>
<section class="band alt"><div class="in"><h2>Questions</h2><div id="chips" class="chips" role="group" aria-label="Choose questions"></div><div id="quiz" aria-live="polite"></div></div></section>
${c.draw?`<section class="band"><div class="in"><div class="dh"><h2>Draw it on paper, then compare</h2>${c.k==='swot'?'':'<button data-a="bw" aria-pressed="'+S.bw+'">Exam view, no colour</button>'}</div>${c.k==='mot'||c.k==='bpmn'?'<p class="key"><b class="k1">Events</b> <b class="k2">Work</b> <b class="k3">Conditions</b></p>':''}${c.draw.map(d=>`<details class="dr"><summary>${d[0]}</summary><p class="task">${d[1]}</p><details class="sol"><summary>Show the solution</summary>${DRAW[d[2]]()}<p class="src">${d[3]}</p></details></details>`).join('')}</div></section>`:''}
<section class="band ${c.draw?'alt':''}"><div class="in"><h2>One-page sheet</h2><div class="sheet">${c.sheet.map(s=>`<section><h3>${s[0]}</h3><ul>${s[1].map(x=>`<li>${x}</li>`).join('')}</ul></section>`).join('')}</div></div></section>`}
const simple=(v)=>`<header class="band top"><div class="in"><a href="#home">All parts</a><h1>${v==='mix'?'Mix all five parts':'Today’s review'}</h1><p>${v==='mix'?'Three questions from each part, in random order.':'Questions that are due today, from every part.'}</p></div></header><section class="band"><div class="in"><div id="quiz" aria-live="polite"></div></div></section>`;
function go(){const v=view(),c=CH.find(c=>c.k===v);document.body.className=(c?'c-'+v:'')+(S.bw?' bw':'');$('app').innerHTML=v==='home'?home():c?chapter(c):simple(v);
 if(v!=='home'){const r=S.runs[v];if(!r||!r.ids.every(i=>by[i]&&r.ord[i])||(v==='today'&&r.pos>=r.ids.length))start(v,'quick');quiz(v)}scrollTo(0,0)}
const up=()=>{const q=$('q');if(!q)return;q.focus({preventScroll:true});if($('quiz').getBoundingClientRect().top<0)$('quiz').scrollIntoView({block:'start'})};
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const v=view(),r=S.runs[v],d=b.dataset;
 if(d.a==='bw'){S.bw=!S.bw;document.body.classList.toggle('bw',S.bw);b.setAttribute('aria-pressed',S.bw);save();return}
 if(d.m){start(v,d.m);quiz(v);up();return}
 const id=r&&r.ids[r.pos];
 if(d.o!==undefined){if(r.ans[id]!==undefined)return;r.ans[id]=+d.o;learn(id,+d.o===0);save();quiz(v);$('nextb').focus({preventScroll:true});return}
 if(d.a==='hint')r.h[id]=1;if(d.a==='easy')r.e[id]=1;if(d.a==='guess'){r.gs[id]=1;learn(id,false)}
 if(d.a==='next')r.pos++;if(d.a==='back')r.pos--;
 if(d.a){save();quiz(v);if(d.a==='next'||d.a==='back')up()}});
addEventListener('hashchange',go);
addEventListener('claude:export',e=>{if($('opts'))e.detail.setRows('#opts',all.map(q=>({Part:q.ch.n,Question:q.q,Answer:q.o[0][0],Why:q.o[0][1]})))});
const boot=d=>{let o=d&&d.log?d:null;if(!o)try{o=JSON.parse(localStorage.getItem(KEY));
  if(!o){const w=JSON.parse(localStorage.getItem('ais-ch1-v1'));if(w&&w.log){o={log:{},runs:{},bw:false};for(const k in w.log)o.log['c1-'+k.slice(1)]=w.log[k]?{b:1,d:today()+1}:{b:0,d:today()}}}}catch(e){}
 if(o&&o.log&&o.runs)S=o;go()};
const hot=window.claude&&window.claude.hot;hot&&hot.snapshot&&hot.snapshot(()=>S);hot&&hot.ready?hot.ready(boot):boot(hot&&hot.data);
}
