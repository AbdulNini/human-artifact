import {initialState,load,save,formatYear,formatAmount,eraName,clamp} from "./state.js";
import {TECHS,DECISIONS} from "./data.js";
import {tick,addHistory,availableTech,startResearch,researchCapacity} from "./simulation.js";
import {nextDecision,resolveDecision,choiceAvailable} from "./decisions.js";
import {drawWorld} from "./world.js";
let state=load()??initialState(),current=null;
const $=id=>document.getElementById(id);
function render(){
 $("year").textContent=formatYear(state.year);$("era").textContent=eraName(state.year,state);
 $("population").textContent=formatAmount(state.population);$("food").textContent=formatAmount(state.food);
 $("materials").textContent=formatAmount(state.materials);$("knowledge").textContent=formatAmount(state.knowledge);
 $("stability").textContent=Math.round(state.stability);$("environment").textContent=Math.round(state.environment);
 $("pop-trend").textContent=state.primitivePath&&!state.agriculture?"Small mobile communities":state.population<500?"Growing settlement":state.population<100000?"Expanding population":"Large population";
 $("timeline-progress").style.width=`${clamp((state.year+10000)/12000*100,0,100)}%`;
 $("settlement-name").textContent=state.machineDominance?"Machine Civilization":state.primitivePath&&!state.agriculture?"Seasonal Community":state.year< -4000?"The River Settlement":state.year<0?"River Valley Society":state.year<1800?"The Growing City":"Human Civilization";
 const caption=state.machineDominance?"Autonomous systems coordinate the region. Human communities remain part of a machine-led civilization.":state.tech.includes("robotics")?"Robotic systems and autonomous infrastructure operate alongside dense urban development.":state.tech.includes("computing")?"Dense urban development, transport, industry, and information infrastructure shape the region.":state.tech.includes("steam")?"Workshops and factories have altered the settlement and its surrounding landscape.":state.tech.includes("writing")?"Permanent buildings and civic structures surround a growing urban center.":state.primitivePath&&!state.agriculture?"Seasonal camps follow wild food sources through a landscape maintained by ecological knowledge.":state.agriculture?"Fields and permanent homes shape the surrounding landscape.":"A small community lives beside a river, surrounded by woodland and open land.";
 $("world-caption").textContent=caption;
 const world=drawWorld($("world"),state);$("building-count").textContent=`${world.homes} homes · ${state.tech.length} technologies`;
 const rate=researchCapacity(state);$("research-rate").textContent=rate<.5?"Limited":rate<1.2?"Developing":rate<2.5?"Established":"Advanced";
 $("research-progress").style.width=`${clamp(state.knowledge/3,0,100)}%`;
 $("research-note").textContent=`Research capacity ${rate.toFixed(2)} · No fixed resource ceiling.`;
 $("food-flow").textContent=`${formatAmount(state.foodProduction)} produced · ${formatAmount(state.foodConsumption)} consumed per year${state.climateStress?" · drought":""}`;
 $("materials-flow").textContent=`+${formatAmount(state.materialProduction)} materials per year`;
 $("machine-status").textContent=state.machineDominance?"Machine-led civilization":`Machine agency ${Math.round(state.machineAgency)}% · Human control ${Math.round(state.humanControl)}%`;
 renderDecision();renderProjects();renderTech();renderHistory();save(state);
 $("save-status").textContent="Autosaved";
}
function renderDecision(){
 current=nextDecision(state);const wrap=$("choices");wrap.innerHTML="";
 if(!current){
  $("decision-title").textContent=state.ended?"Civilization ended":"No major decision";
  $("decision-tag").textContent=state.ended?"CLOSED":"QUIET PERIOD";
  $("decision-description").textContent=state.ended?"The simulation has reached its end. Review the historical record.":"Quiet periods are intentional. Advance time to let the society develop. New decisions appear when historical conditions and prerequisites are met.";
  return;
 }
 $("decision-title").textContent=current.title;$("decision-tag").textContent=current.tag;$("decision-description").textContent=current.desc;
 current.choices.forEach((ch,i)=>{
  const b=document.createElement("button");b.className="choice";
  const possible=choiceAvailable(state,ch);
  b.disabled=!possible;
  b.innerHTML=`<strong>${ch.title}</strong><span>${ch.detail}</span>${!possible?'<small>Requires more materials or an available project slot.</small>':''}`;
  b.addEventListener("click",()=>{if(resolveDecision(state,current,i)){ $("decision-feedback").hidden=false;$("decision-feedback").textContent=ch.result;render();}});
  wrap.appendChild(b);
 });
}
function renderProjects(){
 $("project-count").textContent=`${state.projects.length} active`;$("projects").innerHTML="";
 if(!state.projects.length){$("projects").innerHTML='<p class="empty">No major projects underway.</p>';return;}
 state.projects.forEach(p=>{const node=document.createElement("div");node.className="project";const pct=Math.min(100,p.progress/p.duration*100);
 node.innerHTML=`<div class="project-top"><strong>${p.name}</strong><span>${Math.floor(pct)}%</span></div><p>${p.desc} · ${Math.max(0,Math.ceil(p.duration-p.progress))} years remaining</p><div class="progress"><span style="width:${pct}%"></span></div>`;$("projects").appendChild(node);});
}
function renderTech(){
 const el=$("technologies");el.innerHTML="";
 const known=TECHS.filter(t=>state.tech.includes(t.id));
 const next=availableTech(state).slice(0,4);
 known.slice(-5).reverse().forEach(t=>{const row=document.createElement("div");row.className="tech";row.innerHTML=`<div><strong>${t.name}</strong><small>${t.desc}</small></div><span class="tech-status done">ESTABLISHED</span>`;el.appendChild(row);});
 next.forEach(t=>{const row=document.createElement("div");row.className="tech";row.innerHTML=`<div><strong>${t.name}</strong><small>${t.desc} Research cost: ${t.cost}</small></div>`;
 const b=document.createElement("button");b.className="tech-status";b.textContent="BEGIN";b.addEventListener("click",()=>{if(startResearch(state,t.id)){addHistory(state,`Research project launched: ${t.name}.`);render();}});row.appendChild(b);el.appendChild(row);});
 if(!known.length&&!next.length)el.innerHTML='<p class="empty">No new research is currently available.</p>';
}
function renderHistory(){
 $("history").innerHTML="";
 state.history.slice(0,14).forEach(item=>{const row=document.createElement("div");row.className="history-item";const time=document.createElement("time");time.textContent=formatYear(item.year);const p=document.createElement("p");p.textContent=item.text;row.append(time,p);$("history").appendChild(row);});
}
function advance(n){
 if(state.ended)return;tick(state,n);
 addHistory(state,`${n.toLocaleString()} ${n===1?"year":"years"} pass. The civilization continues to change.`);
 if(state.ended){$("ending").hidden=false;$("ending-title").textContent="The civilization has come to an end";$("ending-text").textContent=state.endingText;}
 render();
}
document.querySelectorAll("[data-years]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-years]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");advance(Number(b.dataset.years));
}));
function restart(){if(!confirm("Start a new civilization? Your current local save will be replaced."))return;state=initialState();$("ending").hidden=true;render();}
$("restart").addEventListener("click",restart);$("new-after-ending").addEventListener("click",restart);$("continue-after-ending").addEventListener("click",()=>$("ending").hidden=true);
window.addEventListener("resize",()=>drawWorld($("world"),state));render();
