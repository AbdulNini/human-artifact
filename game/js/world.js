const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function hash(x,y,seed){let n=Math.imul(x+seed,374761393)+Math.imul(y+seed,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;}
function polygon(c,pts,fill,stroke){c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
function house(c,x,y,w,h,level){const wall=level>2?"#b8b4a5":level>1?"#b99b78":"#9d8063";c.fillStyle="#00000018";c.fillRect(x+3,y+h-2,w,h*.22);polygon(c,[[x,y+7],[x+w/2,y],[x+w,y+7],[x+w,y+h*.65],[x,y+h*.65]],wall,"#6e6555");polygon(c,[[x-3,y+8],[x+w/2,y-5],[x+w+3,y+8],[x+w/2,y+15]],level>1?"#776c5b":"#765744");c.fillStyle="#574b3e";c.fillRect(x+w*.42,y+h*.34,w*.16,h*.31);c.fillStyle="#d6c49a";c.fillRect(x+w*.13,y+h*.27,w*.16,h*.13);c.fillRect(x+w*.7,y+h*.27,w*.16,h*.13);}
function tree(c,x,y,r){c.fillStyle="#526c4e";c.beginPath();c.arc(x+2,y+4,r,0,Math.PI*2);c.fill();c.fillStyle="#718b5e";c.beginPath();c.arc(x,y,r*.85,0,Math.PI*2);c.fill();c.fillStyle="#8da16c";c.beginPath();c.arc(x-r*.25,y-r*.25,r*.4,0,Math.PI*2);c.fill();}
function building(c,x,y,kind,scale){if(kind==="farm"){c.fillStyle="#a9a36d";c.fillRect(x,y,scale*1.5,scale*.65);for(let i=0;i<4;i++){c.strokeStyle="#777e4d";c.beginPath();c.moveTo(x+i*scale*.35,y);c.lineTo(x+i*scale*.35,y+scale*.65);c.stroke();}}else if(kind==="civic"){c.fillStyle="#b6b6a5";c.fillRect(x,y,scale,scale*.75);polygon(c,[[x-3,y],[x+scale/2,y-scale*.35],[x+scale+3,y]],"#718b91");c.fillStyle="#e4e0cb";c.fillRect(x+scale*.4,y+scale*.25,scale*.2,scale*.5);}else if(kind==="factory"){c.fillStyle="#777c78";c.fillRect(x,y,scale*1.35,scale*.8);c.fillStyle="#595f5d";c.fillRect(x+scale*.85,y-scale*.7,scale*.18,scale*.7);c.fillRect(x+scale*.2,y-scale*.22,scale*.2,scale*.22);c.fillStyle="#d0b18b";c.fillRect(x+scale*.12,y+scale*.3,scale*.2,scale*.2);c.fillRect(x+scale*.48,y+scale*.3,scale*.2,scale*.2);}else if(kind==="tower"){c.fillStyle="#929c9a";c.fillRect(x,y,scale*.65,scale*1.4);for(let i=0;i<4;i++){c.fillStyle="#d5d0b4";c.fillRect(x+3,y+5+i*scale*.28,scale*.22,scale*.1);}}else if(kind==="server"){c.fillStyle="#596b70";c.fillRect(x,y,scale*1.1,scale*.85);for(let i=0;i<3;i++){c.fillStyle="#a5c5b1";c.fillRect(x+4,y+4+i*scale*.22,scale*.8,2);}}}
export function drawWorld(canvas,s){const rect=canvas.getBoundingClientRect(),dpr=Math.min(devicePixelRatio||1,2),w=Math.max(300,rect.width),h=Math.max(250,rect.height);canvas.width=w*dpr;canvas.height=h*dpr;const c=canvas.getContext("2d");c.scale(dpr,dpr);
const health=clamp(s.environment,0,100);
const g=c.createLinearGradient(0,0,0,h);
if(health<25){g.addColorStop(0,"#b6aa91");g.addColorStop(1,"#8f806c");}
else if(health<55){g.addColorStop(0,"#bdc0a0");g.addColorStop(1,"#9c9b79");}
else{g.addColorStop(0,"#c5d2b2");g.addColorStop(1,"#a5b993");}
c.fillStyle=g;c.fillRect(0,0,w,h);
for(let y=0;y<h;y+=24)for(let x=0;x<w;x+=24){const v=hash(x,y,s.worldSeed);c.fillStyle=v>.8?"#829c6d22":v<.15?"#e2d5a322":"#ffffff08";c.fillRect(x,y,24,24);}
const riverX=w*.77;c.fillStyle=health<25?"#777e78":health<50?"#829b94":"#779eaa";c.beginPath();c.moveTo(riverX-18,0);c.bezierCurveTo(riverX-65,h*.3,riverX+22,h*.55,riverX-32,h);c.lineTo(w,h);c.lineTo(w,0);c.closePath();c.fill();c.strokeStyle="#c1d7d0";c.lineWidth=3;c.stroke();
const level=s.tech.includes("computing")?5:s.tech.includes("steam")?4:s.tech.includes("writing")?3:s.tech.includes("agriculture")?2:1;
const carrying=s.carryingCapacity||Math.max(12000,s.population*2);
const density=s.population/carrying;
const treeDensity=Math.round(clamp(8+health*.34-density*12-(s.tech.includes("steam")?5:0),3,46));
for(let i=0;i<treeDensity;i++){
  const x=hash(i,2,s.worldSeed)*w*.67,y=hash(i,9,s.worldSeed)*h;
  if(hash(i,5,s.worldSeed)>.12)tree(c,x,y,7+hash(i,3,s.worldSeed)*8);
}
if(health<35){
  c.fillStyle="#786b5730";
  for(let i=0;i<14;i++){const x=hash(i,31,s.worldSeed)*w*.68,y=hash(i,32,s.worldSeed)*h;c.beginPath();c.ellipse(x,y,12+hash(i,33,s.worldSeed)*18,5+hash(i,34,s.worldSeed)*8,0,0,Math.PI*2);c.fill();}
}
const cx=w*.43,cy=h*.55;const roads=level>=2; if(roads){c.strokeStyle="#c2b89d";c.lineWidth=level>=4?13:8;c.beginPath();c.moveTo(cx-160,cy+65);c.lineTo(cx+190,cy-30);c.moveTo(cx-80,cy-140);c.lineTo(cx+40,cy+160);c.stroke();c.strokeStyle="#e4dcc6";c.lineWidth=1;c.stroke();}
if(s.agriculture||s.tech.includes("agriculture")){for(let i=0;i<3;i++)building(c,cx-180+i*58,cy+75+i*5,"farm",32);}
let homes=Math.min(26,Math.max(2,Math.floor(Math.log10(Math.max(10,s.population))*4)));for(let i=0;i<homes;i++){let x=cx-110+(i%6)*43+(Math.floor(i/6)%2)*13,y=cy-90+Math.floor(i/6)*43;if(hash(i,20,s.worldSeed)>.12)house(c,x,y,26,28,level);}
if(level>=3){building(c,cx+80,cy-90,"civic",35);building(c,cx+135,cy+25,"civic",30);}
if(level>=4){for(let i=0;i<4;i++)building(c,cx-180+i*57,cy-145,"factory",32);}
if(level>=5){for(let i=0;i<5;i++)building(c,cx+20+i*39,cy-160+(i%2)*35,"tower",27);building(c,cx+135,cy+85,"server",37);}
if(s.tech.includes("robotics")||s.tech.includes("machine_society")){for(let i=0;i<(s.machineTakeover?9:3);i++){c.strokeStyle="#d9e4d8";c.lineWidth=3;c.beginPath();c.moveTo(cx+190+i*13,cy+70);c.lineTo(cx+190+i*13,cy+43);c.lineTo(cx+184+i*13,cy+34);c.stroke();c.fillStyle="#506e70";c.fillRect(cx+185+i*13,cy+30,10,8);}}
c.fillStyle="#243b2d";c.font="11px DM Mono, monospace";c.fillText(s.machineTakeover?"MACHINE-LED REGION":s.tech.includes("computing")?"METROPOLITAN REGION":s.tech.includes("writing")?"GROWING CITY":s.agriculture?"SETTLED AGRICULTURAL COMMUNITY":"RIVER VALLEY CAMP",18,24);
return {homes,level};}
