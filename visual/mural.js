const $=i=>document.getElementById(i),e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const PAPEIS=window.PAPEIS,FAM=window.MAPA.familias,nome={};
window.DADOS.niveis.forEach(r=>r.casais.forEach(c=>[c.a,c.b].forEach(q=>{if(q)nome[q[2]]=q[0]})));
let filtro=-1,tudo=false,atual=0;const vale=()=>PAPEIS.filter(p=>filtro<0||p.g===filtro);
const pinta=()=>{const v=vale(),n=tudo||filtro>=0?v.length:12;
  $('parede').innerHTML=v.slice(0,n).map(p=>{const z=Math.max(.72,Math.min(1.6,p.w/p.h)),k=PAPEIS.indexOf(p);return`<button type="button" class="papel" data-k="${k}" style="--z:${z.toFixed(2)};--r:${[-1.4,.9,-.5,1.6,-1,.4,1.2][k%7]}deg"><span class="rec"><img src="fotos/${p.f}.webp" alt="" loading="lazy" decoding="async"></span><b>${p.a}</b><span class="leg">${e(p.t)}. ${e(p.n)}</span></button>`}).join('')+'<i></i>';
  $('muralM').hidden=n>=v.length;$('muralM').textContent=`Ver todos os ${v.length} papéis`};
const abre=k=>{atual=k;const p=PAPEIS[k],v=vale(),i=v.indexOf(p),ant=v[i-1],prox=v[i+1];
  $('lupaI').innerHTML=`<button type="button" id="lupaZ" style="--p:${(p.w/p.h).toFixed(3)}" aria-label="Aproximar ou afastar a imagem"><img src="fotos/${p.f}.webp" width="${p.w}" height="${p.h}" alt="${e(p.t+': '+p.n+', '+p.a)}"></button>`;$('lupaI').classList.remove('perto');$('lupaI').scrollTo(0,0);
  $('lupaT').innerHTML=`<p class="anoG">${p.a}</p><h3 id="lupaN">${e(p.n)}</h3><p class="famN">${e(p.t)}, ${e(p.l)}</p><p>${e(p.x)}</p><div class="gente">${p.q.split(' ').filter(x=>nome[x]).map(x=>`<button type="button" class="chama" data-v="${e(x)}">${e(nome[x])}</button>`).join('')}</div><p class="deOnde">${p.link?`<a href="${e(p.link)}" target="_blank" rel="noopener noreferrer">Ver o original</a> `:''}${e(p.o)}</p><div class="passa"><button type="button" ${ant?`data-k="${PAPEIS.indexOf(ant)}"`:'disabled'}>← Anterior</button><button type="button" ${prox?`data-k="${PAPEIS.indexOf(prox)}"`:'disabled'}>Próximo →</button></div>`;$('lupaT').scrollTop=0;
  if(!$('lupa').open)$('lupa').showModal()};
$('muralF').innerHTML='<option value="-1">Todas as famílias</option>'+FAM.map((f,i)=>[f,i]).filter(([,i])=>PAPEIS.some(p=>p.g===i)).map(([f,i])=>`<option value="${i}">${e(f)}</option>`).join('');
$('muralF').addEventListener('change',v=>{filtro=+v.target.value;pinta()});
$('muralM').addEventListener('click',()=>{tudo=true;pinta();$('parede').children[12]?.focus({preventScroll:true})});
$('mural').addEventListener('click',v=>{const b=v.target.closest('[data-k]');if(b){const dentro=$('lupa').contains(b);abre(+b.dataset.k);if(dentro)$('lupaX').focus({preventScroll:true});return}
  if(v.target.closest('#lupaZ')){const c=$('lupaI'),q=c.getBoundingClientRect(),m=c.querySelector('img').getBoundingClientRect(),fx=(v.clientX-m.left)/m.width||0,fy=(v.clientY-m.top)/m.height||0;if(c.classList.toggle('perto')&&v.detail){const n=c.querySelector('img').getBoundingClientRect();c.scrollTo(fx*n.width-q.width/2,fy*n.height-q.height/2)}return}
  if(v.target.closest('#lupaX')||v.target===$('lupa')||v.target.closest('.chama'))$('lupa').close()});
$('lupa').addEventListener('close',()=>{document.querySelector(`#parede [data-k="${atual}"]`)?.focus({preventScroll:true})});
$('lupa').addEventListener('keydown',v=>{if($('lupaI').classList.contains('perto'))return;const d={ArrowLeft:-1,ArrowRight:1}[v.key];if(!d)return;const l=vale(),p=l[l.indexOf(PAPEIS[atual])+d];if(p)abre(PAPEIS.indexOf(p))});
pinta();
