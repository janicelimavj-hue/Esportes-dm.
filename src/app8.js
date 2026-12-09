(function(){
const fix=s=>typeof s=='string'?s.replace(/Esporte DM/g,'Esportes DM'):s;
Object.keys(PG).forEach(k=>{const p=PG[k];p[0]=fix(p[0]);if(typeof p[1]=='string')p[1]=fix(p[1]);else{const f=p[1];p[1]=()=>fix(f())}});
SI.forEach(s=>{s[1]=fix(s[1]);s[2]=fix(s[2])});
$('#mais').innerHTML=fix($('#mais').innerHTML);
const tt=document.querySelector('title');
const fixT=()=>{const t=document.title;if(t.indexOf('Esporte DM')>-1)document.title=fix(t)};
new MutationObserver(fixT).observe(tt,{childList:true,characterData:true,subtree:true});fixT();
const LU='Última atualização: 1 de dezembro de 2026',LN='Última atualização: 8 de dezembro de 2026';
const NT=`<h3>13. Nossas Notícias</h3><p>O Esportes DM publica conteúdos próprios e também repercute informações apuradas por outros veículos e fontes oficiais do esporte, sempre citando os devidos créditos.</p><h3>14. Exclusão de conta</h3><p>Você pode solicitar a exclusão da sua conta do Esportes DM a qualquer momento em Configurações &gt; Excluir conta.</p><p>Ao solicitar, sua conta é desativada na hora e deixa de ficar acessível. Durante <b>15 dias</b> ela fica apenas desativada, e isso ainda não é a exclusão. Passados os 15 dias, a exclusão dos seus dados do Esportes DM é total. Alguns dados podem ser mantidos apenas quando a lei exigir, por segurança e prevenção a fraudes.</p><h3>15. Contato</h3>`;
PG.termos[1]=PG.termos[1].replace(LU,()=>LN).replace('<h3>13. Contato</h3>',()=>NT);
const CK=`<h3>5. Cookies</h3><p>O Esportes DM utiliza cookies para o funcionamento e a melhoria do portal.</p><ul><li><b>Necessários:</b> mantêm o Esportes DM funcionando (segurança, login ativo, itens no carrinho). Não dependem de consentimento.</li><li><b>Análise e desempenho:</b> contam visitas e páginas acessadas no Esportes DM (ex.: Google Analytics). Só são ativados com a sua permissão.</li><li><b>Funcionalidade:</b> salvam preferências não essenciais (ex.: tema escuro, idioma). Só são ativados com a sua permissão.</li><li><b>Publicidade e marketing:</b> rastreiam a navegação para exibir anúncios (ex.: Meta Pixel, Google Ads). Só são ativados com a sua permissão.</li></ul><p>Cookies não essenciais ficam desativados por padrão. Continuar navegando, rolar a página ou fechar o aviso não representa consentimento. Você pode alterar sua escolha a qualquer momento em Configurações &gt; Preferências de cookies.</p>`;
const EX=`<h3>12. Exclusão de conta</h3><p>Você pode solicitar a exclusão da sua conta e dos seus dados no Esportes DM. O prazo é de 15 dias: durante esse período a conta fica apenas desativada e, depois dele, a exclusão é total, conforme os Termos de Uso.</p><h3>13. Contato</h3>`;
PG.privacidade[1]=PG.privacidade[1].replace(LU,()=>LN).replace(/<h3>5\. Cookies<\/h3><p>.*?<\/p>/,()=>CK).replace('<h3>12. Contato</h3>',()=>EX);
window.DELC=false;
const base=PG.config[1];
const ckRow=`<a class="rw" href="#" data-ck><span>Preferências de cookies<small>Escolha o que o Esportes DM pode ativar</small></span>${CH}</a>`;
const delBlock=()=>window.DELC?'<div class="ct"><b>Tem certeza que deseja excluir sua conta do Esportes DM?</b><br>Sua conta será desativada agora. Durante 15 dias ela fica apenas desativada e, depois desse prazo, seus dados são excluídos por completo, conforme os Termos de Uso.</div><button data-ea="delok">Confirmar exclusão</button><button data-ea="delno">Cancelar</button>':'<h3>Excluir conta</h3><p>Apague sua conta e seus dados pessoais do Esportes DM. Após a solicitação, a conta fica desativada por 15 dias e depois a exclusão é total.</p><button data-ea="delacc">Excluir minha conta</button>';
PG.config[1]=()=>base+ckRow+delBlock();
$('#pg').addEventListener('click',async e=>{
 const b=e.target.closest('[data-ea]');if(!b)return;const a=b.dataset.ea;
 if(a=='delacc'){if(!SES){toast('Entre na sua conta para excluir.','');return}window.DELC=true;renderPg()}
 else if(a=='delno'){window.DELC=false;renderPg()}
 else if(a=='delok'){window.DELC=false;try{const r=await SB.rpc('request_account_deletion');if(r.error)throw r.error}catch(x){toast('Não foi possível excluir agora. Tente de novo.','');renderPg();return}
  try{await SB.auth.signOut()}catch(x){}SES=null;CST='';MSG='';await loadRole();renderPg();toast('Conta desativada. Exclusão total em 15 dias.','')}
});
const CKK='dm_cookies';
function ckGet(){try{return JSON.parse(localStorage.getItem(CKK))}catch(e){return null}}
function ckSet(v){try{localStorage.setItem(CKK,JSON.stringify(v))}catch(e){}window.dmConsent=v;$('#ck').hidden=true}
window.dmConsent=ckGet()||{analytics:false,functional:false,ads:false};
if(!ckGet())$('#ck').hidden=false;
document.addEventListener('click',e=>{
 const t=e.target.closest('[data-ck],[data-ck-a],[data-ck-r]');if(!t)return;
 if(t.matches('[data-ck]')){e.preventDefault();$('#ck').hidden=false}
 else if(t.matches('[data-ck-a]'))ckSet({analytics:true,functional:true,ads:true});
 else ckSet({analytics:false,functional:false,ads:false});
});
/* aba Notícias: todas as matérias, rolagem infinita */
const PAGE=15;let shown=PAGE,lastF;
const allN=()=>DATA.news.filter(n=>!flt||n.cat==flt);
const sent=document.createElement('div');sent.style.height='1px';$('#list').after(sent);
const io=new IntersectionObserver(es=>{if(es[0].isIntersecting&&shown<allN().length){const nx=allN().slice(shown,shown+PAGE);shown+=nx.length;$('#list').insertAdjacentHTML('beforeend',nx.map(n=>card(n,true)).join(''));io.unobserve(sent);io.observe(sent)}},{rootMargin:'800px'});
const origRender=render;
window.render=function(){
 origRender();
 if(lastF!==flt){shown=PAGE;lastF=flt}
 const ed=ROLE=='admin'||ROLE=='colab',h=allN().slice(0,shown).map(n=>card(n,true));
 if(ed)h.unshift(PH(true));
 $('#list').innerHTML=h.length?h.join(''):'<p class="empty">Nenhuma notícia por enquanto.</p>';
 $('#more').style.display='none';
 io.unobserve(sent);io.observe(sent);
};
const mapRow2=r=>Object.assign(mapRow(r),{ag:!!r.agenda,on:!!r.onde_assistir,topic:r.topic||'',isrc:[r.img1_src||'',r.img2_src||'',r.img3_src||'']});
window.loadNews=async function(){if(!SB)return;try{let all=[],from=0;for(;;){const r=await SB.from('news').select('*').order('created_at',{ascending:false}).range(from,from+999);if(r.error)throw r.error;all=all.concat(r.data);if(r.data.length<1000)break;from+=1000}DATA.news=all.map(mapRow2)}catch(e){console.warn(e)}render();if(isPg(curKey()))renderPg()};
/* editor: marcar Agenda e Onde assistir */
const origDraw=draw,origRF=readForm;
window.draw=function(){
 if(ED&&ED.id&&ED.agenda===undefined){const n=DATA.news.find(x=>x.id==ED.id);if(n){ED.agenda=n.ag;ED.onde=n.on}}
 origDraw();
 const tp=document.getElementById('etp');
 if(tp&&$('#et')&&!$('#eag')&&ED){
  const cb=(id,on,t)=>'<label style="display:flex;align-items:center;gap:8px;margin:6px 0 0;font-size:13px"><input type="checkbox" id="'+id+'"'+(on?' checked':'')+' style="width:auto;flex:none;margin:0"><span>'+t+'</span></label>';
  tp.parentElement.innerHTML='<label>Onde esta notícia também aparece</label>'+cb('eag',ED.agenda,'Agenda (aba Calendário)')+cb('eon',ED.onde,'Onde assistir (aba Onde assistir)');
 }
};
window.readForm=function(){origRF();if(ED&&$('#eag')){ED.agenda=$('#eag').checked;ED.onde=$('#eon').checked}};
window.save=async function(){readForm();const f=ED;if(!f.cat){MSG='Escolha o esporte da notícia.';draw();return}if(!f.title.trim()){MSG='Escreva o título.';draw();return}
 const is=i=>f.img[i]&&((f.isrc||[])[i]||'').trim()||null;
 const row={cat:f.cat,title:f.title.trim(),body:f.body.trim(),src:f.src.trim(),img1:f.img[0]||null,img2:f.img[1]||null,img3:f.img[2]||null,img1_src:is(0),img2_src:is(1),img3_src:is(2),agenda:!!f.agenda,onde_assistir:!!f.onde};
 MSG='Publicando...';draw();
 try{let r;if(f.id){if(ROLE!='admin')throw 0;r=await SB.from('news').update(row).eq('id',f.id)}else r=await SB.from('news').insert(row);if(r.error)throw r.error;ED=null;MSG='Publicado!';await loadNews()}catch(e){MSG='Não foi possível publicar. Verifique se você continua conectado.'}draw()};
const lst=(f,empty)=>()=>{const r=DATA.news.filter(f);return r.length?'<div class="news">'+r.map(n=>card(n,true)).join('')+'</div>':'<p class="empty">'+empty+'</p>'};
PG.calendario[1]=lst(n=>n.ag,'Nenhum jogo agendado por enquanto.');
PG['onde-assistir'][1]=lst(n=>n.on,'Nenhum jogo para mostrar por enquanto.');
/* estatísticas: artilheiros e assistências da temporada + destaques do último dia */
let ST=null,STL=false;
const STK='dm_st';
function stRender(){if(curKey()=='estatisticas')renderPg()}
async function stLoad(){
 if(ST||STL)return;STL=true;
 try{const c=JSON.parse(localStorage.getItem(STK));if(c&&c.exp>Date.now()&&c.d&&c.d.players){ST=c.d;stRender();return}}catch(e){}
 try{const r=await fetch('/api/jogadores');if(!r.ok)throw 0;const d=await r.json();ST=d;try{localStorage.setItem(STK,JSON.stringify({exp:Date.now()+6*3600e3,d}))}catch(e){}}catch(e){ST={players:[]};STL=false}
 stRender();
}
const SL=[[36,'Brasileirão'],[68092,'Série B'],[94,'Libertadores'],[18,'Champions'],[24,'Premier League'],[1,'La Liga'],[3,'Série A (ITA)'],[2,'Bundesliga'],[87,'Liga Saudita']];
let SLID=36,SLK='g';const SLD={};
const stylS=document.createElement('style');
stylS.textContent='.sch{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:6px 0 10px}.sch::-webkit-scrollbar{display:none}.sch a{flex:none;padding:6px 14px;border:1.5px solid #1e8a14;border-radius:20px;color:#fff;text-decoration:none;font-size:13px;background:#0b140b}.sch a.on{background:var(--g2);border-color:var(--g);color:#000;font-weight:700}';
document.head.append(stylS);
async function slLoad(id){
 if(SLD[id])return;SLD[id]={busy:1};
 try{const r=await Promise.all([spj('/leagues/'+id+'/topscorers'),spj('/leagues/'+id+'/topassists')]);SLD[id]={ok:1,g:(r[0].data||[]).slice(0,15),a:(r[1].data||[]).slice(0,15)}}catch(e){SLD[id]={err:e}}
 if(curKey()=='estatisticas')renderPg();
}
PG.estatisticas[1]=()=>{
 slLoad(SLID);stLoad();
 const d=SLD[SLID],k=SLK;
 let h='<div class="sch">'+SL.map(x=>'<a href="#" data-sl="'+x[0]+'" class="'+(x[0]==SLID?'on':'')+'">'+x[1]+'</a>').join('')+'</div><div class="fxd"><button data-sk="g" class="'+(k=='g'?'on':'')+'">⚽ Artilheiros</button><button data-sk="a" class="'+(k=='a'?'on':'')+'">🅰️ Assistências</button></div>';
 if(!d||d.busy)h+='<p class="empty">Carregando...</p>';
 else if(d.err)h+='<p class="empty">'+(d.err.status==429?'O limite diário de consultas foi atingido. Tente novamente mais tarde.':'Não foi possível carregar agora.')+' <a href="#" data-sretry>Tentar de novo</a></p>';
 else{const L=d[k];h+=L.length?L.map(p=>'<div class="rw"><span>'+(p.rank||'')+'. '+esc(p.player_name)+'<small>'+esc(p.team_name)+'</small></span><b>'+(k=='g'?p.goals:p.assists)+'</b></div>').join(''):'<p class="empty">Sem dados desta competição por enquanto.</p>'}
 if(ST&&ST.players&&ST.players.length){const dt=String(ST.date||'').split('-').reverse().join('/');h+='<h3>Destaques do último dia de jogos ('+esc(dt)+')</h3>'+ST.players.slice(0,5).map(p=>'<div class="rw"><span>'+esc(p.name)+'<small>'+esc(p.team)+' • '+esc(p.match)+'</small></span><b>⚽ '+p.goals+'  🅰️ '+p.assists+'</b></div>').join('')}
 return h};
$('#pg').addEventListener('click',e=>{
 const c=e.target.closest('[data-sl],[data-sk],[data-sretry]');if(!c)return;e.preventDefault();
 if(c.dataset.sl)SLID=+c.dataset.sl;else if(c.dataset.sk)SLK=c.dataset.sk;else delete SLD[SLID];
 renderPg();
});
loadNews();
if(isPg(curKey()))renderPg();else render();
})();
