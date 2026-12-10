export const SAVE_KEY = "humanity-simulator-v4";
export const initialState = () => ({
  year:-10000, population:32, food:120, materials:90, knowledge:12,
  stability:68, environment:94, foodProduction:0, foodConsumption:0, climateStress:false,
  materialProduction:0, foodShortageYears:0, prosperityYears:0,
  settlement:true, agriculture:false, writing:false, metallurgy:false,
  science:false, industry:false, electricity:false, computing:false,
  ai:false, spaceflight:false, machineAgency:0, humanControl:100,
  machineDominance:false, machineTakeoverYear:null, primitivePath:false,
  tech:["stone_tools","fire"], resolved:[], projects:[],
  history:[{year:-10000,text:"A small group establishes a seasonal camp beside a reliable source of fresh water."}],
  decisionCount:0, yearsSinceDecision:5, yearsSinceEvent:0, collapse:0,
  ended:false, endingText:"", nextProjectId:1,
  choices:{foodFocus:0,learningFocus:0,tradeFocus:0,ecologicalFocus:0,governanceFocus:0},
  worldSeed:8147
});
export const clamp=(n,min=0,max=100)=>Math.max(min,Math.min(max,n));
export const nonnegative=n=>Math.max(0,Number.isFinite(n)?n:0);
export function formatYear(y){if(y<0)return `${Math.abs(y).toLocaleString()} BCE`;if(y===0)return "1 BCE";return `${y.toLocaleString()} CE`;}
export function formatAmount(n){if(!Number.isFinite(n))return "∞";if(Math.abs(n)>=1e9)return (n/1e9).toFixed(2)+"B";if(Math.abs(n)>=1e6)return (n/1e6).toFixed(2)+"M";if(Math.abs(n)>=1e4)return (n/1e3).toFixed(1)+"K";return Math.floor(n).toLocaleString();}
export function eraName(y,s){
 if(s.machineDominance)return "Machine-led civilization";
 if(s.primitivePath&&!s.agriculture)return y<0?"Long hunter-gatherer age":"Continuing hunter-gatherer societies";
 if(y< -8000)return "Early human settlement";if(y< -4000)return "Neolithic communities";
 if(y< -1000)return "Early agricultural societies";if(y<500)return "Ancient civilizations";
 if(y<1450)return "Medieval world";if(y<1750)return "Renaissance and early science";
 if(y<1900)return "Industrial transformation";if(y<2025)return "Modern world";
 if(y<2150)return "Early automation";if(y<2400)return "Advanced machine age";
 return s.spaceflight?"Interplanetary and beyond":"Uncertain future";
}
export function save(s){try{localStorage.setItem(SAVE_KEY,JSON.stringify(s));return true}catch{return false}}
export function load(){try{const v=JSON.parse(localStorage.getItem(SAVE_KEY));return v&&typeof v.year==="number"&&Array.isArray(v.tech)&&Array.isArray(v.resolved)&&v.food!==undefined?v:null}catch{return null}}
