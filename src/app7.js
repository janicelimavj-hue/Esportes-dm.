document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-share]');if(!b)return;
 e.stopImmediatePropagation();
 const id=b.dataset.share,n=DATA.news.find(x=>x.id==id),url=location.origin+(n&&n.slug?'/noticia/'+n.slug:'/#noticia-'+id),data={title:n?n.title:'Esportes DM',text:(n?n.title+' | ':'')+'Esportes DM',url:url};
 if(navigator.share){try{await navigator.share(data);return}catch(x){if(x&&x.name=='AbortError')return}}
 try{await navigator.clipboard.writeText(url);toast('Link copiado! Cole onde quiser.','')}catch(x){window.open('https://wa.me/?text='+encodeURIComponent(data.text+' '+url),'_blank','noopener')}
},true);
/* Aba Tabelas: sem linha de esportes e anuncio mais perto da tabela */
(function(){const s=document.createElement('style');s.textContent='.r3{display:none!important}#tbad{margin:0 0 4px!important}.chrow{margin:0 0 4px!important}';document.head.append(s)})();

/* Jogos: Inicio = JOGOS DE HOJE (3: 2 brasileiros + 1 europeu); Ao vivo = 10 (dia fraco) ou 15 (dia forte) */
(function(){
 const NAT=[71,74,103,104,105,110,14022,35,123],EUR=[18,22,23,24,1,3,2,9,13,8];
 const isBR=m=>m.league_id==36||m.league_id==68092||/brasileir|copa do brasil/i.test(m.league_name||'');
 const isEU=m=>EUR.includes(+m.league_id);
 const isImp=m=>!!(HPR[m.league_id]||isBR(m));
 const lv=m=>m.status=='LIVE'?1:0;
 const tm=(a,b)=>String(a.kickoff_utc).localeCompare(String(b.kickoff_utc));
 const pr=m=>HPR[m.league_id]||(NAT.includes(+m.league_id)?200:99);
 const byP=(a,b)=>(pr(a)-pr(b))||(lv(b)-lv(a))||tm(a,b);
 const byL=(a,b)=>(lv(b)-lv(a))||tm(a,b);
 const okL=l=>(l||[]).filter(m=>m.status!='Cancelled'&&m.status!='Postponed');
 function prio(pool,n){
  const res=[],add=a=>a.forEach(m=>{if(res.length<n&&!res.includes(m))res.push(m)});
  add(pool.filter(isBR).sort(byP).slice(0,2));
  add(pool.filter(isEU).sort(byP).slice(0,1));
  add(pool.slice().sort(byP));
  return res;
 }
 pickFx=function(list){
  const ok=okL(list),strong=ok.length>30,total=strong?15:10,nOth=strong?3:2;
  let res=prio(ok.filter(isImp),total-nOth);
  res=res.concat(ok.filter(m=>!res.includes(m)).sort(byL).slice(0,nOth));
  if(res.length<total)res=res.concat(ok.filter(m=>!res.includes(m)).sort(byP).slice(0,total-res.length));
  return res.sort((a,b)=>(isImp(b)-isImp(a))||byL(a,b));
 };
 homeGames=async function(){
  if(HGB)return;
  const box=document.querySelector('#home .games'),d=dstr(0);let c=FXC[d];
  if(!c||!c.d||Date.now()-c.t>90000){
   HGB=true;
   try{const r=await spj('/fixtures/date/'+d);c=FXC[d]={t:Date.now(),d:r.data||[]}}catch(e){c=null}
   HGB=false;
  }
  if(!c){box.innerHTML='<p class="empty">Não foi possível carregar os jogos agora.</p>';return}
  const l=prio(okL(c.d),3).map((m,i)=>[m,i]).sort((a,b)=>(lv(b[0])-lv(a[0]))||a[1]-b[1]).map(x=>x[0]);
  box.innerHTML=l.length?l.map(fxCard).join(''):'<p class="empty">Nenhum jogo por enquanto.</p>';
 };
 const h=document.querySelectorAll('#home .sec')[1];
 if(h&&h.querySelector('h2'))h.querySelector('h2').innerHTML='<em>🗓️</em>JOGOS DE HOJE';
 if(!$('#home').hidden)homeGames();
 })();

