import {DECISIONS} from "./data.js";
import {addHistory,startProject} from "./simulation.js";
import {clamp} from "./state.js";
export function nextDecision(s){if(s.ended||s.yearsSinceDecision<5)return null;return DECISIONS.find(d=>!s.resolved.includes(d.id)&&s.year>=d.at&&d.requires(s))??null;}
export function resolveDecision(s,event,choiceIndex){const choice=event.choices[choiceIndex];if(!choice)return false;s.resolved.push(event.id);s.decisionCount++;s.yearsSinceDecision=0;s.yearsSinceEvent=0;for(const [k,v] of Object.entries(choice.effects??{})){if(k in s)s[k]=clamp(s[k]+v,0,k==="knowledge"?500:150);}if(choice.set)Object.assign(s,choice.set);if(choice.focus)s.choices[choice.focus==="food"?"foodFocus":"learningFocus"]++;if(choice.project)startProject(s,choice.project);addHistory(s,choice.result);return true;}
