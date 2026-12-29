{
const D=window.DADOS,F=window.FICHAS,$=i=>document.getElementById(i),e=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const N={3:['Provado','um papel da época mostra'],4:['A família confirma','falta juntar o papel'],2:['Provável','um papel diz, mas de segunda mão'],1:['A confirmar','é só uma pista, pode mudar']};
const VIVOS=D.vivos.split(' ');
const foto=()=>'';/*FOTO*/
// Quem é filho de quem. casais: id do filho -> casal dos pais. gente: id -> pessoa.
const casais={},gente={},irm={};
D.niveis.forEach((r,i)=>r.casais.forEach(c=>{if(c.de)casais[c.de]=c;[c.a,c.b].forEach((q,j)=>{if(q)gente[q[2]]={id:q[2],nome:q[0],info:q[1],c,i,mulher:!!j}});(c.irmaos||[]).forEach(s=>irm[s.p[2]]={nome:s.p[0],de:c.de})}));
const f=id=>F[id]||{},ano=x=>{const m=String(x?.[0]||'').match(/\d{4}/g);return m?(/cerca|entre|antes/.test(x[0])?'c. ':'')+m[0]:''};
const PART=/^(d[aeo]s?|del|dal|di|von|van)$/i,curto=id=>{if(!id||!gente[id])return'';if(f(id).s)return f(id).s;const w=gente[id].nome.replace(/\(.*?\) ?|,.*$/g,'').trim().split(/\s+/);if(w.length<3)return w.join(' ');let k=w.length-1;while(k>1&&PART.test(w[k-1]))k--;return[w[0],...w.slice(k)].join(' ')};
const anos=id=>{if(VIVOS.includes(id))return'';const a=ano(f(id).n),b=f(id).m||[],m=/^antes/.test(b[0]||'')?'':ano(b);return a&&m?`${a}–${m}`:a?`${a}–?`:m?`até ${/^entre/.test(b[0])?b[0].match(/\d{4}/g).pop():m.replace('c. ','')}`:''};
const TT=['',['pai','mãe'],['avô','avó'],['bisavô','bisavó'],['trisavô','trisavó'],['tetravô','tetravó'],['pentavô','pentavó'],['hexavô','hexavó'],['heptavô','heptavó'],['octavô','octavó'],['nonavô','nonavó'],['decavô','decavó']];
// Quem está olhando. base: id da pessoa, ou pessoas de ligação que só existem nesta tela ("@1", "@2").
let eu,pos,raiz,foco,extra;
const pais=id=>extra[id]!==undefined?extra[id]:casais[id]?[casais[id].a?.[2],casais[id].b?.[2]]:null;
const nomeDe=id=>id==='@0'?eu.nome:id[0]==='@'?'Seu pai ou sua mãe':gente[id].nome,cur=id=>id==='@0'?(eu.nome.length<25?eu.nome:eu.nome.split(' ').slice(0,2).join(' ')):id[0]==='@'?(id==='@1'&&extra['@2']?'Seu pai ou sua mãe':'Quem liga vocês'):curto(id);
const mapear=()=>{pos=new Map();const anda=(id,g,lado,filho,s,x)=>{pos.set(id,{g,lado,filho,s,x});(pais(id)||[]).forEach((p,j)=>{if(p)anda(p,g+1,g?lado:j?'mae':'pai',id,j,x*2+j)})};anda(eu.id,0,'eu',null,0,0)};
const montar=(q)=>{ // q: {id} para quem está na árvore, ou {nome, rel, de}
  extra={};
  if(q.id&&gente[q.id])eu={id:q.id,nome:gente[q.id].nome,q};
  else{const n=q.nome||'Você',d=q.de;let alvo;eu={id:'@0',nome:n,q};
    const casal=x=>{const c=gente[x].c;return[c.a?.[2],c.b?.[2]]},acima=x=>casais[x]?[casais[x].a?.[2],casais[x].b?.[2]]:null;
    if(q.rel==='irmao')alvo=acima(d);else if(q.rel==='sobrinho'){alvo=acima(d)&&['@1',null];extra['@1']=acima(d)}else if(q.rel==='filho')alvo=casal(d);else if(q.rel==='neto'){alvo=['@1',null];extra['@1']=casal(d)}else{alvo=['@1',null];extra['@1']=['@2',null];extra['@2']=casal(d)}
    if(!alvo)return false;extra['@0']=alvo}
  mapear();raiz=eu.id;foco=eu.id;return true};
const conta=id=>{let n=0;const v=x=>(pais(x)||[]).forEach(p=>{if(p){n++;v(p)}});v(id);return n};
const cam=id=>{const v=[];for(let x=id;x;x=pos.get(x)?.filho)v.push(x);return v.reverse()};
const cor=l=>l==='eu'?'var(--amarelo)':`var(--${l})`;
// Janela: quatro gerações por vez na tela larga, três no celular.
let larg=0;const jan=$('jan');
const desenha=()=>{
  larg=jan.clientWidth;const G=larg>680?4:3,alto=larg/2**(G-1)<158,alt=68,altT=alto?100:68,vao=34,fim=(id,g)=>g===0?!!pais(id)?.some(Boolean):(pais(id)||[]).some(p=>p&&fim(p,g-1)),topo=fim(raiz,G-1)?36:4,b0=pos.get(raiz).g;let h='',acha=[];
  const y=g=>g===G-1?topo:topo+altT+vao+(G-2-g)*(alt+vao),H=g=>g===G-1?altT:alt;
  const poe=(id,g,x,filho)=>{const cx=(x+.5)/2**g*100,w=Math.min(larg/2**g-8,g===G-1?230:240);acha.push(id);
    if(!id){h+=`<div class="no vazio" style="left:${cx}%;top:${y(g)}px;width:${w}px;height:${H(g)}px">a descobrir</div>`;return}
    const p=pos.get(id),l=cor(p.lado),im=id[0]==='@'?'':foto(id,curto(id),40);
    h+=`<button type="button" class="no novo${im?(w<150?' tem alto':' tem'):''}${p.g?'':' eu'}${id===foco?' on':''}" data-p="${e(id)}" aria-pressed="${id===foco}" style="left:${cx}%;top:${y(g)}px;width:${w}px;height:${H(g)}px;--l:${l}">${im}<span><b>${e(larg>680&&g<3?nomeDe(id).replace(/ \(.*?\)/,''):cur(id))}</b><small>${e(id[0]==='@'?(p.g?'':'você'):anos(id)||(p.g?(TT[p.g]||[])[p.s]:''))}</small></span></button>`;
    const pp=pais(id);if(g===G-1){const n=conta(id);if(n)h+=`<button type="button" class="sobe" data-s="${e(id)}" style="left:${cx}%;top:${y(g)-32}px;width:${w}px;--l:${l}" aria-label="Subir por ${e(curto(id)||'esta linha')}, mais ${n} pessoas">↑ mais ${n}</button>`;return}
    if(!pp)return;
    const x1=(x*2+.5)/2**(g+1)*100,x2=(x*2+1.5)/2**(g+1)*100,nv=casais[id]?.nivel||4,est={3:'solid',4:'solid',2:'dashed',1:'dotted'}[nv],yy=y(g+1)+H(g+1),m=vao/2,lp=p.g?l:'var(--pai)',lm=p.g?l:'var(--mae)';
    h+=`<div class="liga" style="left:${x1}%;width:${(x2-x1)/2}%;top:${yy}px;height:${m}px;border:0;border-left:3px ${est} ${lp};border-bottom:3px ${est} ${lp}"></div><div class="liga" style="left:${(x1+x2)/2}%;width:${(x2-x1)/2}%;top:${yy}px;height:${m}px;border:0;border-right:3px ${est} ${lm};border-bottom:3px ${est} ${lm}"></div><div class="liga" style="left:calc(${cx}% - 1.5px);width:3px;top:${yy+m}px;height:${m}px;border:0;border-left:3px ${est} ${p.g?l:'var(--tinta)'}"></div>`;
    if((x2-x1)/100*larg>76)h+=`<div class="liga" style="left:${x1}%;width:${x2-x1}%;top:${yy+m}px;height:0;border:0"><em style="left:25%;color:${lp}">pai</em><em style="left:75%;color:${lm}">mãe</em></div>`;
    pp.forEach((q,j)=>poe(q,g+1,x*2+j))};
  poe(raiz,0,0);jan.style.height=y(0)+alt+4+'px';
  jan.innerHTML=h;
  $('trilha').innerHTML=raiz===eu.id?'<span>Toque em uma pessoa para ver a ficha. Toque em “mais” para subir.</span>':cam(raiz).map(i=>`<button type="button" data-s="${e(i)}">${e(cur(i).split(/,? /)[0])}</button>`).join('<span aria-hidden="true">›</span>');
};
// Leque: todas as gerações em meia volta.
const leque=()=>{const max=Math.max(4,...[...pos.values()].map(p=>p.g)),r0=46,passo=(360-r0)/max,P=(r,a)=>[(-r*Math.cos(a)).toFixed(1),(-r*Math.sin(a)).toFixed(1)].join(' ');let s='';
  for(let g=1;g<=max;g++){const r=r0+passo*g;s+=`<path class="v" d="M${-r} 0A${r} ${r} 0 0 1 ${r} 0"/>`}
  pos.forEach((p,id)=>{if(!p.g)return;const a0=Math.PI*p.x/2**p.g,a1=Math.PI*(p.x+1)/2**p.g,r=r0+passo*(p.g-1),R=r+passo,nv=casais[p.filho]?.nivel||4;s+=`<path class="s${id===foco?' on':''}" data-p="${e(id)}" d="M${P(r,a0)}L${P(R,a0)}A${R} ${R} 0 0 1 ${P(R,a1)}L${P(r,a1)}A${r} ${r} 0 0 0 ${P(r,a0)}Z" style="fill:${cor(p.lado)};fill-opacity:${{3:1,4:.82,2:.55,1:.32}[nv]}${p.g>6?';stroke-width:.3':''}"><title>${e(id[0]==='@'?cur(id):nomeDe(id))}</title></path>`});
  s+=`<path class="s" data-p="${e(eu.id)}" d="M${-r0} 0A${r0} ${r0} 0 0 1 ${r0} 0Z" style="fill:var(--amarelo)"/><text y="-14">${e(cur(eu.id).split(/,? /)[0].slice(0,11))}</text>`;$('leque').innerHTML=s};
const paren=id=>{const p=pos.get(id),anon=eu.id==='@0',G1=s=>s[0].toUpperCase()+s.slice(1);if(!p.g)return anon?'Você, no começo da árvore':'O começo desta árvore';
  if(id[0]==='@')return'A pessoa que liga você a esta família';
  const t=(TT[p.g]||['antepassado','antepassada'])[p.s],via=cam(id).slice(1,-1).filter(x=>x[0]!=='@').map(x=>cur(x).split(/,? /)[0]);
  return(anon?`${p.s?'Sua':'Seu'} ${t}`:`${G1(t)} de ${eu.nome.split(/,? /)[0]}`)+(via.length?`. Caminho: ${via.join(', ')}`:'')};
const fato=(t,x)=>x&&(x[0]||x[1])?`<dt>${t}</dt><dd>${e([x[0],x[1]].filter(Boolean).join(', '))}${x[2]?` <small>(${e(x[2])})</small>`:''}</dd>`:'';
const elo=id=>`<button type="button" class="elo" data-p="${e(id)}">${e(nomeDe(id))}</button>`;
const ficha=()=>{const id=foco,k=$('ficha'),p=pos.get(id),x=f(id),q=gente[id],vivo=VIVOS.includes(id);k.className='fi'+(p.g?'':' eu');k.style.setProperty('--l',cor(p.lado));let h='';
  const pp=pais(id),cc=q&&q.c,par=cc&&[cc.a,cc.b].filter(z=>z&&z[2]!==id)[0],filho=p.filho;
  if(x.foto)h+=foto(x.foto,x.leg,0);
  if(id[0]==='@')h+=p.g?'<p>O nome desta pessoa não está na página. Você sabe quem é.</p>':`<p>Suba pela árvore para conhecer quem veio antes de você. São <b>${conta(id)} antepassados</b> com nome.</p>`;
  else if(vivo){h+=`<p>${p.g?'De quem está vivo, ou pode estar, a página mostra só nome e parentesco.':`São <b>${conta(id)} antepassados</b> com nome. Toque em uma pessoa para ver a história dela.`}</p>`}
  else{const d=fato('Nasceu',x.n)+fato('Casou',x.c)+fato('Morreu',x.m)+(x.t?`<dt>Trabalho</dt><dd>${e(x.t)}</dd>`:'')+(x.v?`<dt>Viagem</dt><dd>${e(x.v)}</dd>`:'')+(!x.n&&!x.m&&cc.onde?`<dt>Lugar</dt><dd>${e(cc.onde)}</dd>`:'');h+=d?`<dl>${d}</dl>`:'<p>Desta pessoa, por enquanto, só sabemos o nome.</p>'}
  h+=(par?`<h4>Com quem</h4><p>${elo(par[2])}</p>`:'')+(pp?`<h4>Pais</h4><p>${pp.filter(z=>z&&z[0]!=='@').map(elo).join(' e ')||'Pelo lado que liga você a esta família'}</p>`:id[0]==='@'?'':'<h4>Pais</h4><p>Ainda não sabemos os nomes.</p>');
  const fs=x.f||(filho&&filho[0]!=='@'?[[cur(filho),'']]:[]);if(p.g&&id[0]!=='@'&&(fs.length||x.ft))h+=`<h4>Filhos</h4><ul>${fs.map(z=>`<li>${e(z[0])}${z[1]?` <small>${e(z[1])}</small>`:''}</li>`).join('')}</ul>${x.ft?`<p><small>${e(x.ft)}</small></p>`:''}`;
  if(x.k)h+=`<h4>Curiosidades</h4><ul>${x.k.map(z=>`<li>${e(z)}</li>`).join('')}</ul>`;
  if(p.g&&cc&&cc.nivel){const ps=[...(cc.link?[{t:cc.papel,link:cc.link}]:[]),...(x.p||[])].filter((z,i,a)=>a.findIndex(w=>w.link===z.link)===i);h+=`<h4>Como sabemos</h4><p><span class="selo n${cc.nivel}" style="display:inline-block;width:12px;height:12px;vertical-align:-1px"></span> <b>${N[cc.nivel][0]}</b>: pais de ${e(cc.filho)}. ${e(cc.prova)}</p>${vivo?'':`<p class="papeis">${ps.map(z=>`<a href="${e(z.link)}" target="_blank" rel="noopener noreferrer">${e(z.t)}</a>`).join('')}${x.fs?`<a href="https://www.familysearch.org/pt/tree/person/details/${e(x.fs)}" target="_blank" rel="noopener noreferrer">Ficha no FamilySearch</a>`:''}</p>`}`}
  h+=`<div class="acoes">${pp&&raiz!==id?`<button type="button" data-s="${e(id)}">Subir a árvore a partir daqui</button>`:''}${q?`<button type="button" hidden data-id="${e(id)}" data-nome="${e(q.nome)}">Sei algo sobre esta pessoa</button>`:''}</div>`;
  k.innerHTML=`<div class="cab">${id[0]==='@'?'':foto(id,curto(id),72)}<div><h3>${e(id[0]==='@'&&p.g?cur(id):nomeDe(id))}</h3><p>${e(paren(id))}</p></div></div><div class="corpo">${h}</div>`;k.querySelector('.corpo').scrollTop=0;ligar()};
const G=()=>jan.clientWidth>680?4:3;
const abre=(id,sobe)=>{if(!pos.has(id))return;foco=id;const v=cam(id);
  if(sobe)raiz=id;else if(!v.includes(raiz)||pos.get(id).g-pos.get(raiz).g>=G())raiz=v[Math.max(0,v.length-G()+1)]||eu.id;
  desenha();leque();ficha()};
const ver=(id,rolar)=>{if(!pos.has(id)){montar({id:D.inicio});cabeca()}if(!pos.has(id))return;abre(id);if(rolar)$(jan.clientWidth>680?'arvore':'ficha').scrollIntoView({block:'start'})};
const cabeca=()=>{$('nomeEu').textContent=eu.nome==='Você'?'você':cur(eu.id);document.querySelectorAll('#escolhas button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.e===(eu.q.chave||eu.q.id)))};
const guarda=()=>{try{localStorage.setItem('familia-eu',JSON.stringify(eu.q))}catch{}};
const sou=q=>{if(!montar(q)){$('aviso').textContent='Os pais dessa pessoa ainda não foram achados. Escolha outro parentesco ou outra pessoa.';return}$('aviso').textContent='';cabeca();guarda();desenha();leque();ficha();fecha(false)};
const fecha=v=>{$('sou').hidden=!v;$('abreSou').setAttribute('aria-expanded',v)};
// Botões da família: só aparecem se o servidor fornecer window.enviarContribuicao(id, nome).
const ligar=()=>{const ok=typeof window.enviarContribuicao==='function';document.querySelectorAll('button[data-id]').forEach(b=>b.hidden=!ok)};
const rapidos=[...D.rapidos.split(' ').map(id=>({id,t:gente[id].nome})),...Object.entries(irm).map(([k,s])=>({nome:s.nome,rel:'irmao',de:s.de,chave:k,t:s.nome}))];
$('escolhas').innerHTML=rapidos.map(q=>`<button type="button" data-e="${e(q.chave||q.id)}">${e(q.t)}</button>`).join('');
const todosId=Object.keys(gente);$('souDe').innerHTML=D.niveis.map(r=>`<optgroup label="${e(r.nome)}">${r.casais.flatMap(c=>[c.a,c.b]).filter(Boolean).map(q=>`<option value="${e(q[2])}">${e(q[0])}</option>`).join('')}</optgroup>`).join('');
$('souDe').value=D.inicio;$('nomes').innerHTML=todosId.map(i=>`<option value="${e(gente[i].nome)}">`).join('');
$('lista').innerHTML=D.niveis.map((r,i)=>{const g=r.casais.flatMap(c=>[c.a,c.b].filter(Boolean).map(q=>[q,c]));return`<section><h3>${e(r.nome)}${r.total>1?` <span>${g.length} de ${r.total}</span>`:''}</h3>${g.map(([q,c])=>`<button type="button" data-v="${e(q[2])}"><span class="selo n${c.nivel||4}"></span><span>${e(q[0])}</span><span>${e(anos(q[2]))}</span></button>`).join('')}</section>`}).join('');
const todos=D.niveis.flatMap(r=>r.casais).filter(p=>p.nivel);
$('niveis').innerHTML=[3,4,2,1].map(n=>`<li class="n${n}"><span class="selo"></span><span><b>${N[n][0]}</b>: ${N[n][1]} (${todos.filter(p=>p.nivel===n).length})</span></li>`).join('');
const linha=x=>`<li><time>${e(x[0])}</time><div><h3>${e(x[1])}</h3><p>${e(x[2])}</p></div></li>`;
$('fam').innerHTML=D.familias.map(x=>`<li><h3>${e(x[0])}</h3><p>${e(x[1])}</p></li>`).join('');$('lf').innerHTML=D.falta.map(x=>`<li><h3>${e(x[0])}</h3><p>${e(x[1])}</p></li>`).join('');$('ld').innerHTML=D.diario.slice(0,5).map(linha).join('');$('ld2').innerHTML=D.diario.slice(5).map(linha).join('');$('em').textContent=D.atualizado;
$('titulo').textContent=D.titulo;
const R=D.rios,EX=[5,33,63,94],NX=[6.5,19,31.5,44,56.5,69,81.5,94];
$('rio').setAttribute('aria-label','Rios que se juntam. '+R.nascentes.map(n=>`${n[1]}, de ${n[0]}, passa por ${R.encontros[n[2]]}`).join('. ')+`. Todos chegam a ${R.foz}.`);
$('mapa').innerHTML=R.nascentes.map((n,i)=>`<path d="M${NX[i]} 14C${NX[i]} 38 ${EX[n[2]]} 34 ${EX[n[2]]} 54" stroke="var(--agua)" stroke-width="14" ${n[3]?'stroke-dasharray="16 20"':''}/>`).join('')+EX.map(x=>`<path d="M${x} 54C${x} 78 50 70 50 90" stroke="var(--agua)" stroke-width="24"/>`).join('')+'<path d="M50 90V100" stroke="var(--agua)" stroke-width="40"/>';
$('rot').innerHTML=R.nascentes.map((n,i)=>`<b class="nasc" style="left:${NX[i]}%">${e(n[0])}<small>${e(n[1])}</small></b>`).join('')+[...R.encontros.map((l,i)=>[EX[i],54,l]),[50,88,R.foz]].map(([x,y,l])=>`<i style="left:${x}%;top:${y}%"></i><b class="foz" style="left:${x}%;top:${y}%${x>90?';transform:translate(calc(-100% - 18px),-50%)':''}">${e(l)}</b>`).join('');
$('abreSou').addEventListener('click',()=>fecha($('sou').hidden));
$('escolhas').addEventListener('click',v=>{const b=v.target.closest('button');if(b)sou(rapidos.find(q=>(q.chave||q.id)===b.dataset.e))});
$('livre').addEventListener('submit',v=>{v.preventDefault();sou({nome:$('souNome').value.trim()||'Você',rel:$('souRel').value,de:$('souDe').value})});
$('busca').addEventListener('change',v=>{const t=v.target.value.trim().toLowerCase(),i=t&&(todosId.find(k=>gente[k].nome.toLowerCase()===t)||todosId.find(k=>gente[k].nome.toLowerCase().includes(t)));if(i){v.target.value='';ver(i)}});
document.addEventListener('click',v=>{const b=v.target.closest('[data-p],[data-s],[data-v],button[data-id]');if(!b)return;const d=b.dataset;
  if(d.id){if(window.enviarContribuicao)d.id==='geral'?window.enviarContribuicao():window.enviarContribuicao(d.id,d.nome)}
  else if(d.v)ver(d.v,true);else if(d.s)abre(d.s,true);else{const dentro=jan.contains(b);abre(d.p);if(dentro)jan.querySelector(`[data-p="${CSS.escape(d.p)}"]`)?.focus({preventScroll:true})}});
const ir=()=>{const h=location.hash;if(h.startsWith('#/pessoa/'))ver(decodeURIComponent(h.slice(9)),true)};
let q0={id:D.inicio};try{const g=JSON.parse(localStorage.getItem('familia-eu'));if(g&&(gente[g.id]||gente[g.de]))q0=g}catch{}
if(!montar(q0))montar({id:D.inicio});cabeca();desenha();leque();ficha();
const olho=new ResizeObserver(()=>{if(jan.clientWidth!==larg)desenha()});olho.observe(jan);
ligar();addEventListener('familia-pronta',ligar);addEventListener('load',()=>{ligar();ir()});addEventListener('hashchange',ir);
}
