const SLG=[{id:36,t:'Brasileirão Série A'},{id:68092,t:'Brasileirão Série B'},{id:94,t:'Copa Libertadores'},{id:18,t:'Champions League'},{id:24,t:'Premier League'},{id:1,t:'La Liga'},{id:3,t:'Série A Italiana'}];
const TZ='America/Sao_Paulo';
const LOGOS_ON=false,INF={},IMP=new Set([36,18,94,24,2,1,3,9,68092]);
function ttlFor(p){if(/\/(topscorers|topassists)$/.test(p))return 43200;if(/^\/(standings|leagues)\//.test(p))return 21600;if(/\/(stats|lineups)$/.test(p))return 600;if(/^\/fixtures\/date\//.test(p)){const d=p.slice(-10),t=dstr(0);return d==t?600:d<t?21600:1800}return 120}
function lsGet(k,ttl){try{const c=JSON.parse(localStorage.getItem(k)||'null');if(c&&Date.now()-c.t<ttl*1000)return c.d}catch(e){}return null}
function lsSet(k,d){try{const s=JSON.stringify({t:Date.now(),d:d});if(s.length>350000)return;localStorage.setItem(k,s)}catch(e){try{Object.keys(localStorage).filter(x=>x.indexOf('sp:')==0).forEach(x=>localStorage.removeItem(x))}catch(z){}}}
function spj(p,live){
 const k='sp:'+p+(live?':live':''),c=lsGet(k,live?40:ttlFor(p));if(c)return Promise.resolve(c);
 if(INF[k])return INF[k];
 return INF[k]=fetch('/api/sp?path='+encodeURIComponent(p)+(live?'&live=1':'')).then(r=>{if(!r.ok){const e=new Error('http');e.status=r.status;throw e}return r.json()}).then(d=>{if(!(d&&d.available===false))lsSet(k,d);return d}).finally(()=>{delete INF[k]});
}
const logo=(id,n,force)=>{const i=esc(String(n||'?').trim().charAt(0).toUpperCase());return id&&(LOGOS_ON||force)?'<img class="lgo" loading="lazy" alt="" data-i="'+i+'" src="/api/sp?path='+encodeURIComponent('/teams/'+id+'/logo')+'">':'<span class="lgo lgf">'+i+'</span>'};
document.addEventListener('error',e=>{const i=e.target;if(i&&i.tagName=='IMG'&&i.classList.contains('lgo')){const s=document.createElement('span');s.className='lgo lgf';s.textContent=i.dataset.i||'';i.replaceWith(s)}},true);
const errMsg=(e,k)=>'<p class="empty">'+(e&&e.status==429?'O limite diário de consultas foi atingido. Tente novamente mais tarde.':'Não foi possível carregar agora.')+' <a href="#" data-retry="'+k+'">Tentar de novo</a></p>';
const dstr=o=>new Date(Date.now()+o*864e5).toLocaleDateString('en-CA',{timeZone:TZ});
const hm=iso=>new Date(iso).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',timeZone:TZ});
const fxSt=m=>{const s=m.status;if(s=='LIVE')return m.minute=='HT'?'Intervalo':(m.minute||'Ao vivo');return{FT:'Encerrado',AET:'Fim (prorrogação)',PENS:'Fim (pênaltis)',Postponed:'Adiado',Cancelled:'Cancelado',Suspended:'Suspenso',Scheduled:'Agendado'}[s]||s};
const sc=m=>m.home_score!=null&&m.away_score!=null?m.home_score+' - '+m.away_score:'';
const st5=document.createElement('style');
st5.textContent='#chips{overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch}#chips::-webkit-scrollbar{display:none}#chips a{flex:none;padding:6px 14px}.lgo{width:22px;height:22px;object-fit:contain;flex:none;display:inline-block}.lgf{display:inline-grid;place-items:center;border-radius:50%;background:#1d2d1d;font-size:11px;font-weight:800;color:#fff}.fxt .lgf{font-size:14px}.mhd .tm2 .lgf{font-size:20px}.tr .nm{min-width:0}.nmt{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.fxd{display:flex;gap:6px;margin:4px 0 8px}.fxd button{flex:1;background:#0b140b;color:#fff;border:1.5px solid #1e8a14;border-radius:12px;padding:7px;font:inherit;font-size:13px}.fxd button.on{background:var(--g2);border-color:var(--g)}.fxl{font-size:12px;color:var(--g);margin:10px 4px 4px;font-weight:700}.fx{display:block;border:1.5px solid #1e7a14;border-radius:12px;padding:8px 10px;margin-bottom:6px;background:linear-gradient(90deg,#0a0f0a,#141a14);color:#fff;text-decoration:none}.fx.lv2{border-color:var(--g);box-shadow:0 0 10px #2cff0544}.fxr{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:6px}.fxt{display:flex;flex-direction:column;align-items:center;gap:3px;font-size:12px;text-align:center;line-height:1.1}.fxt .lgo{width:30px;height:30px}.fxs{text-align:center;font-size:21px;font-weight:800;min-width:64px}.fxst{text-align:center;font-size:11px;color:var(--mut);margin-top:4px;font-weight:600}.fxst.on{color:var(--g)}.fxmore{display:block;width:100%;background:#0b140b;color:var(--g);border:1.5px solid var(--g);border-radius:12px;padding:9px;font:inherit;font-size:14px;margin:8px 0}.fx2{display:grid;grid-template-columns:40px 1fr auto 1fr;gap:6px;align-items:center;font-size:12px;padding:7px 8px;border-bottom:1px solid #ffffff14;color:#fff;text-decoration:none}.fx2 .a{text-align:right}.fx2 b{min-width:40px;text-align:center}.fx2 .d{color:var(--mut)}#mdl{position:fixed;inset:0;z-index:60;background:#050805;max-width:400px;margin:0 auto;overflow:auto;padding:10px}.mbar{display:flex;align-items:center;gap:10px;margin-bottom:8px}.mbar button{background:var(--g2);color:#000;border:0;border-radius:10px;padding:8px 14px;font:inherit;font-size:14px;font-weight:700}.mbar b{font-size:16px}.mhd{border:1.5px solid #1e8a14;border-radius:14px;padding:12px;background:#0b110b;text-align:center}.mhd .lg2{font-size:12px;color:var(--mut)}.mhd .row{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:8px;margin:8px 0}.mhd .tm2{display:flex;flex-direction:column;align-items:center;gap:4px;font-size:14px;line-height:1.1}.mhd .tm2 .lgo{width:44px;height:44px}.mhd .sc2{font-size:30px;font-weight:800}.mtabs{display:flex;gap:6px;margin:10px 0}.mtabs button{flex:1;background:#0b140b;color:#fff;border:1.5px solid #1e8a14;border-radius:12px;padding:8px 2px;font:inherit;font-size:13px}.mtabs button.on{background:var(--g2);border-color:var(--g);color:#000;font-weight:700}.ev{display:flex;align-items:center;gap:8px;padding:7px 8px;border-bottom:1px solid #ffffff14;font-size:13px}.ev.away{flex-direction:row-reverse;text-align:right}.ev .mn{color:var(--g);min-width:34px;font-weight:700}.sb{margin:10px 0;font-size:12px}.sb .l{display:flex;justify-content:space-between}.sb .bar{display:flex;gap:3px;margin-top:4px}.sb .bar i{display:block;border-radius:3px;height:6px}.lu h4{font-size:14px;margin:12px 0 4px;color:var(--g)}.lu .pl{display:flex;gap:8px;font-size:13px;padding:4px 0;border-bottom:1px solid #ffffff10}.lu .pl b{min-width:24px;color:var(--mut)}';
document.head.append(st5);

const fl=document.createElement('div');fl.id='flist';
fl.innerHTML='<div class="fxd">'+[['Ontem',-1],['Hoje',0],['Amanhã',1]].map(x=>'<button data-fd="'+x[1]+'">'+x[0]+'</button>').join('')+'</div><div id="fxl"></div>';
$('#live').insertBefore(fl,$('#llist'));
let FXO=0,FXN=120;const FXC={};
function fxCard(m){
 const live=m.status=='LIVE',sch=m.status=='Scheduled',mid=sch?hm(m.kickoff_utc):(sc(m)||'×');
 return '<a class="fx'+(live?' lv2':'')+'" href="#" data-fx="'+m.id+'"><div class="fxr"><span class="fxt">'+logo(m.home_id,m.home_short||m.home_team,IMP.has(m.league_id))+'<span>'+esc(m.home_short||m.home_team)+'</span></span><span class="fxs">'+mid+'</span><span class="fxt">'+logo(m.away_id,m.away_short||m.away_team,IMP.has(m.league_id))+'<span>'+esc(m.away_short||m.away_team)+'</span></span></div><div class="fxst'+(live?' on':'')+'">'+(live?'● ':'')+esc(fxSt(m))+'</div></a>';
}
async function loadFx(){const d=dstr(FXO);try{const r=await spj('/fixtures/date/'+d);FXC[d]={t:Date.now(),d:r.data||[]}}catch(e){FXC[d]={t:0,err:e}}if(dstr(FXO)==d)drawFx()}
function ensureFx(force){const d=dstr(FXO),c=FXC[d];fl.querySelectorAll('[data-fd]').forEach(b=>b.classList.toggle('on',+b.dataset.fd==FXO));if(c&&c.d&&!force&&Date.now()-c.t<90000){drawFx();return}if(!c||!c.d)$('#fxl').innerHTML='<p class="empty">Carregando jogos...</p>';loadFx()}
function drawFx(){
 const c=FXC[dstr(FXO)],box=$('#fxl');if(!c)return;
 if(c.err){box.innerHTML=errMsg(c.err,'fx');return}
 const list=c.d.slice().sort((a,b)=>String(a.kickoff_utc).localeCompare(String(b.kickoff_utc)));
 if(!list.length){box.innerHTML='<p class="empty">Nenhum jogo neste dia.</p>';return}
 const g={};list.forEach(m=>{(g[m.league_name]=g[m.league_name]||[]).push(m)});
 const lv=k=>g[k].some(m=>m.status=='LIVE')?1:0,names=Object.keys(g).sort((a,b)=>(lv(b)-lv(a))||a.localeCompare(b));
 let n=0,h='';for(const k of names){if(n>=FXN)break;h+='<div class="fxl">'+esc(k)+'</div>'+g[k].map(fxCard).join('');n+=g[k].length}
 if(n<list.length)h+='<button class="fxmore" data-more>Mostrar mais jogos</button>';
 box.innerHTML=h;
}
renderLive=function(){$('#llist').innerHTML='';if(location.hash=='#aovivo')ensureFx()};
setInterval(()=>{if(location.hash=='#aovivo'&&!document.hidden)ensureFx(true)},300000);
fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.fd!=null){FXO=+b.dataset.fd;FXN=120;ensureFx()}else if(b.dataset.more!=null){FXN+=120;drawFx()}});

