/* ====== CONFIG: troque pelos dados reais ====== */
const CONFIG={whatsapp:'5521900000000',email:'contato@relume.com.br',instagram:'https://www.instagram.com/relumeiluminacaocenica'};
/* Portfólio: coloque as imagens em /assets e preencha src (31 posts do Instagram). Sem src, aparece um placeholder. */
const WORKS=[
 {t:'Show',n:'Show — palco principal',src:''},{t:'Corporativo',n:'Convenção anual',src:''},{t:'Casamento',n:'Cerimônia ao anoitecer',src:''},
 {t:'Formatura',n:'Baile de formatura',src:''},{t:'Corporativo',n:'Lançamento de produto',src:''},{t:'Show',n:'Festival ao ar livre',src:''},
 {t:'Casamento',n:'Pista de dança',src:''},{t:'Corporativo',n:'Premiação',src:''},{t:'Show',n:'Turnê nacional',src:''}
];
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
$('#ig').href=CONFIG.instagram;$('#wa').href='https://wa.me/'+CONFIG.whatsapp;$('#mail').href='mailto:'+CONFIG.email;

/* Hero: spot segue o cursor */
const hero=$('.hero');hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();hero.style.setProperty('--x',(e.clientX-r.left)+'px');hero.style.setProperty('--y',(e.clientY-r.top)+'px')});

/* Simulador */
const COLORS={Dourado:'#e8b923',Violeta:'#8f5bff',Magenta:'#ff3d9a',Azul:'#2f7bff',Ciano:'#22e0d0',Âmbar:'#ff8a2b',Branco:'#f4f4ff'};
const rig=$('.rig'),sim={cor:'Dourado',mov:'Varredura',int:75};
const sw=$('#sw');Object.entries(COLORS).forEach(([n,c],i)=>{const b=document.createElement('button');b.style.setProperty('--c',c);b.title=n;b.setAttribute('aria-label',n);b.setAttribute('aria-pressed',i==0);b.onclick=()=>{$$('button',sw).forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');sim.cor=n;paint()};sw.append(b)});
function paint(){const s=$('#stage');s.style.setProperty('--beam',COLORS[sim.cor]);rig.style.setProperty('--c',COLORS[sim.cor]);rig.style.setProperty('--k',sim.int/100);}
$$('#mv button').forEach(b=>b.onclick=()=>{$$('#mv button').forEach(x=>x.setAttribute('aria-pressed','false'));b.setAttribute('aria-pressed','true');rig.className='rig'+(b.dataset.m=='still'?'':' m-'+b.dataset.m);sim.mov=b.textContent});
rig.className='rig m-sweep';$('#int').oninput=e=>{sim.int=+e.target.value;paint()};paint();
$('#useSim').onclick=()=>{$('#simNote').textContent=`Cena do simulador: ${sim.cor}, ${sim.mov.toLowerCase()}, intensidade ${sim.int}%.`;$('#simNote').dataset.on=1;const t=$('select[name=tipo]');[...t.options].forEach(o=>{if(o.text==$('#evt').value)t.value=o.text});go(0);$('#orcamento').scrollIntoView()};

/* Portfólio */
const cats=['Todos',...new Set(WORKS.map(w=>w.t))];let cur='Todos';
function draw(){$('#filters').innerHTML='';cats.forEach(c=>{const b=document.createElement('button');b.textContent=c;b.setAttribute('aria-pressed',c==cur);b.onclick=()=>{cur=c;draw()};$('#filters').append(b)});
$('#gallery').innerHTML=WORKS.filter(w=>cur=='Todos'||w.t==cur).map((w,i)=>`<figure tabindex="0">${w.src?`<img loading="lazy" src="${w.src}" alt="${w.n}">`:`<div class="ph" style="aspect-ratio:${i%3==0?'4/5':'1/1'}">Imagem do evento</div>`}<figcaption>${w.n}</figcaption></figure>`).join('')}
draw();

/* Orçamento em etapas -> WhatsApp */
let step=0;const steps=$$('.step');
function go(n){step=Math.max(0,Math.min(steps.length-1,n));steps.forEach((s,i)=>s.classList.toggle('on',i==step));$('#bar').style.width=((step+1)/steps.length*100)+'%';$('#prev').style.visibility=step?'visible':'hidden';$('#next').textContent=step==steps.length-1?'Enviar pelo WhatsApp':'Continuar'}
$('#prev').onclick=()=>go(step-1);
$('#next').onclick=()=>{if(step<steps.length-1)return go(step+1);const f=n=>$(`[name=${n}]`).value||'não informado';
const msg=`Olá, ReLume! Gostaria de um orçamento.\n\nEvento: ${f('tipo')}\nLocal: ${f('local')}\nData: ${f('data')}\nConvidados: ${f('pax')}\nNome: ${f('nome')}\nObs.: ${f('obs')}`+($('#simNote').dataset.on?`\n${$('#simNote').textContent}`:'');
window.open('https://wa.me/'+CONFIG.whatsapp+'?text='+encodeURIComponent(msg),'_blank')};go(0);

/* Revelação ao rolar (só nos blocos de seção) */
const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&(e.target.classList.add('in'),io.unobserve(e.target))),{threshold:.15});
$$('.wrap>h2,.grid3,.sim,.gallery,.form').forEach(el=>{el.classList.add('rv');io.observe(el)});
