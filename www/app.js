const $=id=>document.getElementById(id),NOW=()=>Date.now(),DAY=864e5,INT=[0,1,3,7,16,35];
const LG=[['en','English'],['si','සිංහල'],['ta','தமிழ்'],['hi','हिन्दी'],['ja','日本語'],['zh','中文'],['ko','한국어'],['ar','العربية'],['fr','Français'],['es','Español'],['de','Deutsch'],['ru','Русский'],['pt','Português'],['it','Italiano'],['tr','Türkçe'],['id','Indonesia']];
const SIM=[['RO','TD','AD','MD'],['ID','MC','PL'],['AU','NZ'],['SK','SI','RU','RS'],['NL','LU'],['IE','CI','IT'],['NO','IS','DK','SE','FI'],['CO','EC','VE'],['SD','EG','YE','IQ','SY'],['US','LR','MY'],['GH','ET','BO','GN','ML','SN','CM'],['BE','DE'],['TN','TR']];
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let DB=ld('ft2',{p:{},t:{ld:'',str:0,n:0}}),S=ld('ft2s',{k:'A',g:'',s:0,m:'f',l:'en',o:'r',sel:Object.keys(K),seed:7});
if(!K[S.k]&&!'MRX'.includes(S.k))S.k='A';
const sv=()=>{try{localStorage.setItem('ft2',JSON.stringify(DB));localStorage.setItem('ft2s',JSON.stringify(S))}catch(e){}};
const by={};C.forEach(x=>by[x.c]=x);
const bx=x=>(DB.p[x.c]||{}).b||0,mem=x=>bx(x)>=3;
const dn={};
const nm=x=>{if(S.l==='en')return x.n;try{dn[S.l]=dn[S.l]||new Intl.DisplayNames([S.l],{type:'region'});const v=dn[S.l].of(x.c);return v&&v!==x.c?v:x.n}catch(e){return x.n}};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function sh(a,t){a=a.slice();const r=()=>{t|=0;t=t+0x6D2B79F5|0;let m=Math.imul(t^t>>>15,1|t);m=m+Math.imul(m^m>>>7,61|m)^m;return((m^m>>>14)>>>0)/4294967296};for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=s=>String(s).replace(/[<>&"]/g,'');
const nz=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'');
function lev(a,b){const m=[];for(let i=0;i<=a.length;i++)m[i]=[i];for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function lst(){if(S.k==='R')return C.filter(mem);if(S.k==='X')return[...new Set(SIM.flat())].map(c=>by[c]);
 if(S.k==='M')return sh(C.filter(x=>S.sel.includes(x.k)),S.seed);
 return C.filter(x=>x.k===S.k&&(!S.g||x.r===S.g)).sort((p,q)=>(S.o==='r'?p.r.localeCompare(q.r):0)||p.n.localeCompare(q.n))}
const stg=()=>{const a=lst(),r=[];for(let i=0;i<a.length;i+=10)r.push(a.slice(i,i+10));return r};
const flat=()=>S.k==='R'||S.k==='X';
const pool=()=>flat()?lst():(stg()[S.s]||[]);
let cur=null,ph='q',res=null,last=null,opts=[];
function pick(){ph='q';res=null;const p=pool();if(!p.length){cur=null;return}
 const w=p.map(x=>{if(x.c===last&&p.length>1)return 0;const d=(DB.p[x.c]||{}).d||0;let v=[6,3,2,1,1,1][bx(x)];if(S.k==='R'&&d<=NOW())v*=4;return v});
 let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;for(;i<p.length-1&&(r-=w[i])>=0;i++);cur=p[i];mk()}
function mk(){opts=[];if(!'npc'.includes(S.m))return;
 const g=SIM.find(a=>a.includes(cur.c));let ds=shuf(C.filter(x=>x.c!==cur.c&&x.k===cur.k));
 if(g&&Math.random()<.6)ds=[...shuf(g.filter(c=>c!==cur.c).map(c=>by[c])),...ds];
 const seen=new Set([S.m==='c'?cur.p:cur.c]),o=[cur];
 for(const x of ds){const key=S.m==='c'?x.p:x.c;if(seen.has(key))continue;seen.add(key);o.push(x);if(o.length>=4)break}
 opts=shuf(o)}
function grade(ok,pk){if(ph!=='q')return;const e=DB.p[cur.c]||(DB.p[cur.c]={b:0,d:0,w:0,s:0});e.s++;
 if(ok){e.b=Math.min(e.b+1,5);e.d=NOW()+INT[e.b]*DAY}else{e.b=0;e.w++;e.d=NOW()}
 const t=DB.t,td=new Date().toDateString();if(t.ld!==td){t.str=t.ld===new Date(NOW()-DAY).toDateString()?t.str+1:1;t.ld=td;t.n=0}t.n++;
 last=cur.c;res={ok,pk};ph='a';sv();render()}
function aT(){const v=nz($('ti').value);if(!v)return;
 const ok=[cur.n,nm(cur)].some(n=>{n=nz(n);return v===n||(n.length>6&&lev(v,n)<=1)});grade(ok,$('ti').value)}
function mt(e){const c=e.target.dataset&&e.target.dataset.c;if(c&&S.m==='m'&&ph==='q')grade(c===cur.c,c)}
const nx=()=>{pick();render()};
const go=k=>{S.k=k;S.g='';S.s=0;last=null;sv();pick();render()};
const sg=v=>{S.g=v;S.s=0;last=null;sv();pick();render()};
const gs=(k,s)=>{S.k=k;S.s=s;last=null;sv();pick();render()};
const tg=k=>{const i=S.sel.indexOf(k);if(i>=0){if(S.sel.length>1)S.sel.splice(i,1)}else S.sel.push(k);S.s=0;sv();op();if(S.k==='M'){pick();render()}};
const fi=(x,c)=>`<img class="${c}" src="${F[x.c.toLowerCase()]}" alt="">`;
function mp(b,hl,bad,dots,cls){const r=Math.max(b[2]/110,2.2);
 let h=`<svg class="mp" viewBox="${b.join(' ')}" onclick="mt(event)"><path class="bg" d="${M.bg}"/>`;
 for(const c in M.p)h+=`<path data-c="${c}" class="${c===hl?cls:c===bad?'bad':''}" d="${M.p[c]}"/>`;
 for(const x of C)if(x.d&&dots(x))h+=`<circle data-c="${x.c}" cx="${x.x}" cy="${x.y}" r="${r}" stroke-width="${r*2.5}" class="${x.c===hl?cls:x.c===bad?'bad':''}"/>`;
 return h+'</svg>'}
function q(){const m=S.m,f=fi(cur,'fl');
 if(m==='f')return`<div class="card">${f}</div><div class="g"><button class="yes" onclick="grade(true)">I know it</button><button class="no" onclick="grade(false)">Don't know</button></div>`;
 if(m==='n'||m==='c')return`<div class="card">${f}${m==='c'?'<div class="sub">Capital city?</div>':''}</div><div class="og">${opts.map(x=>`<button onclick="grade(${x.c===cur.c},'${x.c}')">${m==='c'?x.p:nm(x)}</button>`).join('')}</div>`;
 if(m==='p')return`<div class="card"><div class="nm">${nm(cur)}</div><div class="sub">Which flag is it?</div></div><div class="fg">${opts.map(x=>`<button onclick="grade(${x.c===cur.c},'${x.c}')">${fi(x,'fo')}</button>`).join('')}</div>`;
 if(m==='t')return`<div class="card">${f}</div><input id="ti" autocomplete="off" autocapitalize="off" placeholder="Country name" onkeydown="if(event.key==='Enter')aT()"><button class="nx" onclick="aT()">Check</button>`;
 return`<div class="card"><div class="nm">${nm(cur)}</div><div class="sub">Tap it on the map</div>${mp(M.cb[cur.k],'','',x=>x.k===cur.k,'ok')}</div>`}
function ans(){const x=cur,b=bx(x),o=res.pk&&by[res.pk];
 const t=res.ok?(mem(x)?'Memorized ✓':`Streak ${b} of 3`):'Back to learning';
 const pk=!res.ok?(o?`You chose ${S.m==='c'?o.p:nm(o)}. `:S.m==='t'?`You typed "${esc(res.pk)}". `:''):'';
 const map=S.m==='m'?mp(M.cb[x.k],x.c,res.ok?'':res.pk,d=>d.k===x.k,'ok'):mp(x.z||[0,0,1000,500],x.c,'',d=>d.c===x.c,'hl');
 return`<div class="card">${fi(x,'fl s')}<div class="nm">${nm(x)}</div>${S.l!=='en'?`<div class="sub">${x.n}</div>`:''}<div class="sub">Capital: ${x.p}</div><div class="sub">${K[x.k]} · ${x.r}</div><div class="tag ${res.ok?'t1':'t0'}">${pk}${t}</div>${map}<div class="sub sm">${x.a.toLocaleString()} km² · ${x.u}${x.l?' · '+x.l:''}</div></div><button class="nx" onclick="nx()">Next</button>`}
function render(){
 $('tabs').innerHTML=Object.keys(K).map(k=>`<button class="${S.k===k?'on':''}" onclick="go('${k}')">${K[k]}</button>`).join('')+[['M','Mixed'],['R','Review'],['X','Similar']].map(([k,t])=>`<button class="${S.k===k?'on':''}" onclick="go('${k}')">${t}</button>`).join('');
 const st=flat()?null:stg();let sr='';
 if(K[S.k]){const rs=[...new Set(C.filter(x=>x.k===S.k).map(x=>x.r))].sort();sr=`<select onchange="sg(this.value)"><option value="">All regions</option>${rs.map(r=>`<option ${r===S.g?'selected':''}>${r}</option>`).join('')}</select>`}
 $('stg').innerHTML=sr+(st?st.map((a,i)=>`<button class="${S.s===i?'on':''} ${a.every(mem)?'ck':''}" onclick="gs('${S.k}',${i})">${i+1}${a.every(mem)?' ✓':''}</button>`).join(''):'');
 let h='';
 if(st){const a=lst(),n=st[S.s]?st[S.s].length:0,sm=n?st[S.s].filter(mem).length:0;h+=`<div class="info">${S.k==='M'?'Mixed':K[S.k]+(S.g?' · '+S.g:'')}, stage ${S.s+1} of ${st.length}: ${sm}/${n} memorized. Whole group: ${a.filter(mem).length}/${a.length}</div><div class="bar"><i style="width:${n?sm/n*100:0}%"></i></div>`}
 else h+=`<div class="info">${S.k==='R'?`Review: ${lst().length} memorized flags. Flags that are due come first.`:'Look-alike flags. Read the details carefully.'}</div>`;
 if(!cur)h+=`<div class="card"><div class="nm">Nothing here yet</div><div class="sub">Memorize flags in a stage first, then they show up in Review.</div></div>`;
 else{h+=ph==='q'?q():ans();
  if(ph==='a'&&st&&st[S.s].every(mem)){h+=`<div class="ban">Stage complete!</div>`;if(S.s+1<st.length)h+=`<button class="nx" style="background:var(--ok)!important" onclick="gs('${S.k}',${S.s+1})">Go to stage ${S.s+2}</button>`}}
 $('app').innerHTML=h;const i=$('ti');if(i)i.focus()}
function op(){$('sl').innerHTML=LG.map(([c,n])=>`<option value="${c}" ${c===S.l?'selected':''}>${n}</option>`).join('');
 $('sm').value=S.m;$('so').value=S.o;
 $('sc').innerHTML=Object.keys(K).map(k=>`<label><input type="checkbox" style="width:auto;margin:0" ${S.sel.includes(k)?'checked':''} onchange="tg('${k}')">${K[k]}</label>`).join('');
 const t=DB.t,today=t.ld===new Date().toDateString()?t.n:0,hard=C.filter(x=>(DB.p[x.c]||{}).w>0).sort((a,b)=>DB.p[b.c].w-DB.p[a.c].w).slice(0,8).map(x=>`${nm(x)} (${DB.p[x.c].w})`).join(', ');
 $('ss').innerHTML=`Memorized: ${C.filter(mem).length} of ${C.length}<br>`+Object.keys(K).map(k=>`${K[k]}: ${C.filter(x=>x.k===k&&mem(x)).length}/${C.filter(x=>x.k===k).length}`).join('<br>')+`<br>Answers today: ${today}<br>Day streak: ${t.ld===new Date().toDateString()||t.ld===new Date(NOW()-DAY).toDateString()?t.str:0}<br>Hardest flags: ${hard||'none yet'}`;
 $('sh').hidden=false}
function exp(){$('bk').value=JSON.stringify(DB);$('bk').select();try{navigator.clipboard.writeText($('bk').value)}catch(e){}}
function imp(){try{const o=JSON.parse($('bk').value);if(o.p&&o.t)DB=o;else{DB={p:{},t:DB.t};for(const c in o)DB.p[c]={b:Math.min(+o[c]||0,5),d:0,w:0,s:+o[c]||0}}sv();pick();render();op()}catch(e){alert('That is not a valid backup.')}}
function rst(){if(confirm('Erase all progress?')){DB={p:{},t:{ld:'',str:0,n:0}};sv();pick();render();op()}}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
pick();render();
