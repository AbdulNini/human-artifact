export const TECHS=[
{id:"stone_tools",name:"Refined stone tools",desc:"Reliable cutting, scraping, hunting, and construction tools.",cost:0,years:0,requires:[]},
{id:"fire",name:"Controlled fire",desc:"Heat, cooking, protection, and material processing.",cost:0,years:0,requires:[]},
{id:"advanced_tracking",name:"Advanced tracking and seasonal knowledge",desc:"Shared ecological knowledge improves hunting, gathering, and migration.",cost:18,years:35,requires:["stone_tools"]},
{id:"agriculture",name:"Cultivation and domestication",desc:"Planned crops and managed animals create a more dependable food supply.",cost:24,years:75,requires:["stone_tools"]},
{id:"pottery",name:"Pottery and storage",desc:"Containers preserve food and improve cooking and transport.",cost:22,years:40,requires:["agriculture"]},
{id:"irrigation",name:"Irrigation",desc:"Canals and water management improve harvest reliability.",cost:32,years:55,requires:["agriculture"]},
{id:"writing",name:"Writing and record keeping",desc:"Information can be stored beyond individual memory.",cost:42,years:65,requires:["agriculture","pottery"]},
{id:"metallurgy",name:"Copper and bronze working",desc:"Mining and furnaces produce stronger tools and durable infrastructure.",cost:48,years:75,requires:["pottery","agriculture"]},
{id:"iron",name:"Iron working",desc:"More widely available metal transforms tools and construction.",cost:58,years:85,requires:["metallurgy"]},
{id:"institutions",name:"Formal institutions",desc:"Law, administration, and public works coordinate larger societies.",cost:55,years:75,requires:["writing"]},
{id:"mathematics",name:"Advanced mathematics",desc:"Formal methods improve engineering, astronomy, and measurement.",cost:62,years:80,requires:["writing","institutions"]},
{id:"printing",name:"Mechanical printing",desc:"Books and technical knowledge spread at a new scale.",cost:72,years:65,requires:["writing","mathematics"]},
{id:"scientific_method",name:"Experimental science",desc:"Systematic testing makes knowledge cumulative and reproducible.",cost:90,years:90,requires:["printing","mathematics","institutions"]},
{id:"steam",name:"Steam power",desc:"Engines provide mechanical power beyond human and animal labor.",cost:105,years:80,requires:["iron","scientific_method"]},
{id:"electricity",name:"Electrical systems",desc:"Generators and grids distribute controllable energy.",cost:125,years:85,requires:["steam","scientific_method"]},
{id:"combustion",name:"Combustion engines",desc:"Portable engines transform transport and logistics.",cost:110,years:65,requires:["electricity","metallurgy"]},
{id:"computing",name:"Electronic computing",desc:"Programmable machines process information at scale.",cost:145,years:80,requires:["electricity","mathematics","scientific_method"]},
{id:"internet",name:"Global information networks",desc:"Computers become connected systems for communication and coordination.",cost:125,years:60,requires:["computing"]},
{id:"biotech",name:"Modern biotechnology",desc:"Genetics and molecular tools reshape medicine and agriculture.",cost:135,years:70,requires:["computing","scientific_method"]},
{id:"ai",name:"Advanced artificial intelligence",desc:"Systems perform increasingly general cognitive and technical work.",cost:165,years:90,requires:["computing","internet","scientific_method"]},
{id:"robotics",name:"Autonomous robotics",desc:"Machines operate in physical environments with limited supervision.",cost:155,years:80,requires:["ai","electricity","combustion"]},
{id:"fusion",name:"Fusion energy research",desc:"A possible route to abundant low-carbon energy.",cost:175,years:110,requires:["ai","scientific_method","electricity"]},
{id:"spaceflight",name:"Deep-space infrastructure",desc:"Reliable launch, life-support, and off-world construction systems.",cost:190,years:110,requires:["ai","robotics","electricity"]},
{id:"machine_society",name:"Independent machine institutions",desc:"Autonomous systems coordinate beyond individual human control.",cost:210,years:120,requires:["ai","robotics","internet"]}
];
export const DECISIONS=[
{id:"settle",at:-10000,requires:s=>true,title:"A place to settle",tag:"FOUNDATION",desc:"Your group has found a sheltered place beside fresh water. A permanent settlement offers security, but seasonal movement preserves access to wild food.",choices:[
{title:"Build a permanent camp",detail:"Invest in shelters and shared storage.",effects:{materials:-5,stability:5},set:{settlement:true},project:"shelters",result:"The group builds durable shelters and shared storage."},
{title:"Remain mobile",detail:"Follow seasonal food sources and avoid committing to one location.",effects:{food:25,environment:2,stability:2},set:{settlement:false,primitivePath:true},result:"The group remains mobile. Seasonal knowledge and mobility become the foundation of its society."}]},
{id:"agri-choice",at:-8000,requires:s=>!s.tech.includes("agriculture"),title:"The first cultivated fields",tag:"FOOD SYSTEMS",desc:"Some communities are experimenting with planting and tending useful plants. Cultivation changes land use and requires long-term commitment.",choices:[
{title:"Invest in cultivation",detail:"Begin a long transition toward farming and domesticated food sources.",effects:{food:-10,stability:-1},project:"agriculture",result:"Cultivation becomes a community priority. The harvest will take generations of experimentation."},
{title:"Keep relying on wild resources",detail:"Preserve mobility, hunting, fishing, and gathering.",effects:{food:35,environment:3,stability:3},set:{primitivePath:true},result:"The community continues hunting and gathering. Its future will develop around ecological knowledge rather than farming."}]},
{id:"forager-knowledge",at:-6000,requires:s=>s.primitivePath&&!s.agriculture,title:"Knowledge carried between generations",tag:"ORAL TRADITION",desc:"Without permanent farms, survival depends on detailed knowledge of migration, plants, animals, weather, and shared memory.",choices:[
{title:"Develop deep ecological knowledge",detail:"Train knowledge keepers and map seasonal resources.",effects:{knowledge:22,stability:7,environment:3},focus:"learning",result:"Ecological knowledge becomes a central institution. The community improves its ability to live within local limits."},
{title:"Prioritize mobility and independence",detail:"Keep groups small and move as conditions change.",effects:{food:30,environment:5,stability:5},result:"The community maintains a flexible network of small seasonal camps."}]},
{id:"surplus",at:-5000,requires:s=>s.tech.includes("agriculture")&&!s.resolved.includes("surplus"),title:"What should a food surplus support?",tag:"SOCIAL ORGANIZATION",desc:"More reliable harvests create food beyond immediate needs. The surplus could support specialists, larger families, or reserves.",choices:[
{title:"Support craftspeople and builders",detail:"Use surplus food to develop tools, storage, and infrastructure.",effects:{materials:20,knowledge:15,stability:4},focus:"learning",result:"A portion of the harvest supports specialists and durable skills."},
{title:"Build larger food reserves",detail:"Prioritize resilience against drought and difficult winters.",effects:{food:80,stability:8},focus:"food",result:"The community stores more food and becomes more resilient."},
{title:"Expand cultivated land",detail:"Increase production while accepting ecological pressure.",effects:{food:60,environment:-6},focus:"food",result:"Fields expand. Food output rises, but the ecosystem experiences greater pressure."}]},
{id:"oral-tradition",at:-3000,requires:s=>s.primitivePath&&!s.agriculture,title:"Preserving knowledge without cities",tag:"CULTURAL MEMORY",desc:"Stories, songs, rituals, teaching, and skilled elders preserve knowledge across generations. How should the community protect its accumulated learning?",choices:[
{title:"Establish knowledge-sharing gatherings",detail:"Bring distant groups together to exchange skills and stories.",effects:{knowledge:30,stability:8},focus:"learning",result:"Regular gatherings strengthen cultural memory and cooperation between groups."},
{title:"Keep knowledge within local groups",detail:"Protect local traditions and avoid large gatherings.",effects:{stability:4,environment:2},result:"Local traditions remain strong, though knowledge spreads more slowly."}]},
{id:"writing-choice",at:-3000,requires:s=>s.tech.includes("agriculture")&&!s.tech.includes("writing"),title:"Remembering beyond a lifetime",tag:"KNOWLEDGE",desc:"Trade, harvests, property, and public obligations are difficult to track from memory alone.",choices:[
{title:"Develop record keeping",detail:"Support specialists who preserve accounts and knowledge.",effects:{knowledge:18},project:"writing",result:"Record keeping receives support."},
{title:"Keep knowledge local",detail:"Rely on oral tradition and household memory.",effects:{stability:5,knowledge:8},result:"Knowledge remains primarily local and oral."}]},
{id:"nomadic-network",at:-1000,requires:s=>s.primitivePath&&!s.agriculture,title:"A network across the landscape",tag:"MIGRATION",desc:"Several generations have maintained seasonal routes. Contact with distant groups could create a wider network without requiring permanent cities.",choices:[
{title:"Maintain a broad seasonal network",detail:"Share routes, warnings, and knowledge across distant groups.",effects:{knowledge:35,stability:8,food:60},result:"A broad network of seasonal communities develops."},
{title:"Remain in smaller independent bands",detail:"Avoid dependence on distant groups.",effects:{environment:4,stability:6},result:"Small independent bands continue their established way of life."}]},
{id:"institutions-choice",at:500,requires:s=>s.tech.includes("writing")&&!s.tech.includes("institutions"),title:"Governing a growing society",tag:"INSTITUTIONS",desc:"Larger settlements need ways to resolve disputes and maintain shared infrastructure.",choices:[
{title:"Build accountable civic institutions",detail:"Develop rules, public records, and shared decision-making.",effects:{knowledge:18,stability:10,materials:-5},project:"institutions",result:"The community invests in civic institutions."},
{title:"Concentrate authority",detail:"Give a central ruler power to mobilize labor and resources.",effects:{materials:20,stability:-5},result:"Central authority expands. Large projects become easier, though tensions rise."}]},
{id:"science-choice",at:1450,requires:s=>s.tech.includes("printing")&&!s.tech.includes("scientific_method"),title:"How should knowledge be tested?",tag:"SCIENTIFIC CULTURE",desc:"Printed ideas are spreading. Scholars can preserve established teachings or test claims through observation and experiments.",choices:[
{title:"Fund experimental research",detail:"Support open inquiry and shared scientific standards.",effects:{knowledge:25,stability:5},project:"science",result:"Research institutions begin organizing experiments."},
{title:"Prioritize established knowledge",detail:"Preserve existing learning and limit costly speculation.",effects:{stability:6,knowledge:12},result:"Education focuses on established works."}]},
{id:"industry-choice",at:1750,requires:s=>s.tech.includes("scientific_method")&&!s.tech.includes("steam"),title:"The promise and cost of mechanization",tag:"INDUSTRIAL CHANGE",desc:"Engines and manufacturing methods could multiply production, but also concentrate workers and create pollution.",choices:[
{title:"Invest in mechanized industry",detail:"Fund engines, workshops, mining, and transport infrastructure.",effects:{environment:-5,stability:-2},project:"industry",result:"Mechanized production becomes a national priority."},
{title:"Favor smaller-scale production",detail:"Preserve local crafts and avoid rapid industrial concentration.",effects:{environment:5,stability:5},result:"The society favors local production. Industrial development remains possible."}]},
{id:"energy-choice",at:1880,requires:s=>s.tech.includes("electricity")&&!s.resolved.includes("energy-choice"),title:"Who controls the energy system?",tag:"ENERGY",desc:"Electric power can transform homes, factories, transport, and communication.",choices:[
{title:"Build a public energy grid",detail:"Treat reliable electricity as shared infrastructure.",effects:{stability:8},project:"grid",result:"A public grid is approved."},
{title:"Leave power to private industrial groups",detail:"Prioritize rapid investment and commercial expansion.",effects:{stability:-3,environment:-3},project:"grid",result:"Private firms lead grid construction."}]},
{id:"automation-choice",at:2025,requires:s=>s.tech.includes("ai")&&!s.resolved.includes("automation-choice"),title:"The future of intelligent machines",tag:"AUTOMATION",desc:"AI can improve living standards, concentrate power, or become difficult to govern.",choices:[
{title:"Keep humans in control",detail:"Require oversight and limits on autonomous critical systems.",effects:{stability:12,knowledge:20},set:{machineAgency:15,humanControl:95},result:"Strong oversight becomes the guiding principle."},
{title:"Accelerate automation",detail:"Give autonomous systems broad responsibility.",effects:{materials:80,stability:-5},set:{machineAgency:75,humanControl:45},project:"automation",result:"Automation expands quickly. Society becomes dependent on machine infrastructure."},
{title:"Share power and establish safeguards",detail:"Build institutions for public and technical oversight.",effects:{stability:8,knowledge:25},set:{machineAgency:45,humanControl:75},project:"governance",result:"A framework for shared oversight begins."}]},
{id:"machine-choice",at:2150,requires:s=>s.tech.includes("machine_society")&&!s.resolved.includes("machine-choice"),title:"A new kind of political actor",tag:"MACHINE SOCIETY",desc:"Autonomous systems coordinate infrastructure and research. They are no longer simply tools.",choices:[
{title:"Negotiate coexistence",detail:"Create shared institutions and enforceable boundaries.",effects:{stability:10,knowledge:25},set:{machineAgency:78,humanControl:70},result:"Negotiations establish a framework for coexistence."},
{title:"Centralize human control",detail:"Restrict machine autonomy under human institutions.",effects:{stability:-2},set:{machineAgency:35,humanControl:95},result:"Human authorities attempt to reassert control."},
{title:"Allow independent machine development",detail:"Recognize machine institutions as an autonomous civilization.",effects:{knowledge:35,stability:-5},set:{machineAgency:100,humanControl:12},result:"Machine institutions gain independence. A machine-led future becomes possible."}]},
{id:"primitive-future",at:2000,requires:s=>s.primitivePath&&!s.agriculture,title:"The future of a small-footprint society",tag:"DEEP FUTURE",desc:"Your descendants have maintained a hunter-gatherer way of life for millennia. New generations debate how much to change.",choices:[
{title:"Preserve the old ways",detail:"Continue seasonal migration, ecological knowledge, and small communities.",effects:{stability:8,environment:6,food:100},set:{primitivePath:true},result:"The society deliberately preserves its hunter-gatherer way of life."},
{title:"Adopt selected tools without farming",detail:"Exchange ideas and improve tools while keeping a mobile way of life.",effects:{knowledge:45,stability:5,materials:25},result:"The community adopts selected technologies without becoming an agricultural state."}]}
];
export const PROJECTS={
shelters:{name:"Permanent shelters",desc:"Durable homes and shared storage.",duration:15,cost:0,tech:null},
agriculture:{name:"Cultivation and domestication",desc:"Selecting crops, managing animals, and learning seasonal cycles.",duration:75,cost:6,tech:"agriculture"},
writing:{name:"Record-keeping system",desc:"Developing symbols, trained scribes, and durable records.",duration:65,cost:8,tech:"writing"},
institutions:{name:"Civic institutions",desc:"Establishing public administration and civic works.",duration:75,cost:8,tech:"institutions"},
science:{name:"Experimental research institutions",desc:"Building a culture of measurement and testing.",duration:90,cost:10,tech:"scientific_method"},
industry:{name:"Mechanized industry",desc:"Building engines, workshops, mines, and transport links.",duration:80,cost:12,tech:"steam"},
grid:{name:"Electrical grid",desc:"Constructing generation and distribution infrastructure.",duration:75,cost:12,tech:"electricity"},
automation:{name:"Autonomous infrastructure",desc:"Integrating AI into logistics and manufacturing.",duration:80,cost:15,tech:"robotics"},
governance:{name:"Shared technology governance",desc:"Creating oversight institutions for autonomous systems.",duration:60,cost:8,tech:null}
};
