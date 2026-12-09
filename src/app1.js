const C={Futebol:'#e32',Automobilismo:'#3a12a8',Basquete:'#e08a00','Vôlei':'#1236c8','Tênis':'#1fb800'};
const E={Futebol:'⚽',Automobilismo:'🏎️',Basquete:'🏀','Vôlei':'🏐','Tênis':'🎾'};
const G={Futebol:'#7a1010',Automobilismo:'#1a2a6a',Basquete:'#7a5a00','Vôlei':'#17306e','Tênis':'#444'};
const CH='<svg class="chev" viewBox="0 0 24 24"><path d="M9 4l8 8-8 8"/></svg>';
const $=s=>document.querySelector(s),sp=[...document.querySelectorAll('.sp a')],nv=[...document.querySelectorAll('nav a')];
let open=false,flt=null;
sp.forEach(a=>a.dataset.c=a.lastChild.textContent.trim());
function render(){
 const ed=ROLE=='admin'||ROLE=='colab',r=DATA.news.filter(n=>!flt||n.cat==flt),v=open||flt?r:r.slice(0,5),h=v.map(n=>card(n,true));
 if(ed)h.unshift(PH(true));
 $('#list').innerHTML=h.length?h.join(''):'<p class="empty">Nenhuma notícia por enquanto.</p>';
 const d=DATA.news.slice(0,4).map(n=>card(n,false));
 if(ed)d.unshift(PH(false));
 $('#dlist').innerHTML=d.length?d.join(''):'<p class="empty">Nenhum destaque por enquanto.</p>';
 renderLive();renderTab();renderPg();$('#more').textContent=open?'Ver menos ‹':'Ver mais ›';
}
const L=[];
function cr(c){return `<div class="crest" style="background:${c[1]};color:${c[2]||'#fff'}">${c[0]}</div>`}
const T=[];
let lg=0,mo=false,cur='Futebol',sx=false;const full={};
const NB=['V','D','%','Seq'],NF=['V','D','PF','PS'],VO=['J','V','D','Pts'],F1=['Vit','Pod','Pts'],TE=['Pts','Tit','Vit'];
const SPD={};
const cur_l=()=>(SPD[cur]||{}).l;
$('#sx').innerHTML=['Futebol Americano','Beisebol','Boxe','MMA','Críquete'].map(s=>`<a href="#" data-s="${s}">${s}</a>`).join('');
const MG=[['Brasil','🇧🇷',['Série B','Série C','Copa do Brasil','Estaduais']],['Europa','🌍',['Bundesliga','Serie A (Itália)','Ligue 1 (França)','Eredivisie (Holanda)','Primeira Liga (Portugal)']],['América do Sul','🌎',['Sul-Americana','Campeonato Argentino','Campeonato Uruguaio','Campeonato Chileno']],['Outras Competições','⭐',['Mundial de Clubes','Eurocopa','Copa América','Eliminatórias da Copa']]];
function toast(x,p){const d=document.createElement('div');d.className='toast';d.textContent=(p==null?'Tabela: ':p)+x+(p==null?' em breve':'');document.body.append(d);setTimeout(()=>d.remove(),1800)}
