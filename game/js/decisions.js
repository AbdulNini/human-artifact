import {DECISIONS,PROJECTS} from "./data.js";
import {addHistory,startProject} from "./simulation.js";
import {clamp,nonnegative} from "./state.js";
export function nextDecision(s){
 if(s.ended||s.yearsSinceDecision<5)return null;
 return DECISIONS.find(d=>!s.resolved.includes(d.id)&&s.year>=d.at&&d.requires(s))??null;
}
export function choiceAvailable(s,choice){
 if(!choice.project)return true;
 const p=PROJECTS[choice.project];
 return !!p&&!s.projects.some(x=>x.key===choice.project)&&s.materials>=p.cost;
}
export function resolveDecision(s,event,choiceIndex){
 const choice=event.choices[choiceIndex];
 if(!choice||!choiceAvailable(s,choice))return false;
 if(choice.project&&!startProject(s,choice.project))return false;
 s.resolved.push(event.id);s.decisionCount++;s.yearsSinceDecision=0;s.yearsSinceEvent=0;
 for(const [k,v] of Object.entries(choice.effects??{})){
  if(!(k in s))continue;
  if(["food","materials","knowledge"].includes(k))s[k]=nonnegative(s[k]+v);
  else s[k]=clamp(s[k]+v,0,100);
 }
 if(choice.set)Object.assign(s,choice.set);
 if(choice.focus){const k=choice.focus==="food"?"foodFocus":choice.focus==="learning"?"learningFocus":"governanceFocus";s.choices[k]++;}
 addHistory(s,choice.result);return true;
}
