const curKey=()=>{const h=location.hash.slice(1);if(h)return h;const m=location.pathname.match(/^\/noticia\/([^\/?#]+)/);return m?'noticia-@'+decodeURIComponent(m[1]):''};
const artHref=n=>n.slug?'/noticia/'+n.slug:'#noticia-'+n.id;
const TT0='Esporte DM | Notícias de esportes, jogos ao vivo e tabelas';
function renderPg(){const k=curKey();if(k=='editor'){renderEditor();return}if(k=='conta'){renderConta();return}if(k.startsWith('noticia-')){let id=k.slice(8);if(id[0]=='@'){const n=DATA.news.find(x=>x.slug==id.slice(1));if(!n&&!DATA.news.length&&$('#pg').dataset.ssr)return;id=n?n.id:'__x'}renderArt(id);return}const p=PG[k];if(!p)return;$('#pg').innerHTML='<div class="pgh"><a href="#" data-back>‹</a><h2>'+p[0]+'</h2></div><div class="pgb">'+(typeof p[1]=='function'?p[1]():p[1])+'</div>'}
const SB_URL='https://rupwfnecyiepateocucu.supabase.co',SB_KEY='sb_publishable_2WXtwmbxZsulD_FJz3WbuA_Du9w0YtP';
let SB=null;try{SB=supabase.createClient(SB_URL,SB_KEY)}catch(e){console.warn(e)}
let DATA={news:[]},SES=null,ROLE='none',ED=null,PEND=null,MSG='',COLS=[],TAB='in',CST='',RECE='';
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const okP=p=>typeof p=='string'&&/^[\w\-\/.]+$/.test(p);
const imgUrl=p=>okP(p)&&SB?SB.storage.from('news-images').getPublicUrl(p).data.publicUrl:'';
const mapRow=r=>({id:r.id,cat:r.cat,title:r.title,body:r.body||'',src:r.src||'',slug:r.slug||'',img:[r.img1||'',r.img2||'',r.img3||''],ts:Date.parse(r.created_at)});
function ago(n){const m=Math.max(1,Math.round((Date.now()-n.ts)/60000));return m<60?'Há '+m+' min':m<1440?'Há '+Math.round(m/60)+' horas':'Há '+Math.round(m/1440)+' dias'}
function thumb(n){const u=imgUrl((n.img||[])[0]);return u?`<div class="ph" style="background:url('${esc(u)}') center/cover"></div>`:`<div class="ph" style="background:linear-gradient(135deg,${G[n.cat]||'#333'},#111)">${E[n.cat]||'📰'}</div>`}
function card(n,t){return `<a class="n${t?' nc':''}" href="${esc(artHref(n))}">${thumb(n)}<div class="t"><span class="tag" style="background:${C[n.cat]||'#555'}">${esc(n.cat)}</span><div>${esc(n.title)}</div>${t?`<div class="tm">🕒 ${ago(n)}</div>`:''}</div>${CH}</a>`}
const head=t=>'<div class="pgh"><a href="#" data-back>‹</a><h2>'+t+'</h2></div>';
function renderArt(id){
 const n=DATA.news.find(x=>x.id==id);
 if(!n){$('#pg').innerHTML=head('Notícia')+'<div class="pgb"><p>Notícia não encontrada.</p></div>';return}
 document.title=n.title+' | Esporte DM';
 const im=i=>{const u=imgUrl(n.img[i]);return u?`<img class="ai" src="${esc(u)}" alt="">`:''};
 const ps=String(n.body||'').split(/\n\s*\n/).map(s=>s.trim()).filter(Boolean),mid=Math.ceil(ps.length/2),p=a=>a.map(s=>'<p>'+esc(s).replace(/\n/g,'<br>')+'</p>').join('');
 $('#pg').innerHTML=head('Notícia')+`<div class="pgb ar"><span class="tag" style="background:${C[n.cat]||'#555'}">${esc(n.cat)}</span><h1>${esc(n.title)}</h1><div class="tm">🕒 ${ago(n)}</div>${im(0)}${p(ps.slice(0,mid))}${im(1)}${p(ps.slice(mid))}${im(2)}${n.src?`<div class="fonte">Fonte: ${esc(n.src)}</div>`:''}</div>`;
}
const CATS=['Futebol','Basquete','Vôlei','Automobilismo','Tênis','Boxe','MMA','Outros'];
const blank=()=>({id:null,cat:'Futebol',title:'',body:'',src:'',img:['','','']});
const trErr=e=>{const c=(e&&(e.code||e.message))||'';return /invalid_credentials|Invalid login/i.test(c)?'E-mail ou senha incorretos.':/email_not_confirmed|not confirmed/i.test(c)?'Confirme seu e-mail primeiro (veja sua caixa de entrada).':/same_password|different from the old/i.test(c)?'A nova senha não pode ser igual à anterior.':/otp_expired|invalid|expired/i.test(c)?'Código inválido ou expirado.':/rate_limit|rate limit/i.test(c)?'Muitos pedidos seguidos. Aguarde um pouco e tente de novo.':/weak_password|at least/i.test(c)?'Senha muito fraca. Use pelo menos 8 caracteres.':'Não foi possível concluir. Tente de novo.'};
async function loadNews(){if(!SB)return;try{const r=await SB.from('news').select('*').order('created_at',{ascending:false}).limit(300);if(r.error)throw r.error;DATA.news=r.data.map(mapRow)}catch(e){console.warn(e)}render();if(isPg(curKey()))renderPg()}
async function loadRole(){ROLE='none';if(SES&&SB){try{const r=await SB.rpc('my_role');ROLE=r.data||'none'}catch(e){}}acct();render();if(isPg(curKey()))renderPg()}
function acct(){$('#acct').innerHTML=SES?`<span>${esc(SES.user.email)}</span> · <a href="#conta">Minha conta</a> · <a href="#" data-out>Sair</a>`:'<a href="#conta">Entrar</a> · <a href="#conta">Criar conta</a>'}
async function init(){acct();if(!SB)return;SB.auth.onAuthStateChange((ev,s)=>{SES=s;setTimeout(loadRole,0)});try{const r=await SB.auth.getSession();SES=r.data.session}catch(e){}await loadRole();await loadNews()}
$('#acct').addEventListener('click',async e=>{if(e.target.dataset.out!=null){e.preventDefault();try{await SB.auth.signOut()}catch(x){}SES=null;CST='';MSG='';await loadRole()}});
function renderConta(){
 const rl=ROLE=='admin'?'Administrador':ROLE=='colab'?'Colaborador':'Leitor';
 if(SES&&CST!='pass'){$('#pg').innerHTML=head('Minha conta')+`<div class="pgb"><div class="ct">Conectado como <b>${esc(SES.user.email)}</b><br>Tipo de acesso: <b>${rl}</b></div>${ROLE!='none'?'<button class="pub" data-ea="goed">Abrir editor</button>':''}<button data-ea="logout">Sair da conta</button><div class="nt" id="emsg">${esc(MSG)}</div></div>`;return}
 const tb=(k,t)=>`<button data-ea="tab" data-t="${k}" class="${TAB==k?'on':''}">${t}</button>`;
 let f='';
 if(TAB=='in')f=`<label>E-mail</label><input id="ae" type="email" autocomplete="email"><label>Senha</label><input id="ap" type="password" autocomplete="current-password"><button class="pub" data-ea="login">Entrar</button><button class="lk" data-ea="tab" data-t="fg">Esqueci a senha</button>`;
 else if(TAB=='up')f=`<label>E-mail</label><input id="ae" type="email" autocomplete="email"><label>Senha (mínimo 8 caracteres)</label><input id="ap" type="password" autocomplete="new-password"><label>Repita a senha</label><input id="ap2" type="password" autocomplete="new-password"><button class="pub" data-ea="signup">Criar conta</button>`;
 else if(CST=='')f=`<p>Informe o e-mail da sua conta. Vamos enviar um código para ele.</p><label>E-mail</label><input id="ae" type="email" autocomplete="email"><button class="pub" data-ea="sendcode">Enviar código</button><button class="lk" data-ea="tab" data-t="in">Voltar</button>`;
 else if(CST=='code')f=`<p>Enviamos um código para <b>${esc(RECE)}</b>. Digite o código recebido.</p><label>Código</label><input id="ac" inputmode="numeric" maxlength="10" autocomplete="one-time-code"><button class="pub" data-ea="verify">Confirmar código</button><button class="lk" data-ea="resend">Enviar outro código</button>`;
 else f=`<p>Código confirmado. Crie a nova senha.</p><label>Nova senha (mínimo 8 caracteres)</label><input id="ap" type="password" autocomplete="new-password"><label>Repita a nova senha</label><input id="ap2" type="password" autocomplete="new-password"><button class="pub" data-ea="newpass">Salvar nova senha</button>`;
 $('#pg').innerHTML=head('Entrar ou criar conta')+`<div class="pgb">${CST=='pass'?'':'<div class="tabs">'+tb('in','Entrar')+tb('up','Criar conta')+'</div>'}${f}<div class="nt" id="emsg">${esc(MSG)}</div></div>`;
}
function renderEditor(){
 if(!SES){$('#pg').innerHTML=head('Editor')+'<div class="pgb"><div class="ct">Para editar, entre com a sua conta.</div><a class="rw" href="#conta"><span>Entrar ou criar conta</span>'+CH+'</a></div>';return}
 if(ROLE=='none'){$('#pg').innerHTML=head('Editor')+'<div class="pgb"><div class="ct">Sua conta ainda não tem permissão de editor. Peça ao administrador para liberar o seu e-mail.</div></div>';return}
 if(ROLE=='admin'&&SB)SB.from('collaborators').select('email').order('added_at').then(r=>{COLS=(r.data||[]).map(x=>x.email);draw()});else draw();
}
function readForm(){if(ED&&$('#et')){ED.cat=$('#ec').value;ED.title=$('#et').value;ED.body=$('#eb').value;ED.src=$('#es').value}}
function draw(){
 if(location.hash!='#editor'||ROLE=='none'||!SES)return;
 const adm=ROLE=='admin',f=ED=ED||blank(),lab=['Imagem 1 • topo e miniatura','Imagem 2 • meio do texto','Imagem 3 • final do texto'];
 $('#pg').innerHTML=head('Editor')+`<div class="pgb"><p class="nt">Você está como <b>${adm?'administrador':'colaborador'}</b>. ${adm?'Pode publicar, editar e excluir.':'Pode publicar novas notícias.'}</p>
<h3>${f.id?'Editar notícia':'Nova notícia'}</h3>
<label>Esporte</label><select id="ec">${CATS.map(c=>`<option${c==f.cat?' selected':''}>${c}</option>`).join('')}</select>
<label>Título</label><input id="et" maxlength="140" value="${esc(f.title)}">
<label>Texto (separe os parágrafos com uma linha em branco)</label><textarea id="eb" rows="9">${esc(f.body)}</textarea>
<label>Fonte (aparece bem pequena no final)</label><input id="es" maxlength="80" value="${esc(f.src)}" placeholder="Ex.: Globo Esporte">
<label>Imagens (até 3)</label>${[0,1,2].map(i=>`<div class="im"><div class="ip">${f.img[i]?`<img src="${esc(imgUrl(f.img[i]))}" alt="">`:'Sem imagem'}</div><div><b>${lab[i]}</b><br><label class="fb">Escolher<input type="file" accept="image/*" data-ei="${i}" hidden></label>${f.img[i]?`<button data-ea="rm" data-i="${i}">Remover</button>`:''}</div></div>`).join('')}
<button class="pub" data-ea="save">${f.id?'Salvar alterações':'Publicar'}</button>${f.id?'<button data-ea="cancel">Cancelar edição</button>':''}
<div class="nt" id="emsg">${esc(MSG)}</div>
<h3>Notícias publicadas</h3>${DATA.news.length?'':'<p class="nt">Nenhuma notícia publicada ainda.</p>'}${DATA.news.slice(0,40).map(n=>`<div class="rw"><span>${esc(n.title)}<small>${esc(n.cat)} • ${ago(n)}</small></span>${adm?`<span><button data-ea="edit" data-id="${esc(n.id)}">Editar</button><button data-ea="del" data-id="${esc(n.id)}">${PEND==n.id?'Confirmar?':'Excluir'}</button></span>`:''}</div>`).join('')}
${adm?`<h3>Equipe</h3><div class="ct">Chamar colaborador (só pode publicar notícias novas)<input id="ce" type="email" placeholder="E-mail do colaborador"><button data-ea="addc">Adicionar colaborador</button><p class="nt">A pessoa precisa criar a conta com este mesmo e-mail e confirmar o e-mail.</p>${COLS.map(m=>`<div class="rw"><span>${esc(m)}</span><button data-ea="delc" data-m="${esc(m)}">Remover</button></div>`).join('')}</div>`:''}</div>`;
}
async function shrink(f){try{const bm=await createImageBitmap(f),k=Math.min(1,1400/Math.max(bm.width,bm.height)),c=document.createElement('canvas');c.width=Math.round(bm.width*k);c.height=Math.round(bm.height*k);c.getContext('2d').drawImage(bm,0,0,c.width,c.height);return await new Promise(r=>c.toBlob(r,'image/jpeg',.85))}catch(e){return f}}
async function pick(i,file){readForm();MSG='Enviando imagem...';draw();try{const b=await shrink(file),ext=(b.type||'').includes('png')?'png':'jpg',p=SES.user.id+'/'+crypto.randomUUID()+'.'+ext,r=await SB.storage.from('news-images').upload(p,b,{contentType:b.type||'image/jpeg'});if(r.error)throw r.error;ED.img[i]=p;MSG=''}catch(e){MSG='Não foi possível enviar a imagem.'}draw()}
async function save(){readForm();const f=ED;if(!f.title.trim()){MSG='Escreva o título.';draw();return}
 const row={cat:f.cat,title:f.title.trim(),body:f.body.trim(),src:f.src.trim(),img1:f.img[0]||null,img2:f.img[1]||null,img3:f.img[2]||null};
 MSG='Publicando...';draw();
 try{let r;if(f.id){if(ROLE!='admin')throw 0;r=await SB.from('news').update(row).eq('id',f.id)}else r=await SB.from('news').insert(row);if(r.error)throw r.error;ED=null;MSG='Publicado!';await loadNews()}catch(e){MSG='Não foi possível publicar. Verifique se você continua conectado.'}draw()}
const val=id=>($(id)&&$(id).value||'').trim();
document.getElementById('pg').addEventListener('click',async e=>{
 const b=e.target.closest('[data-ea]');if(!b)return;const a=b.dataset.ea;
 if(a=='save')return save();
 readForm();
 if(a=='rm'){ED.img[+b.dataset.i]='';draw()}
 else if(a=='cancel'){ED=null;draw()}
 else if(a=='edit'&&ROLE=='admin'){const n=DATA.news.find(x=>x.id==b.dataset.id);if(n){ED={id:n.id,cat:n.cat,title:n.title,body:n.body,src:n.src,img:n.img.slice()};draw();scrollTo(0,0)}}
 else if(a=='del'&&ROLE=='admin'){const id=b.dataset.id;if(PEND!=id){PEND=id;draw();return}PEND=null;const n=DATA.news.find(x=>x.id==id);const r=await SB.from('news').delete().eq('id',id);if(!r.error&&n){const ps=n.img.filter(Boolean);if(ps.length)await SB.storage.from('news-images').remove(ps)}MSG=r.error?'Não foi possível excluir.':'Notícia excluída.';await loadNews();draw()}
 else if(a=='addc'&&ROLE=='admin'){const m=val('#ce').toLowerCase();if(!/^\S+@\S+\.\S+$/.test(m)){MSG='Digite um e-mail válido.';draw();return}const r=await SB.from('collaborators').insert({email:m});MSG=r.error?'Não foi possível adicionar.':'Colaborador adicionado.';if(!r.error)COLS.push(m);draw()}
 else if(a=='delc'&&ROLE=='admin'){const m=b.dataset.m;const r=await SB.from('collaborators').delete().eq('email',m);if(!r.error)COLS=COLS.filter(x=>x!=m);MSG=r.error?'Não foi possível remover.':'Colaborador removido.';draw()}
 else if(a=='tab'){TAB=b.dataset.t;CST='';MSG='';renderConta()}
 else if(a=='goed'){go('editor')}
 else if(a=='logout'){try{await SB.auth.signOut()}catch(x){}SES=null;MSG='';await loadRole()}
 else if(a=='login'){const r=await SB.auth.signInWithPassword({email:val('#ae').toLowerCase(),password:$('#ap').value});if(r.error){MSG=trErr(r.error);renderConta()}else{MSG='';SES=r.data.session}}
 else if(a=='signup'){const em=val('#ae').toLowerCase(),p=$('#ap').value;if(!/^\S+@\S+\.\S+$/.test(em)){MSG='Digite um e-mail válido.';renderConta();return}if(p.length<8){MSG='A senha precisa ter pelo menos 8 caracteres.';renderConta();return}if(p!=$('#ap2').value){MSG='As senhas não são iguais.';renderConta();return}const r=await SB.auth.signUp({email:em,password:p});if(r.error)MSG=trErr(r.error);else if(r.data.user&&r.data.user.identities&&!r.data.user.identities.length)MSG='Este e-mail já tem conta. Use Entrar.';else MSG=r.data.session?'Conta criada!':'Conta criada! Enviamos um e-mail para confirmar. Depois é só entrar.';renderConta()}
 else if(a=='sendcode'||a=='resend'){const em=a=='resend'?RECE:val('#ae').toLowerCase();if(!/^\S+@\S+\.\S+$/.test(em)){MSG='Digite um e-mail válido.';renderConta();return}const r=await SB.auth.resetPasswordForEmail(em);if(r.error)MSG=trErr(r.error);else{RECE=em;CST='code';MSG='Código enviado para o seu e-mail.'}renderConta()}
 else if(a=='verify'){const r=await SB.auth.verifyOtp({email:RECE,token:val('#ac'),type:'recovery'});if(r.error)MSG=trErr(r.error);else{CST='pass';MSG=''}renderConta()}
 else if(a=='newpass'){const p=$('#ap').value;if(p.length<8){MSG='A senha precisa ter pelo menos 8 caracteres.';renderConta();return}if(p!=$('#ap2').value){MSG='As senhas não são iguais.';renderConta();return}const r=await SB.auth.updateUser({password:p});if(r.error){MSG=trErr(r.error);renderConta()}else{CST='';TAB='in';MSG='Senha trocada com sucesso!';renderConta()}}
});
document.getElementById('pg').addEventListener('change',e=>{const i=e.target.dataset&&e.target.dataset.ei;if(i!=null&&e.target.files[0])pick(+i,e.target.files[0])});
let lt=[];document.querySelector('.logo').addEventListener('click',()=>{const n=Date.now();lt=lt.filter(x=>n-x<3000);lt.push(n);if(lt.length>=5){lt=[];go('editor')}});
const isPg=t=>t in PG||t=='editor'||t=='conta'||t.startsWith('noticia-');
const sb=document.querySelectorAll('header .ic')[1];sb.style.cursor='pointer';
function doS(){const q=$('#sq').value.toLowerCase().trim();const r=DATA.news.filter(n=>(n.title+' '+n.cat).toLowerCase().includes(q)).slice(0,25);$('#sr').innerHTML=r.length?r.map(n=>card(n,true).replace('<a class="n nc"','<a data-sx class="n nc"')).join(''):'<p class="empty">Nada encontrado.</p>'}
sb.addEventListener('click',()=>{$('#srch').hidden=false;$('#sq').value='';doS();$('#sq').focus()});
$('#sq').addEventListener('input',doS);
document.querySelector('.bell').style.cursor='pointer';document.querySelector('.bell').addEventListener('click',()=>toast('Você está em dia. Sem novas notificações.',''));

const PH=t=>`<a class="n${t?' nc':''}" href="#editor"><div class="ph" style="background:linear-gradient(135deg,#222,#111)">✏️</div><div class="t"><span class="tag" style="background:#555">Editar</span><div>Editar</div>${t?'<div class="tm">Editar</div>':''}</div>${CH}</a>`;
init();
function route(){
 const t=curKey(),n=t=='noticias',v=t=='aovivo',b=t=='tabelas',m=t=='mais',q=isPg(t);
 $('#home').hidden=n||v||b||m||q;$('#mais').hidden=!m;$('#pg').hidden=!q;$('#news').hidden=!n;$('#live').hidden=!v;$('#tab').hidden=!b;$('#ad').hidden=v||b||q;document.querySelectorAll('.r1,.r2').forEach(e=>e.hidden=b||q);$('.r3').hidden=!b;
 nv[0].classList.toggle('on',!n&&!v&&!b&&!m&&!q);nv[4].classList.toggle('on',m||q);nv[3].classList.toggle('on',b);nv[1].classList.toggle('on',v);nv[2].classList.toggle('on',n);
 sp.forEach((a,i)=>a.classList.toggle('on',n?a.dataset.c==flt:(i==0||i==11)));
 if(!t.startsWith('noticia-'))document.title=TT0;
 render();
}
function go(t){if(location.pathname!='/'){history.pushState(null,'','/#'+t);route()}else{location.hash='#'+t;route()}scrollTo(0,0)}
document.addEventListener('click',e=>{
 const a=e.target.closest('a');if(!a)return;
 const h=a.getAttribute('href');
 if(h&&h.startsWith('/noticia/')&&e.button==0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();if(a.dataset.sx!=null)$('#srch').hidden=true;history.pushState(null,'',h);route();scrollTo(0,0);return}
 if(h=='#'||h=='#noticias')e.preventDefault();
 if(a.id=='more'){open=!open;render();return}
 if(a.dataset.sx!=null)$('#srch').hidden=true;
 if(a.dataset.sxc!=null){$('#srch').hidden=true;return}
 if(a.dataset.sc!=null){closeSh();return}
 if(a.dataset.back!=null){history.length>1?history.back():go('inicio');return}
 if(a.dataset.fv!=null){const x=a.dataset.fv;fav.has(x)?fav.delete(x):fav.add(x);renderPg();return}
 if(a.dataset.p!=null){closeSh();if(a.dataset.p=='competicoes'){mo=true;cur='Futebol';lg=0;sx=false;go('tabelas')}else go(a.dataset.p);return}
 if(a.dataset.t!=null){toast(a.dataset.t+' em breve','');return}
 if(a.dataset.m!=null){mo=!mo;renderTab();return}
 if(a.dataset.cl!=null){mo=false;renderTab();return}
 if(a.dataset.x!=null){mo=false;renderTab();toast(a.dataset.x);return}
 if(a.dataset.l!=null){lg=+a.dataset.l;renderTab();return}
 if(a.dataset.f!=null){full[a.dataset.f]=!full[a.dataset.f];renderTab();return}
 if(a.closest('.r3')){const c=a.dataset.c;if(c=='Mais Esportes'){sx=!sx}else{cur=c;lg=0;mo=false;sx=false}renderTab();return}
 if(a.dataset.s!=null){cur=a.dataset.s;lg=0;mo=false;sx=false;renderTab();return}
 if(a.closest('.sp')&&location.hash=='#tabelas')return;
 if(a.closest('.sp')&&C[a.dataset.c]){flt=flt==a.dataset.c?null:a.dataset.c;go('noticias');return}
 if(a.closest('nav')){const i=nv.indexOf(a);if(i==0)go('inicio');if(i==1)go('aovivo');if(i==3){mo=false;go('tabelas')}if(i==4){mo=false;cur='Futebol';lg=0;sx=false;go('tabelas');openSh()}if(i==2){flt=null;open=false;go('noticias')}return}
 if(h=='#noticias'){flt=null;open=false;go('noticias')}
});
addEventListener('hashchange',route);
addEventListener('popstate',route);
route();