/* Anuncio da aba Tabelas um pouco mais alto (so o anuncio sobe) + nome Esportes DM */
(function(){
 const s=document.createElement('style');s.textContent='#tbad{position:relative;top:-8px}';document.head.append(s);
 const l=document.querySelector('.logo span');if(l)l.innerHTML='Esportes <b>DM</b>';
 const fix=()=>{if(/Esporte DM/.test(document.title))document.title=document.title.replace(/Esporte DM/g,'Esportes DM')};
 fix();const t=document.querySelector('title');if(t)new MutationObserver(fix).observe(t,{childList:true,characterData:true,subtree:true});
})();

/* Editor: esporte obrigatorio + tipo opcional + fonte por imagem; materia: imagem do meio fica no meio */
(function(){
 const TOPICS=['Agenda de jogos','Onde assistir'];
 const extra=r=>({topic:r.topic||'',isrc:[r.img1_src||'',r.img2_src||'',r.img3_src||'']});
 loadNews=async function(){
  if(!SB)return;
  try{const r=await SB.from('news').select('*').order('created_at',{ascending:false}).limit(300);if(r.error)throw r.error;DATA.news=r.data.map(w=>Object.assign(mapRow(w),extra(w)))}catch(e){console.warn(e)}
  render();if(isPg(curKey()))renderPg();
 };
 if(DATA.news.length&&!DATA.news[0].isrc)loadNews();
 card=function(n,t){return '<a class="n'+(t?' nc':'')+'" href="'+esc(artHref(n))+'">'+thumb(n)+'<div class="t"><span class="tag" style="background:'+(C[n.cat]||'#555')+'">'+esc(n.cat)+'</span>'+(n.topic?' <span class="tag" style="background:#1d6f12">'+esc(n.topic)+'</span>':'')+'<div>'+esc(n.title)+'</div>'+(t?'<div class="tm">🕒 '+ago(n)+'</div>':'')+'</div>'+CH+'</a>'};

 const blank2=()=>({id:null,cat:'',title:'',body:'',src:'',img:['','',''],topic:'',isrc:['','','']});
 readForm=function(){if(ED&&$('#et')){ED.cat=$('#ec').value;ED.title=$('#et').value;ED.body=$('#eb').value;ED.src=$('#es').value;ED.topic=$('#etp')?$('#etp').value:'';ED.isrc=[0,1,2].map(i=>$('#is'+i)?$('#is'+i).value:'')}};
 draw=function(){
  if(location.hash!='#editor'||ROLE=='none'||!SES)return;
  const adm=ROLE=='admin',f=ED=ED||blank2(),lab=['Imagem 1 • topo e miniatura','Imagem 2 • meio do texto','Imagem 3 • final do texto'];
  if(!f.isrc){const n=f.id&&DATA.news.find(z=>z.id==f.id);f.isrc=n&&n.isrc?n.isrc.slice():['','',''];if(f.topic==null)f.topic=n?n.topic:''}
  if(f.topic==null)f.topic='';
  const cats=f.cat&&!CATS.includes(f.cat)?CATS.concat(f.cat):CATS;
  $('#pg').innerHTML=head('Editor')+`<div class="pgb"><p class="nt">Você está como <b>${adm?'administrador':'colaborador'}</b>. ${adm?'Pode publicar, editar e excluir.':'Pode publicar novas notícias.'}</p>
<h3>${f.id?'Editar notícia':'Nova notícia'}</h3>
<div style="display:flex;gap:8px"><div style="flex:1;min-width:0"><label>Esporte (obrigatório)</label><select id="ec"><option value=""${f.cat?'':' selected'}>Escolha o esporte</option>${cats.map(c=>`<option${c==f.cat?' selected':''}>${esc(c)}</option>`).join('')}</select></div><div style="flex:1;min-width:0"><label>Tipo (opcional)</label><select id="etp"><option value="">Nenhum</option>${TOPICS.map(t=>`<option${t==f.topic?' selected':''}>${t}</option>`).join('')}</select></div></div>
<label>Título</label><input id="et" maxlength="140" value="${esc(f.title)}">
<label>Texto (separe os parágrafos com uma linha em branco)</label><textarea id="eb" rows="9">${esc(f.body)}</textarea>
<label>Fonte (aparece bem pequena no final)</label><input id="es" maxlength="80" value="${esc(f.src)}" placeholder="Ex.: Globo Esporte">
<label>Imagens (até 3) • a fonte da imagem é opcional</label>${[0,1,2].map(i=>`<div class="im"><div class="ip">${f.img[i]?`<img src="${esc(imgUrl(f.img[i]))}" alt="">`:'Sem imagem'}</div><div style="flex:1;min-width:0"><b>${lab[i]}</b><br><label class="fb">Escolher<input type="file" accept="image/*" data-ei="${i}" hidden></label>${f.img[i]?`<button data-ea="rm" data-i="${i}">Remover</button>`:''}<input id="is${i}" maxlength="80" value="${esc(f.isrc[i])}" placeholder="Fonte da imagem (opcional)" style="margin-top:6px"></div></div>`).join('')}
<button class="pub" data-ea="save">${f.id?'Salvar alterações':'Publicar'}</button>${f.id?'<button data-ea="cancel">Cancelar edição</button>':''}
<div class="nt" id="emsg">${esc(MSG)}</div>
<h3>Notícias publicadas</h3>${DATA.news.length?'':'<p class="nt">Nenhuma notícia publicada ainda.</p>'}${DATA.news.slice(0,40).map(n=>`<div class="rw"><span>${esc(n.title)}<small>${esc(n.cat)}${n.topic?' • '+esc(n.topic):''} • ${ago(n)}</small></span>${adm?`<span><button data-ea="edit" data-id="${esc(n.id)}">Editar</button><button data-ea="del" data-id="${esc(n.id)}">${PEND==n.id?'Confirmar?':'Excluir'}</button></span>`:''}</div>`).join('')}
${adm?`<h3>Equipe</h3><div class="ct">Chamar colaborador (só pode publicar notícias novas)<input id="ce" type="email" placeholder="E-mail do colaborador"><button data-ea="addc">Adicionar colaborador</button><p class="nt">A pessoa precisa criar a conta com este mesmo e-mail e confirmar o e-mail.</p>${COLS.map(m=>`<div class="rw"><span>${esc(m)}</span><button data-ea="delc" data-m="${esc(m)}">Remover</button></div>`).join('')}</div>`:''}</div>`;
 };
 save=async function(){
  readForm();const f=ED;
  if(!f.cat){MSG='Escolha o esporte da notícia.';draw();return}
  if(!f.title.trim()){MSG='Escreva o título.';draw();return}
  const is=i=>f.img[i]&&(f.isrc[i]||'').trim()||null;
  const row={cat:f.cat,title:f.title.trim(),body:f.body.trim(),src:f.src.trim(),img1:f.img[0]||null,img2:f.img[1]||null,img3:f.img[2]||null,topic:f.topic||null,img1_src:is(0),img2_src:is(1),img3_src:is(2)};
  MSG='Publicando...';draw();
  try{let r;if(f.id){if(ROLE!='admin')throw 0;r=await SB.from('news').update(row).eq('id',f.id)}else r=await SB.from('news').insert(row);if(r.error)throw r.error;ED=null;MSG='Publicado!';await loadNews()}catch(e){MSG='Não foi possível publicar. Verifique se você continua conectado.'}
  draw();
 };

 function halves(body){
  body=String(body||'').trim();
  let u=body.split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean),sep='p';
  if(u.length<2){u=body.split(/\n+/).map(s=>s.trim()).filter(Boolean);sep='br'}
  if(u.length<2){u=(body.match(/[^.!?]+[.!?]+(\s+|$)|[^.!?]+$/g)||[]).map(s=>s.trim()).filter(Boolean);sep='sp'}
  if(u.length<2)return{u:u,k:u.length,sep:sep};
  const tot=u.reduce((s,v)=>s+v.length,0);let acc=0,k=1,bd=1e9;
  for(let i=1;i<u.length;i++){acc+=u[i-1].length;const d=Math.abs(acc-tot/2);if(d<bd){bd=d;k=i}}
  return{u:u,k:k,sep:sep};
 }
 const fmt=(a,sep)=>!a.length?'':sep=='p'?a.map(s=>'<p>'+esc(s).replace(/\n/g,'<br>')+'</p>').join(''):'<p>'+a.map(esc).join(sep=='br'?'<br>':' ')+'</p>';
 renderArt=function(id){
  if(!DATA.news.length&&performance.now()<5000){$('#pg').innerHTML=head('Notícia')+'<div class="pgb"><p class="empty">Carregando notícia...</p></div>';return}
  const n=DATA.news.find(z=>z.id==id);
  if(!n){$('#pg').innerHTML=head('Notícia')+'<div class="pgb"><p>Notícia não encontrada.</p></div>';return}
  document.title=n.title+' | Esportes DM';
  const im=i=>{const u=imgUrl(n.img[i]);if(!u)return '';const s=((n.isrc||[])[i]||'').trim();return '<img class="ai" src="'+esc(u)+'" alt="'+esc(n.title)+'">'+(s?'<div class="fonte" style="margin:-4px 2px 10px">Foto: '+esc(s)+'</div>':'')};
  const h=halves(n.body),a1=h.u.slice(0,h.k),a2=h.u.slice(h.k);
  $('#pg').innerHTML=head('Notícia')+'<div class="pgb ar"><span class="tag" style="background:'+(C[n.cat]||'#555')+'">'+esc(n.cat)+'</span>'+(n.topic?' <span class="tag" style="background:#1d6f12">'+esc(n.topic)+'</span>':'')+'<h1>'+esc(n.title)+'</h1><div class="tm">🕒 '+ago(n)+'</div>'+im(0)+fmt(a1,h.sep)+im(1)+fmt(a2,h.sep)+im(2)+(n.src?'<div class="fonte">Fonte: '+esc(n.src)+'</div>':'')+'</div>';
  const a=$('#pg .ar');if(!a)return;
  const w=document.createElement('div');w.className='arad';w.append(bigAd());a.prepend(w);
  const sh='<div class="shw"><button class="shr" data-share="'+esc(id)+'">↗ Compartilhar</button></div>',tm=a.querySelector('.tm');
  if(tm)tm.insertAdjacentHTML('afterend',sh);
  a.insertAdjacentHTML('beforeend',sh);
  const b=document.createElement('div');b.className='adbig2';b.append(bigAd());a.append(b);
  const o=DATA.news.filter(z=>z.id!=id).slice(0,2);
  if(o.length){const l=document.createElement('div');l.className='arlast';l.innerHTML='<div class="sec"><h2><em>📰</em>ÚLTIMAS NOTÍCIAS</h2></div>'+o.map(z=>card(z,true)).join('');a.append(l)}
 };
})();

/* Editor: todos os esportes do site + extras. Aba Noticias: cards maiores, titulo com ate 3 linhas e lista completa (sem Ver mais) */
(function(){
 CATS.length=0;
 CATS.push('Futebol','Basquete','Vôlei','Automobilismo','Tênis','Futebol Americano','Beisebol','Boxe','MMA','Críquete','Futsal','Handebol','Rúgbi','Natação','Atletismo','Ciclismo','Golfe','Surfe','Judô','Hóquei','E-sports','Outros');
 open=true;
 const s=document.createElement('style');
 s.textContent='#more{display:none!important}#list .nc{height:auto!important;min-height:92px!important}#list .nc .t{font-size:15px!important;padding:6px 6px 6px 10px!important}#list .nc .t>div:not(.tm){-webkit-line-clamp:3!important;max-height:none!important}';
 document.head.append(s);
 if(DATA.news.length)render();
})();
