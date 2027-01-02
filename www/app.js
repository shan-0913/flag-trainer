const $=id=>document.getElementById(id),NOW=()=>Date.now(),DAY=864e5,INT=[0,1,3,7,16,35];
const LG=[['en','English'],['si','සිංහල'],['ta','தமிழ்'],['hi','हिन्दी'],['ja','日本語'],['zh','中文'],['ko','한국어'],['ar','العربية'],['fr','Français'],['es','Español'],['de','Deutsch'],['ru','Русский'],['pt','Português'],['it','Italiano'],['tr','Türkçe'],['id','Indonesia']];
const SIM=[['RO','TD','AD','MD'],['ID','MC','PL'],['AU','NZ'],['SK','SI','RU','RS','HR'],['NL','LU'],['IE','CI','IT','MX'],['NO','IS','DK','SE','FI'],['CO','EC','VE'],['SD','EG','YE','IQ','SY'],['US','LR','MY'],['GH','ET','BO','GN','ML','SN','CM'],['BE','DE'],['TN','TR'],['GB','AU','NZ','FJ','TV']];
const PR=Object.fromEntries("AZ az-er-by-JAHN;BH bah-RAYN;BN broo-NYE;KH kam-BOH-dee-uh;CY SY-pruss;GE JOR-juh;IQ ih-RAHK;IR ih-RAHN;KZ KAH-zak-stahn;KG KEER-giz-stahn;LA LOWS;MV MAWL-deevz;MM MYAN-mar;NP neh-PAWL;OM oh-MAHN;QA KUH-tar;TJ tah-JIK-ih-stahn;TL tee-MOR LESS-tay;TM turk-MEN-ih-stahn;UZ ooz-BEK-ih-stahn;YE YEM-en;KW koo-WAIT;LK SREE LAHNG-kuh;BT boo-TAHN;BD bang-luh-DESH;SY SEER-ee-uh;LB LEB-uh-non;JO JOR-dun;IL IZ-ree-el;PS PAL-ih-stine;TR TUR-kee;MN mon-GOH-lee-uh;BY bel-uh-ROOS;BA BOZ-nee-uh and her-tseh-GOH-vee-nuh;CZ CHEK-ee-uh;HR kro-AY-shuh;XK KOH-soh-voh;LV LAT-vee-uh;LI LIK-ten-stine;LT lith-oo-AY-nee-uh;LU LUK-sem-burg;MD mol-DOH-vuh;ME mon-teh-NEE-groh;MK north mass-eh-DOH-nee-uh;RO roh-MAY-nee-uh;SK sloh-VAH-kee-uh;SI sloh-VEE-nee-uh;UA yoo-KRAYN;VA VAT-ih-kun;BJ beh-NEEN;BW bot-SWAH-nuh;BF bur-KEE-nuh FAH-soh;BI boo-RUN-dee;CM kam-er-OON;KM KOM-or-ohz;CI coat dee-VWAR;DJ jih-BOO-tee;ER air-ih-TREE-uh;SZ es-wah-TEE-nee;GM GAM-bee-uh;GN GIH-nee;GW GIH-nee bih-SOW;KE KEN-yuh;LS leh-SOO-too;LY LIB-ee-uh;MG mad-uh-GAS-kar;MW muh-LAH-wee;MR mor-ih-TAY-nee-uh;MU maw-RISH-us;MZ moh-zam-BEEK;NA nuh-MIB-ee-uh;NE nee-ZHAIR;RW roo-AHN-duh;ST sow toh-MAY;SN sen-eh-GAWL;SC say-SHELZ;SL see-AIR-uh lee-OHN;SO soh-MAH-lee-uh;SD soo-DAN;TZ tan-zuh-NEE-uh;TG TOH-goh;TN too-NEE-zhuh;UG yoo-GAN-duh;ZM ZAM-bee-uh;ZW zim-BAB-way;AG an-TEE-gwuh and bar-BYOO-duh;BS buh-HAH-muz;BB bar-BAY-dos;BZ buh-LEEZ;DM dom-ih-NEE-kuh;SV el SAL-vuh-dor;GD gruh-NAY-duh;GT gwah-teh-MAH-luh;HT HAY-tee;HN hon-DUR-us;JM juh-MAY-kuh;NI nik-uh-RAH-gwuh;LC saint LOO-shuh;TT TRIN-ih-dad;MX MEK-sih-koh;BO buh-LIV-ee-uh;CO kuh-LUM-bee-uh;EC EK-wuh-dor;GY guy-AH-nuh;PY PAIR-uh-gway;PE puh-ROO;SR SOOR-ih-nahm;UY YOOR-uh-gway;VE ven-uh-ZWAY-luh;FJ FEE-jee;KI KEER-ih-bahss;MH MAR-shul;FM MY-kroh-NEE-zhuh;NR NAH-oo-roo;PW pah-LOW;PG PAP-oo-uh new GIN-ee;WS suh-MOH-uh;TO TONG-uh;TV too-VAH-loo;VU van-wah-TOO".split(';').map(s=>{const i=s.indexOf(' ');return[s.slice(0,i),s.slice(i+1)]}));
const TOP="US CN IN GB RU JP DE FR IT CA AU BR MX ES KR ZA EG SA TR AR ID PK BD LK IR IL UA PL NL SE CH NO GR PT IE NZ TH VN SG MY PH AE NG KE ET MA DZ CO CL PE CU VE NP MM AF IQ SY KP KZ DK".split(' '),TN={M:'Mixed',T:'Famous'};
const ld=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let DB=ld('ft2',{p:{},t:{ld:'',str:0,n:0}}),S=ld('ft2s',{k:'A',g:'',s:0,m:'f',l:'en',o:'r',sel:Object.keys(K),seed:7});
if(!K[S.k]&&!'MRXT'.includes(S.k))S.k='A';
const sv=()=>{try{localStorage.setItem('ft2',JSON.stringify(DB));localStorage.setItem('ft2s',JSON.stringify(S))}catch(e){}};
const by={};C.forEach(x=>by[x.c]=x);
const bx=x=>(DB.p[x.c]||{}).b||0,mem=x=>bx(x)>=3;
const dn={};
const nL=(x,l)=>{if(l==='en')return x.n;try{dn[l]=dn[l]||new Intl.DisplayNames([l],{type:'region'});const v=dn[l].of(x.c);return v&&v!==x.c?v:x.n}catch(e){return x.n}};
const nm=x=>nL(x,S.l);
const nb=x=>{const a=nL(x,S.l);if(!S.l2||S.l2===S.l)return a;const b=nL(x,S.l2);return a===b?a:a+' / '+b};
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function sh(a,t){a=a.slice();const r=()=>{t|=0;t=t+0x6D2B79F5|0;let m=Math.imul(t^t>>>15,1|t);m=m+Math.imul(m^m>>>7,61|m)^m;return((m^m>>>14)>>>0)/4294967296};for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a}
const esc=s=>String(s).replace(/[<>&"]/g,'');
const nz=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]/gu,'');
function lev(a,b){const m=[];for(let i=0;i<=a.length;i++)m[i]=[i];for(let j=1;j<=b.length;j++)m[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)m[i][j]=Math.min(m[i-1][j]+1,m[i][j-1]+1,m[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return m[a.length][b.length]}
function lst(){if(S.k==='R')return C.filter(mem);if(S.k==='X')return[...new Set(SIM.flat())].map(c=>by[c]);
 if(S.k==='T')return TOP.map(c=>by[c]);
 if(S.k==='M')return sh(C.filter(x=>S.sel.includes(x.k)),S.seed);
 return C.filter(x=>x.k===S.k&&(!S.g||x.r===S.g)).sort((p,q)=>(S.o==='r'?p.r.localeCompare(q.r):0)||p.n.localeCompare(q.n))}
const stg=()=>{const a=lst(),r=[];for(let i=0;i<a.length;i+=10)r.push(a.slice(i,i+10));return r};
const flat=()=>S.k==='R'||S.k==='X';
const pool=()=>flat()?lst():(stg()[S.s]||[]);
let cur=null,ph='q',res=null,last=null,opts=[],hi=-1,MV=[0,0,1000,500],dr=0,pp=null;
function pick(){ph='q';res=null;hi=-1;MV=[0,0,1000,500];const p=pool();if(!p.length){cur=null;return}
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
 const ok=[cur.n,nm(cur),...(S.l2?[nL(cur,S.l2)]:[])].some(n=>{n=nz(n);return v===n||(n.length>6&&lev(v,n)<=1)});grade(ok,$('ti').value)}
function mt(e){if(dr)return;const c=e.target.dataset&&e.target.dataset.c;if(c&&S.m==='m'&&ph==='q')grade(c===cur.c,c)}
const nx=()=>{pick();render()};
const go=k=>{S.k=k;S.g='';S.s=0;last=null;sv();pick();render()};
const sg=v=>{S.g=v;S.s=0;last=null;sv();pick();render()};
const gs=(k,s)=>{S.k=k;S.s=s;last=null;sv();pick();render()};
const tg=k=>{const i=S.sel.indexOf(k);if(i>=0){if(S.sel.length>1)S.sel.splice(i,1)}else S.sel.push(k);S.s=0;sv();op();if(S.k==='M'){pick();render()}};
const fi=(x,c)=>`<img class="${c}" src="${F[x.c.toLowerCase()]}" alt="">`;
function mp(hl,bad,dots,cls){const r=Math.max(MV[2]/110,1.6);
 let h=`<div class="mw"><svg id="mv" class="mp" viewBox="${MV.join(' ')}" onclick="mt(event)" onpointerdown="pd(event)" onpointermove="pm(event)" onwheel="event.preventDefault();zm(event.deltaY<0?.8:1.25)"><path class="bg" d="${M.bg}"/>`;
 for(const c in M.p)h+=`<path data-c="${c}" class="${c===hl?cls:c===bad?'bad':''}" d="${M.p[c]}"/>`;
 for(const x of C)if(x.d&&dots(x))h+=`<circle data-c="${x.c}" cx="${x.x}" cy="${x.y}" r="${r}" stroke-width="${r*2.5}" class="${x.c===hl?cls:x.c===bad?'bad':''}"/>`;
 if(hl&&by[hl])h+=`<circle class="ring" cx="${by[hl].x}" cy="${by[hl].y}" r="${r*3}"/>`;
 return h+`</svg><div class="zc"><button onclick="zm(.6)">+</button><button onclick="zm(1.6)">−</button><button onclick="zm(0)">⟲</button><button onclick="zt()">◎</button></div></div>`}
function ap(){const v=$('mv');if(!v)return;v.setAttribute('viewBox',MV.join(' '));const r=Math.max(MV[2]/110,1.6);v.querySelectorAll('circle').forEach(c=>{const g=c.classList.contains('ring');c.setAttribute('r',g?r*3:r);if(!g)c.setAttribute('stroke-width',r*2.5)})}
function zm(f){if(!f)MV=[0,0,1000,500];else{const cx=MV[0]+MV[2]/2,cy=MV[1]+MV[3]/2,w=Math.min(1000,Math.max(50,MV[2]*f)),h=w/2;MV=[Math.min(Math.max(cx-w/2,0),1000-w),Math.min(Math.max(cy-h/2,0),500-h),w,h]}ap()}
function zt(){if(cur){MV=(cur.z||[0,0,1000,500]).slice();ap()}}
function pd(e){pp={x:e.clientX,y:e.clientY,v:MV.slice()};dr=0}
function pm(e){if(!pp||!e.buttons)return;const v=$('mv'),k=MV[2]/v.clientWidth,dx=e.clientX-pp.x,dy=e.clientY-pp.y;if(Math.abs(dx)+Math.abs(dy)>5)dr=1;if(!dr)return;MV[0]=Math.min(Math.max(pp.v[0]-dx*k,0),1000-MV[2]);MV[1]=Math.min(Math.max(pp.v[1]-dy*k,0),500-MV[3]);ap()}
function spk(){try{const en=S.l==='en'||S.l2==='en',u=new SpeechSynthesisUtterance(en?cur.n:nm(cur));u.lang=en?'en-US':S.l;u.rate=.85;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}}
const IDK=`<button class="idk" onclick="grade(false,'')">I don't know (I)</button>`;
function q(){const m=S.m,f=fi(cur,'fl');
 if(m==='f')return`<div class="card">${f}</div><div class="g"><button class="yes" onclick="grade(true)">I know it</button><button class="no" onclick="grade(false)">Don't know</button></div>`;
 if(m==='n'||m==='c')return`<div class="card">${f}${m==='c'?'<div class="sub">Capital city?</div>':''}</div><div class="og">${opts.map((x,i)=>`<button class="${i===hi?'hi':''}" onclick="grade(${x.c===cur.c},'${x.c}')"><span class="kn">${i+1}</span>${m==='c'?x.p:nb(x)}</button>`).join('')}</div>${IDK}`;
 if(m==='p')return`<div class="card"><div class="nm">${nb(cur)}</div><div class="sub">Which flag is it?</div></div><div class="fg">${opts.map((x,i)=>`<button class="${i===hi?'hi':''}" onclick="grade(${x.c===cur.c},'${x.c}')">${fi(x,'fo')}</button>`).join('')}</div>${IDK}`;
 if(m==='t')return`<div class="card">${f}</div><input id="ti" autocomplete="off" autocapitalize="off" placeholder="Country name" onkeydown="if(event.key==='Enter')aT()"><div class="g"><button class="yes" onclick="aT()">Check</button><button class="no" onclick="grade(false,'')">I don't know</button></div>`;
 return`<div class="card"><div class="nm">${nb(cur)}</div><div class="sub">Find it on the map. Zoom with + / − or the mouse wheel.</div>${mp('','',x=>true,'ok')}</div>${IDK}`}
function ans(){const x=cur,b=bx(x),o=res.pk&&by[res.pk];
 const t=res.ok?(mem(x)?'Memorized ✓':`Streak ${b} of 3`):'Back to learning';
 const pk=!res.ok?(res.pk===''?"You didn't know this one. ":o?`You chose ${S.m==='c'?o.p:nb(o)}. `:S.m==='t'&&res.pk?`You typed "${esc(res.pk)}". `:''):'';
 const sim=[...new Set(SIM.filter(g=>g.includes(x.c)).flat())].filter(c=>c!==x.c).map(c=>by[c]);
 const sm=sim.length?`<div class="sim"><div class="sub">Don't mix it up with:</div><div class="sr">${sim.map(y=>`<div>${fi(y,'ft')}<span>${nb(y)}</span></div>`).join('')}</div></div>`:'';
 const sy=PR[x.c]?`<div class="sub">Say it: <b>${PR[x.c]}</b></div>`:'';
 const mm=S.m==='m',map=mp(x.c,mm&&!res.ok?res.pk:'',mm?d=>true:d=>d.c===x.c,mm&&res.ok?'ok':'hl');
 return`<div class="card rv"><div class="l">${fi(x,'fl s')}<div class="nm">${nb(x)} <button class="sp" onclick="spk()">🔊</button></div>${S.l!=='en'&&!S.l2?`<div class="sub">${x.n}</div>`:''}${sy}<div class="sub">Capital: ${x.p}</div><div class="sub">${K[x.k]} · ${x.r}</div><div class="tag ${res.ok?'t1':'t0'}">${pk}${t}</div>${sm}<div class="sub sm">${x.a.toLocaleString()} km² · ${x.u}${x.l?' · '+x.l:''}</div></div><div class="r">${map}</div></div><button class="nx" onclick="nx()">Next (→)</button>`}
function render(){
 $('tabs').innerHTML=`<button class="${S.k==='T'?'on':''}" onclick="go('T')">⭐ Famous</button>`+Object.keys(K).map(k=>`<button class="${S.k===k?'on':''}" onclick="go('${k}')">${K[k]}</button>`).join('')+[['M','Mixed'],['R','Review'],['X','Similar']].map(([k,t])=>`<button class="${S.k===k?'on':''}" onclick="go('${k}')">${t}</button>`).join('');
 const st=flat()?null:stg();let sr='';
 if(K[S.k]){const rs=[...new Set(C.filter(x=>x.k===S.k).map(x=>x.r))].sort();sr=`<select onchange="sg(this.value)"><option value="">All regions</option>${rs.map(r=>`<option ${r===S.g?'selected':''}>${r}</option>`).join('')}</select>`}
 $('stg').innerHTML=sr+(st?st.map((a,i)=>`<button class="${S.s===i?'on':''} ${a.every(mem)?'ck':''}" onclick="gs('${S.k}',${i})">${i+1}${a.every(mem)?' ✓':''}</button>`).join(''):'');
 let h='';
 if(st){const a=lst(),n=st[S.s]?st[S.s].length:0,sm=n?st[S.s].filter(mem).length:0;h+=`<div class="info">${TN[S.k]||K[S.k]+(S.g?' · '+S.g:'')}, stage ${S.s+1} of ${st.length}: ${sm}/${n} memorized. Whole group: ${a.filter(mem).length}/${a.length}</div><div class="bar"><i style="width:${n?sm/n*100:0}%"></i></div>`}
 else h+=`<div class="info">${S.k==='R'?`Review: ${lst().length} memorized flags. Flags that are due come first.`:'Look-alike flags. Read the details carefully.'}</div>`;
 if(!cur)h+=`<div class="card"><div class="nm">Nothing here yet</div><div class="sub">Memorize flags in a stage first, then they show up in Review.</div></div>`;
 else{h+=ph==='q'?q():ans();
  if(ph==='a'&&st&&st[S.s].every(mem)){h+=`<div class="ban">Stage complete!</div>`;if(S.s+1<st.length)h+=`<button class="nx" style="background:var(--ok)!important" onclick="gs('${S.k}',${S.s+1})">Go to stage ${S.s+2}</button>`}}
 $('app').innerHTML=h;const i=$('ti');if(i)i.focus()}
function op(){$('sl2').innerHTML='<option value="">None</option>'+LG.map(([c,n])=>`<option value="${c}" ${c===S.l2?'selected':''}>${n}</option>`).join('');
$('sl').innerHTML=LG.map(([c,n])=>`<option value="${c}" ${c===S.l?'selected':''}>${n}</option>`).join('');
 $('sm').value=S.m;$('so').value=S.o;
 $('sc').innerHTML=Object.keys(K).map(k=>`<label><input type="checkbox" style="width:auto;margin:0" ${S.sel.includes(k)?'checked':''} onchange="tg('${k}')">${K[k]}</label>`).join('');
 const t=DB.t,today=t.ld===new Date().toDateString()?t.n:0,hard=C.filter(x=>(DB.p[x.c]||{}).w>0).sort((a,b)=>DB.p[b.c].w-DB.p[a.c].w).slice(0,8).map(x=>`${nm(x)} (${DB.p[x.c].w})`).join(', ');
 $('ss').innerHTML=`Memorized: ${C.filter(mem).length} of ${C.length}<br>`+Object.keys(K).map(k=>`${K[k]}: ${C.filter(x=>x.k===k&&mem(x)).length}/${C.filter(x=>x.k===k).length}`).join('<br>')+`<br>Answers today: ${today}<br>Day streak: ${t.ld===new Date().toDateString()||t.ld===new Date(NOW()-DAY).toDateString()?t.str:0}<br>Hardest flags: ${hard||'none yet'}`;
 $('sh').hidden=false}
function exp(){$('bk').value=JSON.stringify(DB);$('bk').select();try{navigator.clipboard.writeText($('bk').value)}catch(e){}}
function imp(){try{const o=JSON.parse($('bk').value);if(o.p&&o.t)DB=o;else{DB={p:{},t:DB.t};for(const c in o)DB.p[c]={b:Math.min(+o[c]||0,5),d:0,w:0,s:+o[c]||0}}sv();pick();render();op()}catch(e){alert('That is not a valid backup.')}}
function rst(){if(confirm('Erase all progress?')){DB={p:{},t:{ld:'',str:0,n:0}};sv();pick();render();op()}}
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');
addEventListener('keydown',e=>{
 if(!$('sh').hidden){if(e.key==='Escape')$('sh').hidden=true;return}
 const t=e.target.tagName,k=e.key;
 if(t==='TEXTAREA'||t==='SELECT'||e.ctrlKey||e.metaKey||e.altKey)return;
 if(t==='INPUT'){if(k==='Escape')grade(false,'');return}
 if(k==='['||k===']'){const st=flat()?null:stg();if(st){const s=S.s+(k===']'?1:-1);if(s>=0&&s<st.length)gs(S.k,s)}return}
 if(!cur)return;
 if(k==='+'||k==='='){zm(.6);return}if(k==='-'){zm(1.6);return}
 if(ph==='a'){if(k==='ArrowRight'||k==='Enter'||k===' '){e.preventDefault();nx()}else if(k==='s'||k==='S')spk();return}
 const m=S.m;
 if(k==='i'||k==='I'||k==='0'||k==='Escape'){grade(false,'');return}
 if(m==='f'){if(k==='ArrowRight'||k==='Enter'){e.preventDefault();grade(true)}else if(k==='ArrowLeft')grade(false);return}
 if(m==='m'){const d=MV[2]*.15;if(k==='ArrowLeft')MV[0]=Math.max(0,MV[0]-d);else if(k==='ArrowRight')MV[0]=Math.min(1000-MV[2],MV[0]+d);else if(k==='ArrowUp')MV[1]=Math.max(0,MV[1]-d);else if(k==='ArrowDown')MV[1]=Math.min(500-MV[3],MV[1]+d);else return;e.preventDefault();ap();return}
 if('npc'.includes(m)){const n=opts.length;
  if(k>='1'&&k<='4'&&+k<=n){const x=opts[k-1];grade(x.c===cur.c,x.c);return}
  if(k==='ArrowDown'||k==='ArrowRight'){e.preventDefault();hi=(hi+1)%n;render()}
  else if(k==='ArrowUp'||k==='ArrowLeft'){e.preventDefault();hi=(hi-1+n)%n;render()}
  else if((k==='Enter'||k===' ')&&hi>=0){e.preventDefault();const x=opts[hi];grade(x.c===cur.c,x.c)}}
});
pick();render();