const STC={},STP={},LGC={};
function stTable(title,rows,top){
 const gs='grid-template-columns:24px minmax(0,2.6fr) repeat(6,minmax(0,.9fr))';
 return '<div class="lg"><div class="lh"><h3>'+esc(title)+'</h3></div><div class="tr th" style="'+gs+'"><span>#</span><span>Time</span><span>P</span><span>J</span><span>V</span><span>E</span><span>D</span><span>SG</span></div>'+rows.map((r,i)=>{const t=r.team||{},gd=r.goal_difference;return '<div class="tr" style="'+gs+'"><span><i class="'+(i<top?'z':'')+'">'+(r.position||i+1)+'</i></span><span class="nm">'+logo(t.id,t.short_name||t.name,1)+'<span class="nmt">'+esc(t.short_name||t.name)+'</span></span><b>'+r.points+'</b><span>'+r.played+'</span><span>'+r.won+'</span><span>'+r.draw+'</span><span>'+r.lost+'</span><span>'+(gd>0?'+'+gd:gd)+'</span></div>'}).join('')+'</div>';
}
function drawStand(k){
 const d=STC[k];if(!d||cur!='Futebol'||SLG[lg].id!=k)return;
 let h='';
 if(d.groups&&d.groups.length)h=d.groups.map(g=>stTable(g.name,g.data||[],2)).join('');
 else if(d.data&&d.data.length)h=stTable(SLG[lg].t+(d.season?' • '+d.season:''),d.data,k==18?8:4);
 else h='<p class="empty">Classificação indisponível para esta fase.</p>';
 const ad=$('#ad').cloneNode(true);ad.removeAttribute('id');ad.removeAttribute('hidden');
 $('#tlist').innerHTML=h+'<div id="lgm"><button class="fxmore" data-lgm="'+k+'">Ver próximos jogos e resultados</button></div><div id="adslot3"></div>';
 $('#adslot3').replaceWith(ad);
}
const dm=s=>String(s||'').slice(8,10)+'/'+String(s||'').slice(5,7);
async function loadLgm(k){
 try{
  if($('#lgm'))$('#lgm').innerHTML='<p class="empty">Carregando jogos...</p>';
  const r=await(LGC[k]||(LGC[k]=spj('/leagues/'+k)));
  if(SLG[lg].id!=k||cur!='Futebol'||!$('#lgm'))return;
  const res=(r.recent_results||[]).slice(0,5),up=(r.upcoming_fixtures||[]).slice(0,5);
  const row=(m,done)=>'<a class="fx2" href="#" data-fx="'+m.id+'"><span class="d">'+dm(m.date)+'</span><span>'+esc(m.home_team)+'</span><b>'+(done?m.home_score+' - '+m.away_score:'x')+'</b><span class="a">'+esc(m.away_team)+'</span></a>';
  let h='';
  if(up.length)h+='<div class="lg"><div class="lh"><h3>Próximos jogos</h3></div>'+up.map(m=>row(m,false)).join('')+'</div>';
  if(res.length)h+='<div class="lg"><div class="lh"><h3>Resultados recentes</h3></div>'+res.map(m=>row(m,true)).join('')+'</div>';
  $('#lgm').innerHTML=h;
 }catch(e){delete LGC[k];if($('#lgm'))$('#lgm').innerHTML=errMsg(e,'st')}
}
function ensureStand(k){
 if(STC[k]){drawStand(k);return}
 $('#tlist').innerHTML='<p class="empty">Carregando tabela...</p>';
 if(STP[k])return;
 let err=null;
 STP[k]=spj('/standings/'+k).then(d=>{STC[k]=d;setTimeout(()=>{delete STC[k]},300000)}).catch(e=>{err=e}).then(()=>{delete STP[k];if(cur=='Futebol'&&SLG[lg].id==k){if(err)$('#tlist').innerHTML=errMsg(err,'st');else drawStand(k)}});
}
renderTab=function(){
 mo=false;$('#mp').hidden=true;$('#tab').classList.remove('mo');
 const f=cur=='Futebol';
 $('#chips').innerHTML=f?SLG.map((l,i)=>'<a href="#" data-l="'+i+'" class="'+(i==lg?'on':'')+'">'+l.t+'</a>').join(''):'';
 $('#sx').hidden=!sx;
 const MAIN=['Futebol','Basquete','Vôlei','Automobilismo','Tênis'];
 document.querySelectorAll('.r3 a').forEach(a=>a.classList.toggle('on',a.dataset.c==cur||(a.dataset.c=='Mais Esportes'&&!MAIN.includes(cur))));
 if(!f){$('#tlist').innerHTML='<p class="empty">Nenhuma tabela por enquanto.</p>';return}
 ensureStand(SLG[lg].id);
};

