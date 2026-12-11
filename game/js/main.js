import {initialState,load,save,formatYear,eraName,clamp,formatNumber} from "./state.js";
import {TECHS} from "./data.js";
import {tick,addHistory,availableTech,startResearch,researchCapacity,carryingCapacity} from "./simulation.js";
import {nextDecision,resolveDecision,canResolveDecision} from "./decisions.js";
import {drawWorld} from "./world.js";
let state=load()??initialState(),current=null;
const $=id=>document.getElementById(id);
function render(){
  $("year").textContent=formatYear(state.year);
  $("era").textContent=eraName(state.year,state);
  $("population").textContent=formatNumber(state.population);
  $("food").textContent=formatNumber(state.food);
  $("materials").textContent=formatNumber(state.materials);
  $("knowledge").textContent=formatNumber(state.knowledge);
  $("stability").textContent=Math.round(state.stability);
  $("environment").textContent=Math.round(state.environment);
  const capacity=state.carryingCapacity=carryingCapacity(state);
  const pressure=Math.round(state.population/capacity*100);
  $("pop-trend").textContent=`${pressure}% of current carrying capacity`;
  $("food-trend").textContent=state.foodRatio<.9?"Production below consumption":state.foodRatio>1.08?"Surplus production":"Production near demand";
  $("environment-trend").textContent=state.environment<30?"Degraded ecosystem":state.environment<60?"Ecosystem under pressure":state.ecologyTrend>0?"Recovering ecosystem":"Relatively healthy ecosystem";
  const progress=Math.log10(1+Math.max(0,state.year+10000))/Math.log10(1+1_000_000)*100;
  $("timeline-progress").style.width=`${clamp(progress,0,100)}%`;
  $("settlement-name").textContent=state.machineTakeover?"Machine-led Civilization":state.year< -4000?"The River Settlement":state.year<0?"River Valley Society":state.year<1800?"The Growing City":state.ai?"Post-human Civilization":"Human Civilization";
  const caption=state.machineTakeover?"Autonomous machine systems now operate critical infrastructure and shape the built environment.":state.environment<25?"The surrounding ecosystem is severely degraded. Habitat restoration and resource management are urgent.":state.tech.includes("computing")?"Dense urban development, transport, industry, and information infrastructure now shape the region.":state.tech.includes("steam")?"Workshops and factories have altered the settlement and its surrounding landscape.":state.tech.includes("writing")?"Permanent buildings and civic structures surround a growing urban center.":state.agriculture?"Fields and permanent homes have replaced much of the seasonal camp.":"A small community lives beside a river, surrounded by woodland and open land.";
  $("world-caption").textContent=caption;
  const world=drawWorld($("world"),state);
  $("building-count").textContent=`${world.homes} homes · ${state.tech.length} established technologies`;
  const rate=researchCapacity(state);
  $("research-rate").textContent=rate<.5?"Limited":rate<1.2?"Developing":rate<2.5?"Established":"Advanced";
  $("research-progress").style.width=`${clamp(state.knowledge/3,0,100)}%`;
  $("research-note").textContent=`Research capacity ${rate.toFixed(2)} · Knowledge grows with population, learning, and institutions.`;
  renderDecision();renderProjects();renderTech();renderHistory();save(state);
  $("save-status").textContent="Autosaved";
}
function renderDecision(){
  current=nextDecision(state);
  const wrap=$("choices");wrap.innerHTML="";
  document.querySelectorAll("[data-years]").forEach(button=>button.disabled=!!current||state.ended);
  if(!current){
    $("decision-title").textContent=state.ended?"Civilization ended":"No decision required";
    $("decision-tag").textContent=state.ended?"CLOSED":"DEVELOPMENT PERIOD";
    $("decision-description").textContent=state.ended?"The simulation has reached its end. Review the historical record.":"There is no immediate decision waiting. Time will pause automatically when a historical turning point or a new social, ecological, or technological challenge requires your response.";
    return;
  }
  $("decision-title").textContent=current.title;
  $("decision-tag").textContent="DECISION REQUIRED";
  $("decision-description").textContent=current.desc+" Time is paused until you choose a response.";
  current.choices.forEach((ch,i)=>{
    const b=document.createElement("button");b.className="choice";
    const affordable=canResolveDecision(state,current,i);
    b.disabled=!affordable;
    const note=affordable?"": "Not enough materials for this option.";
    b.innerHTML=`<strong>${ch.title}</strong><span>${ch.detail}</span>${note?`<small class="choice-warning">${note}</small>`:""}`;
    b.addEventListener("click",()=>{
      if(!resolveDecision(state,current,i))return;
      $("decision-feedback").hidden=false;
      $("decision-feedback").textContent=ch.result;
      render();
    });
    wrap.appendChild(b);
  });
}
function renderProjects(){$("project-count").textContent=`${state.projects.length} active`;const el=$("projects");el.innerHTML="";if(!state.projects.length){el.innerHTML='<p class="empty">No major projects underway. Your community is relying on existing knowledge and skills.</p>';return;}state.projects.forEach(p=>{const node=document.createElement("div");node.className="project";const pct=Math.min(100,p.progress/p.duration*100);node.innerHTML=`<div class="project-top"><strong>${p.name}</strong><span>${Math.floor(pct)}%</span></div><p>${p.desc} · ${Math.max(0,Math.ceil(p.duration-p.progress))} work units remaining</p><div class="progress"><span style="width:${pct}%"></span></div>`;el.appendChild(node);});}
function renderTech(){const el=$("technologies");el.innerHTML="";const known=TECHS.filter(t=>state.tech.includes(t.id));const next=availableTech(state).slice(0,3);known.slice(-5).reverse().forEach(t=>{const row=document.createElement("div");row.className="tech";row.innerHTML=`<div><strong>${t.name}</strong><small>${t.desc}</small></div><span class="tech-status done">ESTABLISHED</span>`;el.appendChild(row);});next.forEach(t=>{const row=document.createElement("div");row.className="tech";const can=state.knowledge>=t.cost;row.innerHTML=`<div><strong>${t.name}</strong><small>${t.desc} Research cost: ${t.cost}</small></div>`;const b=document.createElement("button");b.className="tech-status";b.textContent=can?"BEGIN":"LOCKED";b.disabled=!can;b.style.border="0";b.style.background="transparent";b.style.cursor=can?"pointer":"default";b.addEventListener("click",()=>{if(startResearch(state,t.id)){addHistory(state,`Research project launched: ${t.name}.`);render();}});row.appendChild(b);el.appendChild(row);});if(!known.length&&!next.length)el.innerHTML='<p class="empty">No new research is currently available.</p>';}
function renderHistory(){$("history").innerHTML="";state.history.slice(0,12).forEach(item=>{const row=document.createElement("div");row.className="history-item";const time=document.createElement("time");time.textContent=formatYear(item.year);const p=document.createElement("p");p.textContent=item.text;row.append(time,p);$("history").appendChild(row);});}
function advance(n){
  if(state.ended)return;
  if(nextDecision(state)){
    $("decision-feedback").hidden=false;
    $("decision-feedback").textContent="Choose one of the available responses before advancing time.";
    return;
  }
  $("decision-feedback").hidden=true;
  const advanced=tick(state,n);
  if(advanced>0)addHistory(state,`${advanced.toLocaleString()} ${advanced===1?"year":"years"} pass. The civilization continues to change.`);
  if(advanced<n&&!state.ended)addHistory(state,"Time paused because a new decision requires your attention.");
  if(state.ended){$("ending").hidden=false;$("ending-title").textContent="The civilization has come to an end";$("ending-text").textContent=state.endingText;}
  render();
}
document.querySelectorAll("[data-years]").forEach(b=>b.addEventListener("click",()=>{
  if(b.disabled)return;
  document.querySelectorAll("[data-years]").forEach(x=>x.classList.remove("selected"));
  b.classList.add("selected");advance(Number(b.dataset.years));
}));
function restart(){if(!confirm("Start a new civilization? Your current local save will be replaced."))return;state=initialState();$("ending").hidden=true;render();}
$("restart").addEventListener("click",restart);$("new-after-ending").addEventListener("click",restart);$("continue-after-ending").addEventListener("click",()=>$("ending").hidden=true);
window.addEventListener("resize",()=>drawWorld($("world"),state));render();
