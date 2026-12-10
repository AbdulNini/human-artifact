import {clamp,nonnegative} from "./state.js";
import {TECHS,PROJECTS} from "./data.js";
export function addHistory(s,text){s.history.unshift({year:s.year,text});s.history=s.history.slice(0,60);}
export function has(s,id){return s.tech.includes(id);}
export function researchCapacity(s){
 let rate=0.18+Math.sqrt(Math.max(0,s.knowledge))*.035;
 if(has(s,"advanced_tracking"))rate+=0.12;
 if(has(s,"writing"))rate+=0.22;
 if(has(s,"institutions"))rate+=0.28;
 if(has(s,"scientific_method"))rate+=0.55;
 if(has(s,"computing"))rate+=0.8;
 return rate;
}
function historicalWindow(id){
 const w={advanced_tracking:-9000,agriculture:-9000,pottery:-7000,irrigation:-5000,writing:-3500,metallurgy:-3500,iron:-1500,institutions:-500,mathematics:-500,printing:1300,scientific_method:1500,steam:1700,electricity:1850,combustion:1870,computing:1930,internet:1960,biotech:1970,ai:2000,robotics:2020,fusion:2030,spaceflight:1950,machine_society:2100};
 return w[id]??-10000;
}
export function availableTech(s){
 return TECHS.filter(t=>!has(s,t.id)&&t.requires.every(r=>has(s,r))&&s.knowledge>=t.cost&&s.year>=historicalWindow(t.id));
}
export function startResearch(s,id){
 const t=TECHS.find(x=>x.id===id);
 if(!t||!availableTech(s).some(x=>x.id===id)||s.projects.some(p=>p.tech===id))return false;
 s.knowledge=nonnegative(s.knowledge-t.cost);
 s.projects.push({id:s.nextProjectId++,name:t.name,desc:t.desc,tech:id,progress:0,duration:Math.max(1,t.years),kind:"research"});
 addHistory(s,`Research begins: ${t.name}.`);
 return true;
}
export function startProject(s,key){
 const p=PROJECTS[key];
 if(!p||s.projects.some(x=>x.key===key)||s.materials<p.cost)return false;
 s.materials=nonnegative(s.materials-p.cost);
 s.projects.push({id:s.nextProjectId++,key,name:p.name,desc:p.desc,tech:p.tech,progress:0,duration:p.duration,kind:"project"});
 return true;
}
function completeProject(s,p){
 if(p.tech&&!has(s,p.tech)){
  s.tech.push(p.tech);const t=TECHS.find(x=>x.id===p.tech);
  addHistory(s,`${t?.name??p.name} has been established.`);
  if(p.tech==="agriculture")s.agriculture=true;
  if(p.tech==="writing")s.writing=true;
  if(p.tech==="metallurgy"||p.tech==="iron")s.metallurgy=true;
  if(p.tech==="scientific_method")s.science=true;
  if(p.tech==="steam")s.industry=true;
  if(p.tech==="electricity")s.electricity=true;
  if(p.tech==="computing")s.computing=true;
  if(p.tech==="ai")s.ai=true;
  if(p.tech==="spaceflight")s.spaceflight=true;
  if(p.tech==="machine_society")s.machineAgency=Math.max(s.machineAgency,65);
 } else addHistory(s,`${p.name} is complete.`);
 if(p.key==="shelters")s.settlement=true;
}
function carryingCapacity(s){
 let cap=s.primitivePath&&!has(s,"agriculture")?150+Math.max(0,s.environment-50)*2:500;
 if(has(s,"agriculture"))cap+=2500;
 if(has(s,"irrigation"))cap+=3000;
 if(has(s,"institutions"))cap+=1500;
 if(has(s,"biotech"))cap+=5000;
 if(has(s,"fusion"))cap+=10000;
 if(s.machineDominance)cap+=5000;
 return cap*Math.max(.2,s.environment/100);
}
function annualEconomy(s){
 const pop=Math.max(1,s.population);
 const forager=s.primitivePath&&!has(s,"agriculture");
 const farming=has(s,"agriculture");
 let perPersonProduction=forager ? 0.032 : farming ? 0.052 : 0.036;
 if(has(s,"advanced_tracking"))perPersonProduction+=.008;
 if(has(s,"irrigation"))perPersonProduction+=.012;
 if(has(s,"pottery"))perPersonProduction+=.004;
 if(s.choices.foodFocus)perPersonProduction+=Math.min(.012,s.choices.foodFocus*.001);
 if(s.machineDominance)perPersonProduction+=.018;
 // Multi-decade climate stress creates real but recoverable harvest risk.
 const climatePhase=((s.year+10000)%220+220)%220;
 const drought=climatePhase>=170&&climatePhase<200;
 let harvestFactor=1;
 if(drought){
  harvestFactor=forager?(has(s,"advanced_tracking") ? 0.28 : 0.12):(has(s,"irrigation") ? 0.52 : 0.22);
 }
 const ecologicalYield=0.65+s.environment*.0035;
 const production=pop*perPersonProduction*harvestFactor*ecologicalYield;
 const consumption=pop*.025;
 const spoilage=s.food*.012; // Stored food naturally spoils; reserves are not capped at an arbitrary number.
 s.foodProduction=production;s.foodConsumption=consumption;
 s.food=nonnegative(s.food+production-consumption-spoilage);
 s.climateStress=drought;
 let matRate=forager?pop*.0015+.08:pop*.0025+.12;
 if(farming)matRate+=pop*.0015;
 if(has(s,"metallurgy"))matRate+=pop*.0015+.2;
 if(has(s,"steam"))matRate+=pop*.004+.6;
 if(has(s,"computing"))matRate+=.7;
 if(s.choices.tradeFocus)matRate+=.08*s.choices.tradeFocus;
 s.materialProduction=matRate;
 s.materials=nonnegative(s.materials+matRate);
 const bufferYears=s.food/Math.max(1,consumption);
 const surplus=production-consumption;
 if(surplus>=0)s.foodShortageYears=0;else s.foodShortageYears++;
 if(bufferYears>2)s.prosperityYears++;else s.prosperityYears=0;
 // Population grows only when food is secure, and is limited by local carrying capacity.
 const cap=carryingCapacity(s);
 if(bufferYears>1.5&&s.stability>25&&s.population<cap){
  const rate=forager?.00012:farming?.00048:.0002;
  s.population=Math.min(cap,s.population+s.population*rate*(1-s.population/cap));
 }else if(bufferYears<.35){
  const loss=Math.min(.003,Math.max(.00015,(.35-bufferYears)*.002));
  s.population=Math.max(1,s.population*(1-loss));
 }
 return {bufferYears,surplus,forager};
}
function annualSociety(s,econ){
 const {bufferYears,forager}=econ;
 let change=0;
 if(bufferYears>3)change+=.018;
 else if(bufferYears>1)change+=.008;
 else if(bufferYears>.35)change-=.012;
 else if(s.food>0)change-=.045;
 else change-=.12;
 if(s.foodShortageYears>10)change-=.025;
 if(s.foodShortageYears>40)change-=.04;
 if(has(s,"institutions"))change+=.012;
 if(has(s,"writing"))change+=.003;
 if(has(s,"advanced_tracking")&&forager)change+=.012;
 if(s.choices.governanceFocus)change+=Math.min(.015,s.choices.governanceFocus*.001);
 if(s.stability<45&&bufferYears>2)change+=.025;
 if(s.stability>85&&bufferYears>2)change-=.002;
 if(s.machineDominance&&s.humanControl<25)change-=.01;
 s.stability=clamp(s.stability+change,0,100);
 let environmentalChange=0;
 if(forager)environmentalChange+=.006;
 if(has(s,"agriculture"))environmentalChange-=.002;
 if(has(s,"steam"))environmentalChange-=.012;
 if(has(s,"combustion"))environmentalChange-=.004;
 if(has(s,"fusion"))environmentalChange+=.012;
 if(s.choices.ecologicalFocus)environmentalChange+=Math.min(.018,s.choices.ecologicalFocus*.0015);
 if(s.machineDominance&&has(s,"fusion"))environmentalChange+=.006;
 s.environment=clamp(s.environment+environmentalChange,0,100);
}
function annualProjects(s){
 for(const p of s.projects){
  const capacity=researchCapacity(s);
  if(p.kind==="research")p.progress+=1+capacity*.35;
  else p.progress+=1;
 }
 const done=s.projects.filter(p=>p.progress>=p.duration);
 for(const p of done)completeProject(s,p);
 s.projects=s.projects.filter(p=>p.progress<p.duration);
}
function futureDynamics(s){
 if(has(s,"ai")&&s.machineAgency>0){
  const autonomous=has(s,"robotics") ? 0.035 : 0.008;
  s.machineAgency=clamp(s.machineAgency+autonomous,0,100);
 }
 if(has(s,"machine_society")&&s.machineAgency<65)s.machineAgency=65;
 if(s.machineAgency>=85&&s.humanControl<30&&!s.machineDominance){
  s.machineDominance=true;s.machineTakeoverYear=s.year;
  addHistory(s,"MACHINE TRANSITION: autonomous institutions have taken control of critical infrastructure. The civilization enters a machine-led era.");
 }
 if(s.machineDominance){
  s.humanControl=clamp(s.humanControl-.02,0,100);
  s.stability=clamp(s.stability+.006,0,100);
 }
}
export function tick(s,years){
 for(let i=0;i<years&&!s.ended;i++){
  s.year++;s.yearsSinceDecision++;s.yearsSinceEvent++;
  const econ=annualEconomy(s);
  annualSociety(s,econ);
  s.knowledge+=researchCapacity(s)*.22+(s.choices.learningFocus ? 0.035 : 0);
  annualProjects(s);futureDynamics(s);
  if(s.environment<10&&s.stability<12)s.collapse++;else s.collapse=Math.max(0,s.collapse-1);
  // A sustainable forager society is not forced to collapse because it stays technologically simple.
  if(s.population<1.5){s.ended=true;s.endingText="The population fell below the level needed to sustain a community.";}
  else if(s.collapse>250){s.ended=true;s.endingText="Ecological damage and institutional breakdown prevented recovery. The remaining communities dispersed.";}
  const climatePhase=((s.year+10000)%220+220)%220;
  if(climatePhase===170)addHistory(s,"A prolonged drought begins. Harvests and wild food availability are sharply reduced.");
  if(climatePhase===200)addHistory(s,"The prolonged drought eases. Food systems can begin recovering.");
  if(s.year%10===0){
   if(econ.bufferYears<.5)addHistory(s,"Food stores are running low. The community needs to restore its food balance.");
   if(s.environment<25)addHistory(s,"The surrounding ecosystem is severely degraded.");
   if(s.machineDominance&&s.year===s.machineTakeoverYear)addHistory(s,"The machine-led transition is now established.");
  }
 }
}
