/* Lógica da home. Lê os dados de data.js. */
const $=(s,r=document)=>r.querySelector(s), nome=id=>CATEGORIAS.find(c=>c.id===id).nome;
const svg=k=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICONES[k]}"/></svg>`;
const norm=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
let cat="todas",q="";
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
const reveal=()=>document.querySelectorAll(".rv:not(.in)").forEach(el=>io.observe(el));
function renderCats(){$("#cats").innerHTML=CATEGORIAS.map(c=>`<button class="cat rv ${cat===c.id?"on":""}" data-c="${c.id}" data-card aria-pressed="${cat===c.id}">${svg(c.id)}<h3>${c.nome}</h3><p>${c.desc}</p><em>${GUIAS.filter(g=>g.cat===c.id).length||"Em breve"}${GUIAS.some(g=>g.cat===c.id)?" guia(s)":""}</em></button>`).join("");
 $("#filtros").innerHTML=[{id:"todas",nome:"Todas"},...CATEGORIAS].map(c=>`<button class="chip ${cat===c.id?"on":""}" data-c="${c.id}">${c.nome}</button>`).join("");reveal()}
function renderGuias(){const t=norm(q);const r=GUIAS.filter(g=>(cat==="todas"||g.cat===cat)&&(!t||norm([g.titulo,g.desc,g.palavras,nome(g.cat)].join(" ")).includes(t)));
 $("#lista").innerHTML=r.length?r.map(g=>`<a class="g rv" href="guia.html?id=${g.id}"><span class="meta">${nome(g.cat)} ${g.destaque?`<span class="tag">${g.destaque}</span>`:""}</span><h3>${g.titulo}</h3><p>${g.desc}</p><span class="meta">${g.tempo} min de leitura</span></a>`).join(""):`<p class="empty">Nada encontrado para “${q}”. Tente outra palavra ou <a href="#guias" id="limpar">limpe os filtros</a>.</p>`;
 $("#limpar")?.addEventListener("click",e=>{e.preventDefault();q="";cat="todas";$("#busca").value="";atualiza()});reveal()}
function atualiza(){renderCats();renderGuias()}
document.addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(b){const card=b.hasAttribute("data-card");cat=card&&cat===b.dataset.c?"todas":b.dataset.c;atualiza();if(card)$("#guias").scrollIntoView({behavior:"smooth"})}
 const s=e.target.closest("[data-q]");if(s){q=s.dataset.q;$("#busca").value=q;atualiza();$("#guias").scrollIntoView({behavior:"smooth"})}});
$("#form").addEventListener("submit",e=>{e.preventDefault();q=$("#busca").value.trim();atualiza();$("#guias").scrollIntoView({behavior:"smooth"})});
$("#busca").addEventListener("input",e=>{q=e.target.value;renderGuias()});
$("#roteiro").innerHTML=ROTEIRO.map(([t,id])=>{const g=GUIAS.find(x=>x.id===id);return`<li class="rv"><a href="guia.html?id=${id}"><h3>${t}</h3><p>${g.desc}</p></a></li>`}).join("");
$("#faq").innerHTML=FAQ.map(([p,r,id])=>`<details><summary>${p}</summary><div>${r}${id?` <a href="guia.html?id=${id}">Ler o guia</a>`:` <a href="https://www.ufabc.edu.br" target="_blank" rel="noopener">ufabc.edu.br</a>`}</div></details>`).join("");
const burger=$(".burger"),menu=$("#menu");burger.addEventListener("click",()=>{burger.setAttribute("aria-expanded",menu.classList.toggle("open"))});
menu.addEventListener("click",e=>{if(e.target.matches("a")){menu.classList.remove("open");burger.setAttribute("aria-expanded",false)}});
const topBtn=$("#top");addEventListener("scroll",()=>topBtn.classList.toggle("show",scrollY>700),{passive:true});topBtn.addEventListener("click",()=>scrollTo({top:0}));
const bars=a=>{const mx=Math.max(...a.map(x=>x[1]));return a.map(([t,v])=>`<div class="bar-i"><span>${t}</span><div><i style="width:${v/mx*100}%"></i></div><b>${v}</b></div>`).join("")};
$("#pesq").innerHTML=`<div><h3>O que mais confunde</h3>${bars(PESQUISA.temas)}</div><div><h3>Formato preferido</h3>${bars(PESQUISA.formato)}</div>`;$("#pesq-n").textContent=PESQUISA.n+" respostas. "+PESQUISA.sobre;
atualiza();
