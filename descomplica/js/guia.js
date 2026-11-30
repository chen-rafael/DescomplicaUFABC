/* Página de guia: lê ?id= da URL e monta o conteúdo a partir de data.js */
const id=new URLSearchParams(location.search).get("id"),g=GUIAS.find(x=>x.id===id),c=g&&CATEGORIAS.find(x=>x.id===g.cat);
const fmt=d=>new Date(d+"T12:00").toLocaleDateString("pt-BR",{day:"2-digit",month:"long",year:"numeric"});
const el=document.getElementById("conteudo");
if(!g){document.title="Guia não encontrado";el.innerHTML=`<h1>Guia não encontrado</h1><p>Esse endereço não corresponde a nenhum guia. <a href="index.html#guias">Ver todos os guias</a></p>`}
else{document.title=g.titulo+" · DescomplicaUFABC";
el.innerHTML=`<nav class="crumbs" aria-label="Você está em"><a href="index.html">Início</a> / <a href="index.html#guias">Guias</a> / ${c.nome}</nav>
<span class="tag">${c.nome}</span><h1>${g.titulo}</h1><p class="intro">${g.intro}</p>${g.img?`<img class="capa" src="${g.img}" alt="Campus Santo André da UFABC" onerror="this.remove()">`:""}
<p class="crumbs">${g.tempo} min de leitura · Atualizado em ${fmt(g.atualizado)}</p>
${g.nota?`<p class="note"><strong>Status.</strong> ${g.nota}</p>`:""}
${g.secoes.map(s=>`<h2>${s.h}</h2>${(s.p||[]).map(t=>`<p>${t}</p>`).join("")}${s.e?`<ol>${s.e.map(i=>`<li><span>${i}</span></li>`).join("")}</ol>`:""}${s.t?`<table><thead><tr>${s.t[0].map(h=>`<th>${h}</th>`).join("")}</tr></thead><tbody>${s.t.slice(1).map(r=>`<tr>${r.map(x=>`<td>${x}</td>`).join("")}</tr>`).join("")}</tbody></table>`:""}${s.l?`<ul class="${s.c?"cols":""}">${s.l.map(i=>`<li>${i}</li>`).join("")}</ul>`:""}`).join("")}
<div class="src"><strong>Fontes oficiais</strong><ul>${g.links.map(([t,u])=>`<li><a href="${u}" target="_blank" rel="noopener">${t}</a></li>`).join("")}</ul></div>`;
document.getElementById("rel").innerHTML=`<h2 style="margin-bottom:20px">Continue lendo</h2><div class="guides">${g.rel.map(r=>GUIAS.find(x=>x.id===r)).map(x=>`<a class="g" href="guia.html?id=${x.id}"><span class="meta">${CATEGORIAS.find(k=>k.id===x.cat).nome}</span><h3>${x.titulo}</h3><p>${x.desc}</p><span class="meta">${x.tempo} min</span></a>`).join("")}</div>`}
const topBtn=document.getElementById("top");addEventListener("scroll",()=>topBtn.classList.toggle("show",scrollY>700),{passive:true});topBtn.onclick=()=>scrollTo({top:0});
const burger=document.querySelector(".burger"),menu=document.getElementById("menu");burger.onclick=()=>{burger.setAttribute("aria-expanded",menu.classList.toggle("open"))};
