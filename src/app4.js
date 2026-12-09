const ast=document.createElement('style');ast.textContent='.ad{padding:20px 8px 14px 6px;gap:4px}.ad small{font-size:10px;padding:2px 14px}.cup{font-size:42px;flex:none}.ad h3{font-size:18px;min-width:0}.ad .go{font-size:13px;padding:12px 8px;flex:none}.arad{margin:2px 0 10px}.arlast{display:flex;flex-direction:column;gap:14px;margin-top:18px}.arlast .sec{padding:0 2px;margin:0}#adbig,.adbig2{margin-top:14px}#adbig .ad,.adbig2 .ad{flex-direction:column;text-align:center;gap:10px;padding:46px 16px 26px;min-height:270px;justify-content:center}#adbig .cup,.adbig2 .cup{font-size:84px}#adbig .ad h3,.adbig2 .ad h3{flex:none;font-size:31px;color:#fff;margin:0}#adbig .ad .go,.adbig2 .ad .go{font-size:20px;padding:14px 28px}';document.head.append(ast);
function bigAd(){const c=$('#ad').cloneNode(true);c.removeAttribute('id');c.removeAttribute('hidden');return c}
const adb=document.createElement('div');adb.id='adbig';adb.append(bigAd());$('#live').append(adb);
const _ra=renderArt;renderArt=function(id){
 if(!DATA.news.length&&performance.now()<5000){$('#pg').innerHTML=head('Notícia')+'<div class="pgb"><p class="empty">Carregando notícia...</p></div>';return}
 _ra(id);const a=$('#pg .ar');if(!a)return;
 const w=document.createElement('div');w.className='arad';w.append(bigAd());a.prepend(w);
 const sh='<div class="shw"><button class="shr" data-share="'+esc(id)+'">↗ Compartilhar</button></div>',tm=a.querySelector('.tm');
 if(tm)tm.insertAdjacentHTML('afterend',sh);
 a.insertAdjacentHTML('beforeend',sh);
 const b=document.createElement('div');b.className='adbig2';b.append(bigAd());a.append(b);
 const o=DATA.news.filter(n=>n.id!=id).slice(0,2);
 if(o.length){const l=document.createElement('div');l.className='arlast';l.innerHTML='<div class="sec"><h2><em>📰</em>ÚLTIMAS NOTÍCIAS</h2></div>'+o.map(n=>card(n,true)).join('');a.append(l)}
};
document.addEventListener('click',e=>{if(e.target.closest('.arlast a'))setTimeout(()=>scrollTo(0,0),60)});
