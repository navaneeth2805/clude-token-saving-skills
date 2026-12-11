const $ = (s) => document.querySelector(s);
let allSkills = [], filtered = [], page = 1, pageSize = 12, selected = null;
const icons = ["✳","⌘","◈","⚙","▦","⬡","⌁","◇","◎","✦","▣","◉","⌬","⎈","⟡","△","◌","↗","▤","◫","✧"];
const pretty = s => s.split("-").map(x=>x.charAt(0).toUpperCase()+x.slice(1)).join(" ");
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}
async function init(){
  const res=await fetch("assets/catalog.json"); allSkills=await res.json();
  $("#statSkills").textContent=allSkills.length;
  const cats=[...new Set(allSkills.map(x=>x.category))].sort();
  $("#statCategories").textContent=cats.length;
  cats.forEach((c,i)=>{
    const opt=document.createElement("option");opt.value=c;opt.textContent=pretty(c);$("#categoryFilter").append(opt);
    const card=document.createElement("article");card.className="category-card";card.innerHTML=`<div class="cat-icon">${icons[i%icons.length]}</div><strong>${pretty(c)}</strong><small>${allSkills.filter(s=>s.category===c).length} specialized skills</small>`;
    card.addEventListener("click",()=>{ $("#categoryFilter").value=c; applyFilters(); location.hash="explore";});$("#categoryGrid").append(card);
    const bundle=document.createElement("article");bundle.className="bundle-card";bundle.innerHTML=`<div><strong>${pretty(c)}</strong><small>${allSkills.filter(s=>s.category===c).length} skills · ZIP bundle</small></div><a href="categories/${c}.zip" download>↓ Download</a>`;$("#bundleGrid").append(bundle);
  });
  applyFilters();
}
function applyFilters(){
 const q=$("#searchInput").value.trim().toLowerCase(), c=$("#categoryFilter").value, sort=$("#sortFilter").value;
 filtered=allSkills.filter(s=>(!c||s.category===c)&&(!q||s.name.includes(q)||s.title.toLowerCase().includes(q)||s.description.toLowerCase().includes(q)));
 filtered.sort((a,b)=>sort==="za"?b.title.localeCompare(a.title):a.title.localeCompare(b.title));page=1;render();
}
function render(){
 const grid=$("#skillGrid");grid.innerHTML="";
 const pages=Math.max(1,Math.ceil(filtered.length/pageSize));if(page>pages)page=pages;
 const start=(page-1)*pageSize, rows=filtered.slice(start,start+pageSize);
 $("#resultCount").textContent=`Showing ${filtered.length?start+1:0}–${Math.min(start+pageSize,filtered.length)} of ${filtered.length} skills`;
 $("#pageInfo").textContent=`Page ${page} of ${pages}`;$("#prevPage").disabled=page===1;$("#nextPage").disabled=page===pages;
 if(!rows.length){grid.innerHTML='<div class="empty">No skills found. Try another search or clear the filters.</div>';return;}
 rows.forEach(s=>{
   const card=document.createElement("article");card.className="skill-card";
   const top=document.createElement("div");top.className="skill-top";
   const tag=document.createElement("span");tag.className="tag";tag.textContent=pretty(s.category);top.append(tag);
   const code=document.createElement("span");code.style.cssText="font-size:10px;color:#7f8a9d";code.textContent="SKILL";
   top.append(code);
   const h=document.createElement("h3");h.textContent=s.title;
   const p=document.createElement("p");p.textContent=s.description;
   const actions=document.createElement("div");actions.className="card-actions";
   const preview=document.createElement("button");preview.className="preview-btn";preview.textContent="Preview";preview.addEventListener("click",()=>openSkill(s));
   const dl=document.createElement("a");dl.className="download-btn";dl.href=s.skillZipUrl;dl.download=s.name+".zip";dl.textContent="↓ Download ZIP";
   actions.append(preview,dl);card.append(top,h,p,actions);grid.append(card);
 });
}
async function openSkill(s){
 selected=s;$("#modalCategory").textContent=pretty(s.category);$("#modalTitle").textContent=s.title;$("#modalDescription").textContent=s.description;
 $("#downloadSkill").href=s.skillZipUrl;$("#downloadSkill").download=s.name+".zip";$("#modalPreview").textContent="Loading preview...";
 $("#modal").classList.add("open");$("#modal").setAttribute("aria-hidden","false");
 try{const r=await fetch(s.skillUrl);$("#modalPreview").textContent=(await r.text()).slice(0,8000);}catch(e){$("#modalPreview").textContent="Preview unavailable. Use the download link to open the complete skill file."}
}
function closeModal(){$("#modal").classList.remove("open");$("#modal").setAttribute("aria-hidden","true")}
$("#searchInput").addEventListener("input",applyFilters);$("#categoryFilter").addEventListener("change",applyFilters);$("#sortFilter").addEventListener("change",applyFilters);
$("#clearFilters").addEventListener("click",()=>{$("#searchInput").value="";$("#categoryFilter").value="";$("#sortFilter").value="az";applyFilters()});
$("#prevPage").addEventListener("click",()=>{if(page>1){page--;render();}});
$("#nextPage").addEventListener("click",()=>{if(page<Math.ceil(filtered.length/pageSize)){page++;render();}});
$("#heroSearchBtn").addEventListener("click",()=>{$("#searchInput").value=$("#heroSearch").value;applyFilters();location.hash="explore";});
$("#heroSearch").addEventListener("keydown",e=>{if(e.key==="Enter")$("#heroSearchBtn").click()});
$("#modalClose").addEventListener("click",closeModal);$(".modal-backdrop").addEventListener("click",closeModal);
$("#copySkill").addEventListener("click",async()=>{if(!selected)return;try{await navigator.clipboard.writeText(selected.name);toast("Skill name copied");}catch(e){toast("Copy unavailable in this browser")}});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="/"&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#searchInput").focus()}});
$(".menu-toggle").addEventListener("click",()=> $("nav").classList.toggle("open"));
init().catch(e=>{console.error(e);$("#skillGrid").innerHTML='<div class="empty">Could not load the skill catalog. Please refresh the page.</div>'});
