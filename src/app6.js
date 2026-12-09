const s6=document.createElement('style');
s6.textContent='.n,.n *{text-decoration:none}.n{height:auto;min-height:60px;border-radius:12px}.n .t{font-size:13px;line-height:1.14;padding:6px 8px 6px 10px}.n .t>div:nth-of-type(1){display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:3px}.n .tag{font-size:10px;padding:0 8px}.n .ph{width:30%;min-height:60px;font-size:22px}.nc{height:auto;min-height:84px}.nc .ph{width:32%}.news{gap:6px}#home .games{display:block}#home .games .fx{margin-bottom:8px}#dads{margin:8px 0 2px}#dads .ad{padding:17px 8px 9px 6px}#dads .ad small{font-size:10px;padding:1px 12px}#dads .cup{font-size:34px}#dads .ad h3{font-size:17px}#dads .ad .go{font-size:12px;padding:10px 10px}.ad{cursor:pointer}#mn{margin-top:6px}.shw{margin:8px 0}.shr{background:var(--g2);color:#000;border:0;border-radius:12px;padding:9px 18px;font:inherit;font-size:14px;font-weight:800}.fxt .lgo{width:38px;height:38px}.fxt .lgf{font-size:16px}.fx{padding:10px 10px 8px}.sp.r1{grid-template-columns:1fr 1fr 1fr 1fr 1.5fr 1fr}.sp.r1 a{min-height:56px;font-size:10.5px;padding:5px 1px 4px}.sp.r1 a span{font-size:22px}.r2 a{min-height:34px}.r2 a span{font-size:17px}.sp{margin-bottom:4px}';
document.head.append(s6);
const dads=document.createElement('div');dads.id='dads';dads.append(bigAd());
const hs=document.querySelectorAll('#home .sec')[1];hs.innerHTML='<h2><em>⭐</em>JOGOS IMPORTANTES</h2><a href="#" data-p="aovivo">Ver todos ›</a>';
$('#dlist').after(dads);
const s7=document.createElement('style');s7.textContent='#home:not([hidden])~#ad{display:none}';document.head.append(s7);
const HPR={36:1,18:2,94:3,24:4,2:5,1:5,3:6,9:7,68092:8};
let HGB=false;
async function homeGames(){
 if(HGB)return;
 const box=document.querySelector('#home .games'),d=dstr(0);let c=FXC[d];
 if(!c||!c.d||Date.now()-c.t>90000){
  HGB=true;
  try{const r=await spj('/fixtures/date/'+d);c=FXC[d]={t:Date.now(),d:r.data||[]}}catch(e){c=null}
  HGB=false;
 }
 if(!c){box.innerHTML='<p class="empty">Não foi possível carregar os jogos agora.</p>';return}
 const l=c.d.filter(m=>m.status!='Cancelled'&&m.status!='Postponed').sort((a,b)=>((HPR[a.league_id]||99)-(HPR[b.league_id]||99))||((b.status=='LIVE')-(a.status=='LIVE'))||String(a.kickoff_utc).localeCompare(String(b.kickoff_utc))).slice(0,2);
 box.innerHTML=l.length?l.map(fxCard).join(''):'<p class="empty">Nenhum jogo por enquanto.</p>';
}
const mn=document.createElement('div');mn.id='mn';mn.hidden=true;mn.innerHTML='<div class="sec"><h2><em>📰</em>MAIS NOTÍCIAS</h2><a href="#noticias">Ver mais ›</a></div><div class="news" id="mlist"></div>';$('#home').append(mn);
function moreNews(){const r=DATA.news.slice(4,9);mn.hidden=!r.length;$('#mlist').innerHTML=r.map(n=>card(n,false)).join('')}
const r1=document.querySelector('.r1'),tdo=document.createElement('a');tdo.href='#';tdo.setAttribute('data-todos','');tdo.innerHTML='<span>🏅</span>Todos';r1.prepend(tdo);
const _r6=render;render=function(){_r6();moreNews();
 const nw=location.hash.slice(1)=='noticias';
 tdo.classList.toggle('on',nw?!flt:true);
 document.querySelectorAll('.r1 a:not([data-todos]),.r2 a').forEach(a=>a.classList.toggle('on',nw&&a.dataset.c==flt));
 if(!$('#home').hidden)homeGames()};