const mdl=document.createElement('div');mdl.id='mdl';mdl.hidden=true;document.body.append(mdl);
let MX=null,MXT=null;
const mnum=m=>{const x=String(m||'').match(/\d+/g);return x?x.reduce((s,v)=>s+ +v,0):0};
function stopMx(){if(MXT){clearInterval(MXT);MXT=null}}
function startMx(){stopMx();if(!MX||!MX.f||MX.f.status!='LIVE')return;MXT=setInterval(refreshMx,60000)}
async function refreshMx(){
 if(!MX||document.hidden)return;
 const id=MX.id;
 try{const r=await spj('/fixtures/'+id,true);if(!MX||MX.id!=id)return;MX.f=r.fixture||r.data||r}catch(e){return}
 if(MX.f.status!='LIVE')stopMx();
 delete MX.stats;delete MX.lineups;
 const y=mdl.scrollTop;drawMatch();mdl.scrollTop=y;
}
async function openMatch(id){
 mdl.hidden=false;document.body.style.overflow='hidden';
 MX={id:id,tab:'ev'};stopMx();
 mdl.innerHTML='<div class="mbar"><button data-mback>‹ Voltar</button><b>Detalhes do jogo</b></div><div id="mb"><p class="empty">Carregando...</p></div>';
 try{const r=await spj('/fixtures/'+id,true);MX.f=r.fixture||r.data||r}catch(e){$('#mb').innerHTML=errMsg(e,'mx');return}
 drawMatch();startMx();
}
function drawMatch(){
 const f=MX.f;if(!f)return;
 const when=f.kickoff_utc?new Date(f.kickoff_utc).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',timeZone:TZ}):'';
 const mid=f.status=='Scheduled'?(f.kickoff_utc?hm(f.kickoff_utc):'x'):(sc(f)||'x');
 const pen=f.penalty_home!=null?'<div class="lg2">Pênaltis: '+f.penalty_home+' - '+f.penalty_away+'</div>':'';
 const ht=f.ht_home!=null&&f.status!='Scheduled'?'<div class="lg2">1º tempo: '+f.ht_home+' - '+f.ht_away+'</div>':'';
 const lvh=f.status=='LIVE'?'<div class="lg2">Atualiza sozinho a cada minuto</div>':'';
 let h='<div class="mhd"><div class="lg2">'+esc(f.league_name||'')+(when?' • '+when:'')+'</div><div class="row"><span class="tm2">'+logo(f.home_id,f.home_team,1)+'<span>'+esc(f.home_team)+'</span></span><span class="sc2">'+mid+'</span><span class="tm2">'+logo(f.away_id,f.away_team,1)+'<span>'+esc(f.away_team)+'</span></span></div><div class="fxst'+(f.status=='LIVE'?' on':'')+'">'+(f.status=='LIVE'?'● ':'')+esc(fxSt(f))+'</div>'+lvh+ht+pen+(f.home_stadium?'<div class="lg2">'+esc(f.home_stadium)+(f.home_city?' • '+esc(f.home_city):'')+'</div>':'')+'</div>';
 h+='<div class="mtabs">'+[['ev','Eventos'],['st','Estatísticas'],['lu','Escalações']].map(t=>'<button data-mt="'+t[0]+'" class="'+(MX.tab==t[0]?'on':'')+'">'+t[1]+'</button>').join('')+'</div><div id="mc"></div>';
 $('#mb').innerHTML=h;drawTab();
}
const EVI={goal:'⚽',own_goal:'⚽',penalty:'⚽',yellow_card:'🟨',red_card:'🟥',second_yellow:'🟨🟥',substitution:'🔄',sub:'🔄'};
const STL={shots:'Finalizações',shots_on_target:'Chutes no alvo',shots_off_target:'Chutes para fora',fouls:'Faltas',total_passes:'Passes',pass_accuracy:'Precisão de passes (%)',tackles:'Desarmes',tackle_success:'Desarmes certos (%)',saves:'Defesas',yellow_cards:'Cartões amarelos'};
function evBox(f){
 const live=f.status=='LIVE',ev=f.events||[];
 const s={home:{y:0,r:0,s:0},away:{y:0,r:0,s:0}};
 ev.forEach(e=>{const x=s[e.team_side],t=e.event_type;if(!x)return;if(t=='yellow_card')x.y++;else if(t=='red_card')x.r++;else if(t=='second_yellow'){x.y++;x.r++}else if(t=='substitution'||t=='sub')x.s++});
 const L=[['Cartões amarelos','y'],['Cartões vermelhos','r'],['Substituições','s']].filter(z=>s.home[z[1]]+s.away[z[1]]>0);
 const note='<p class="empty">'+(live?'As estatísticas completas (finalizações, passes etc.) a fonte só libera depois do jogo. Esta aba atualiza sozinha.':'Estatísticas completas indisponíveis para esta partida.')+'</p>';
 if(!L.length)return note;
 return '<div style="font-size:12px;color:var(--mut);margin:4px 0 8px">Resumo dos eventos da partida</div>'+L.map(z=>{const a=s.home[z[1]],b=s.away[z[1]],tt=a+b,pa=Math.round(a/tt*100);return '<div class="sb"><div class="l"><b>'+a+'</b><span>'+z[0]+'</span><b>'+b+'</b></div><div class="bar"><i style="width:'+pa+'%;background:var(--g)"></i><i style="width:'+(100-pa)+'%;background:#fff3"></i></div></div>'}).join('')+note;
}
async function drawTab(){
 const box=$('#mc'),f=MX.f,t=MX.tab;if(!box)return;
 if(t=='ev'){
  const ev=(f.events||[]).slice().sort((a,b)=>mnum(a.minute)-mnum(b.minute));
  box.innerHTML=ev.length?ev.map(e=>'<div class="ev '+(e.team_side=='away'?'away':'')+'"><span class="mn">'+esc(e.minute||'')+'</span><span>'+(EVI[e.event_type]||'•')+'</span><span>'+esc(e.player_name||'')+(e.extra_info&&e.extra_info!='Goal'?' ('+esc(e.extra_info)+')':'')+'</span></div>').join(''):'<p class="empty">Nenhum evento registrado para esta partida.</p>';
  return;
 }
 const key=t=='st'?'stats':'lineups';
 if(MX[key]===undefined){
  box.innerHTML='<p class="empty">Carregando...</p>';
  const id=MX.id;
  try{MX[key]=await spj('/fixtures/'+id+'/'+key,f.status=='LIVE')}catch(e){MX[key]=null;if(MX&&MX.id==id&&MX.tab==t){box.innerHTML=errMsg(e,'mt');}if(MX)delete MX[key];return}
  if(!MX||MX.id!=id||MX.tab!=t)return;
 }
 const r=MX[key],d=r&&r.available!==false?r.data:null;
 if(t=='st'){
  if(!d||!d.home||!d.away){box.innerHTML=evBox(f);return}
  const rows=Object.keys(STL).filter(k=>d.home[k]!=null&&d.away[k]!=null);
  box.innerHTML=rows.length?rows.map(k=>{const a=+d.home[k],b=+d.away[k],s=a+b,pa=s?Math.round(a/s*100):50;return '<div class="sb"><div class="l"><b>'+a+'</b><span>'+STL[k]+'</span><b>'+b+'</b></div><div class="bar"><i style="width:'+pa+'%;background:var(--g)"></i><i style="width:'+(100-pa)+'%;background:#fff3"></i></div></div>'}).join(''):evBox(f);
 }else{
  if(!d||!d.home||!d.away||!((d.home.starters||[]).length||(d.away.starters||[]).length)){box.innerHTML='<p class="empty">'+(f.status=='LIVE'?'A fonte ainda não liberou as escalações desta partida. Esta aba atualiza sozinha.':'Escalações indisponíveis para esta partida.')+'</p>';return}
  const side=(n,s)=>'<h4>'+esc(n)+'</h4>'+(s.starters||[]).map(p=>'<div class="pl"><b>'+(p.shirt!=null?p.shirt:'')+'</b><span>'+esc(p.name)+(p.is_captain?' (C)':'')+'</span></div>').join('')+((s.subs||[]).length?'<h4>Reservas</h4>'+s.subs.map(p=>'<div class="pl"><b>'+(p.shirt!=null?p.shirt:'')+'</b><span>'+esc(p.name)+'</span></div>').join(''):'');
  box.innerHTML='<div class="lu">'+side(f.home_team,d.home)+side(f.away_team,d.away)+'</div>';
 }
}
function closeMatch(){stopMx();mdl.hidden=true;document.body.style.overflow='';MX=null}
mdl.addEventListener('click',e=>{
 const b=e.target.closest('button');
 if(b&&b.dataset.mback!=null){closeMatch();return}
 if(b&&b.dataset.mt){MX.tab=b.dataset.mt;drawMatch()}
});
document.addEventListener('click',e=>{
 const g=e.target.closest('[data-lgm]');
 if(g){e.preventDefault();loadLgm(+g.dataset.lgm);return}
 const a=e.target.closest('[data-fx]');
 if(a){e.preventDefault();openMatch(a.dataset.fx);return}
 const r=e.target.closest('[data-retry]');
 if(r){e.preventDefault();const k=r.dataset.retry;if(k=='fx')ensureFx(true);else if(k=='st')renderTab();else if(k=='mx'&&MX)openMatch(MX.id);else if(k=='mt'&&MX)drawTab()}
});
if(location.hash=='#aovivo')ensureFx();
renderTab();