document.addEventListener('click',e=>{const a=e.target.closest('[data-todos]');if(!a)return;e.preventDefault();flt=null;open=false;if(location.hash=='#noticias')render();else go('inicio')});
setInterval(()=>{if(!$('#home').hidden&&!document.hidden)homeGames()},90000);
if(!$('#home').hidden)homeGames();
const IG='https://www.instagram.com/esportes_dm?evlk=MXc3cXFvZWYwc2VydQ==';
document.addEventListener('click',e=>{if(e.target.closest('.ad'))window.open(IG,'_blank','noopener')});
function pickFx(list){
 const ok=list.filter(m=>m.status!='Cancelled'&&m.status!='Postponed');
 const imp=ok.filter(m=>HPR[m.league_id]),oth=ok.filter(m=>!HPR[m.league_id]);
 const live=(a,b)=>(b.status=='LIVE')-(a.status=='LIVE'),time=(a,b)=>String(a.kickoff_utc).localeCompare(String(b.kickoff_utc));
 const byImp=(a,b)=>live(a,b)||((HPR[a.league_id]||99)-(HPR[b.league_id]||99))||time(a,b),byOth=(a,b)=>live(a,b)||time(a,b);
 const big=imp.length>=8,total=big?10:5;
 let pi=imp.slice().sort(byImp).slice(0,big?8:4),po=oth.slice().sort(byOth).slice(0,big?2:1);
 let res=pi.concat(po);
 if(res.length<total){const rest=oth.filter(m=>!res.includes(m)).sort(byOth).concat(imp.filter(m=>!res.includes(m)).sort(byImp));res=res.concat(rest.slice(0,total-res.length))}
 const isImp=m=>!!HPR[m.league_id];
 return res.sort((a,b)=>(isImp(b)-isImp(a))||live(a,b)||time(a,b));
}
fxCard=function(m){
 const live=m.status=='LIVE',sch=m.status=='Scheduled',mid=sch?hm(m.kickoff_utc):(sc(m)||'×'),hn=m.home_short||m.home_team,an=m.away_short||m.away_team;
 return '<a class="fx'+(live?' lv2':'')+'" href="#" data-fx="'+m.id+'"><div class="fxr"><span class="fxt">'+logo(m.home_id,hn,1)+'<span>'+esc(hn)+'</span></span><span class="fxs">'+mid+'</span><span class="fxt">'+logo(m.away_id,an,1)+'<span>'+esc(an)+'</span></span></div><div class="fxst'+(live?' on':'')+'">'+esc(m.league_name||'')+' • '+(live?'● ':'')+esc(fxSt(m))+'</div></a>';
};
drawFx=function(){
 const c=FXC[dstr(FXO)],box=$('#fxl');if(!c)return;
 if(c.err){box.innerHTML=errMsg(c.err,'fx');return}
 const l=pickFx(c.d||[]);
 box.innerHTML=l.length?l.map(fxCard).join(''):'<p class="empty">Nenhum jogo neste dia.</p>';
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-share]');if(!b)return;
 const id=b.dataset.share,n=DATA.news.find(x=>x.id==id),url=location.origin+location.pathname+'#noticia-'+id,data={title:n?n.title:'Esporte DM',text:(n?n.title+' | ':'')+'Esporte DM',url:url};
 if(navigator.share){try{await navigator.share(data);return}catch(x){if(x&&x.name=='AbortError')return}}
 try{await navigator.clipboard.writeText(url);toast('Link copiado! Cole onde quiser.','')}catch(x){window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+url),'_blank','noopener')}
});
if(location.hash.startsWith('#noticia-'))renderPg();
const s8=document.createElement('style');
s8.textContent='#tab>.sec{display:none}#tbad{margin:2px 0 10px}#tbad .ad{flex-direction:column;text-align:center;gap:6px;padding:34px 14px 16px;min-height:150px;justify-content:center}#tbad .cup{font-size:56px}#tbad .ad h3{flex:none;font-size:24px;color:#fff;margin:0}#tbad .ad .go{font-size:16px;padding:11px 22px}.chrow{display:flex;gap:6px;align-items:center;margin:2px 0 8px}.chrow #chips{flex:1;min-width:0;margin:0}.mcb{flex:none;background:var(--g2);color:#000;border:0;border-radius:14px;padding:8px 11px;font:inherit;font-size:12px;font-weight:800;white-space:nowrap}#sx{top:0!important}#mcp{position:fixed;inset:0;z-index:55}#mcp .bk{position:absolute;inset:0;background:#000b}#mcp .sh2{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:400px;max-height:82vh;display:flex;flex-direction:column;background:#030603;border:2px solid var(--g);border-bottom:0;border-radius:22px 22px 0 0;padding:12px 12px 8px}#mcs{width:100%;background:#0a0f0a;border:1.5px solid #3a4a3a;border-radius:12px;color:#fff;padding:9px 12px;font:inherit;font-size:14px;margin:6px 0 8px;outline:none}#mcl{overflow-y:auto;flex:1;padding-bottom:12px}#mcl h4{font-size:12px;color:var(--g);margin:12px 2px 4px}.mci{display:flex;justify-content:space-between;align-items:center;padding:11px 10px;border-bottom:1px solid #ffffff14;color:#fff;text-decoration:none;font-size:14px}.mci.on{color:var(--g);font-weight:700}';
document.head.append(s8);
const tbad=document.createElement('div');tbad.id='tbad';tbad.append(bigAd());$('#tab').prepend(tbad);
const chs=$('#chips'),chrow=document.createElement('div');chrow.className='chrow';chs.before(chrow);chrow.append(chs);
const mcb=document.createElement('button');mcb.className='mcb';mcb.setAttribute('data-mc','');mcb.textContent='Mais campeonatos ⌄';chrow.append(mcb);
const MCD=[
['Brasil',[[36,'Brasileirão Série A'],[68092,'Brasileirão Série B']]],
['Europa',[[24,'Premier League (Inglaterra)'],[53,'Championship (Inglaterra)'],[54,'League One (Inglaterra)'],[55,'League Two (Inglaterra)'],[1,'La Liga (Espanha)'],[68102,'La Liga 2 (Espanha)'],[3,'Série A (Itália)'],[68104,'Série B (Itália)'],[2,'Bundesliga (Alemanha)'],[68103,'2. Bundesliga (Alemanha)'],[9,'Ligue 1 (França)'],[68105,'Ligue 2 (França)'],[13,'Primeira Liga (Portugal)'],[8,'Eredivisie (Holanda)'],[5,'Pro League (Bélgica)'],[16,'Süper Lig (Turquia)'],[88,'Premiership (Escócia)'],[10,'Super League (Grécia)'],[4,'Bundesliga (Áustria)'],[15,'Super League (Suíça)'],[12,'Ekstraklasa (Polônia)'],[19,'Superligaen (Dinamarca)'],[11,'Eliteserien (Noruega)'],[21,'Allsvenskan (Suécia)'],[6,'Prva HNL (Croácia)'],[14,'Super Liga (Sérvia)'],[17,'Premier League (Ucrânia)'],[68101,'Premier League (Rússia)'],[7,'Primeira Divisão (Tchéquia)']]],
['Competições europeias',[[18,'Champions League'],[22,'Europa League'],[23,'Conference League'],[35,'Liga das Nações da UEFA'],[27,'Supercopa da UEFA']]],
['América do Sul',[[94,'Copa Libertadores'],[68113,'Copa Sul-Americana'],[68090,'Liga Profesional (Argentina)'],[68091,'Primera Nacional (Argentina)'],[68093,'Primera División (Chile)'],[68094,'Primera A (Colômbia)'],[68096,'Primera División (Uruguai)'],[68098,'Primera División (Paraguai)'],[68097,'LigaPro (Equador)'],[68095,'Liga 1 (Peru)'],[68100,'División Profesional (Bolívia)'],[68099,'Primera División (Venezuela)'],[105,'Eliminatórias da Copa (América do Sul)']]],
['América do Norte e Central',[[89,'MLS (Estados Unidos)'],[68108,'USL Championship (Estados Unidos)'],[65,'Liga MX (México)'],[68107,'Liga de Expansión (México)'],[68114,'Concacaf Champions Cup'],[68110,'Primera División (Costa Rica)'],[68109,'Liga Nacional (Honduras)'],[68111,'Liga Nacional (Guatemala)'],[68112,'Primera División (El Salvador)']]],
['Ásia, África e Oceania',[[87,'Liga Saudita'],[85,'Super Liga (China)'],[100,'J1 League (Japão)'],[64,'Indian Super League'],[83,'A-League (Austrália)'],[68084,'Champions League da Ásia'],[123,'Copa Africana de Nações'],[68116,'Champions League da África'],[92,'PSL (África do Sul)'],[66,'Premier League (Nigéria)']]],
['Seleções e mundo',[[14022,'Copa do Mundo'],[74,'Eliminatórias da Copa (Europa)'],[110,'Eliminatórias da Copa (Ásia)'],[103,'Eliminatórias da Copa (África)'],[104,'Eliminatórias da Copa (Concacaf)'],[43642,'Copa Intercontinental da FIFA'],[71,'Amistosos de seleções']]]
];
const mcp=document.createElement('div');mcp.id='mcp';mcp.hidden=true;
mcp.innerHTML='<div class="bk" data-mcc></div><div class="sh2"><div class="sht"><span class="dots">🏆</span><b>Mais campeonatos</b><a href="#" data-mcc>✕</a></div><input id="mcs" placeholder="Buscar campeonato..." autocomplete="off"><div id="mcl"></div></div>';
document.body.append(mcp);
const nz=s=>String(s).normalize('NFD').replace(/[^\x00-\x7f]/g,'').toLowerCase();
function mcRender(q){q=nz(q||'');let h='';for(const g of MCD){const r=g[1].filter(l=>!q||nz(l[1]+' '+g[0]).includes(q));if(r.length)h+='<h4>'+g[0]+'</h4>'+r.map(l=>'<a class="mci'+(SLG[lg]&&SLG[lg].id==l[0]?' on':'')+'" href="#" data-xl="'+l[0]+'"><span>'+l[1]+'</span>'+CH+'</a>').join('')}$('#mcl').innerHTML=h||'<p class="empty">Nenhum campeonato encontrado.</p>'}
function mcOpen(){$('#mcs').value='';mcRender('');mcp.hidden=false;document.body.style.overflow='hidden'}
function mcClose(){mcp.hidden=true;document.body.style.overflow=''}
function pickLg(id,name){let i=SLG.findIndex(l=>l.id==id);if(i<0){SLG[7]={id:id,t:name};i=7}lg=i;cur='Futebol';mo=false;mcClose();renderTab();const on=document.querySelector('#chips a.on'),c=$('#chips');if(on)c.scrollLeft=on.offsetLeft-c.clientWidth/2+on.offsetWidth/2}
$('#mcs').addEventListener('input',e=>mcRender(e.target.value));
document.addEventListener('click',e=>{
 if(e.target.closest('[data-mc]')){e.preventDefault();mcOpen();return}
 if(e.target.closest('[data-mcc]')){e.preventDefault();mcClose();return}
 const a=e.target.closest('[data-xl]');if(a){e.preventDefault();pickLg(+a.dataset.xl,a.querySelector('span').textContent)}
});
