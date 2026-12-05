
import { getEra } from "./state.js";

const EVENTS = {
  "Stone Age": [
    {
      id: "shelter",
      category: "SURVIVAL",
      title: "Finding shelter",
      description: "Your community needs protection from harsh weather and dangerous animals. Where should your people focus their efforts?",
      choices: [
        {
          title: "Build stronger shelters",
          description: "Protect families and create a more permanent home.",
          effects: { stability: 7, wealth: 2, environment: -1 }
        },
        {
          title: "Keep moving",
          description: "Follow animals and search for better resources.",
          effects: { food: 8, environment: 2, stability: -2 }
        },
        {
          title: "Improve hunting tools",
          description: "Invest in tools that make hunting more effective.",
          effects: { food: 5, knowledge: 2, research: 2 }
        }
      ]
    },
    {
      id: "fire",
      category: "DISCOVERY",
      title: "The power of fire",
      description: "Your people have learned to control fire. It could provide warmth, protection, and a new way to prepare food.",
      choices: [
        {
          title: "Use fire for cooking",
          description: "Improve food preparation and daily life.",
          effects: { food: 8, stability: 3, knowledge: 2 }
        },
        {
          title: "Use fire for protection",
          description: "Make the settlement safer from predators.",
          effects: { stability: 7, wealth: 1 }
        },
        {
          title: "Study its uses",
          description: "Encourage experimentation and practical knowledge.",
          effects: { knowledge: 5, research: 3 }
        }
      ]
    },
    {
      id: "migration",
      category: "EXPLORATION",
      title: "A search for new land",
      description: "Scouts have found a region with unfamiliar plants, animals, and resources. Should your people move?",
      choices: [
        {
          title: "Move to the new region",
          description: "Take a risk in search of better opportunities.",
          effects: { food: 10, knowledge: 3, stability: -4 }
        },
        {
          title: "Send a small expedition",
          description: "Explore without moving the entire community.",
          effects: { knowledge: 4, wealth: 2, food: -2 }
        },
        {
          title: "Remain where you are",
          description: "Protect the community's existing resources.",
          effects: { stability: 5, food: 2 }
        }
      ]
    },
    {
      id: "agriculture",
      category: "INNOVATION",
      title: "The first farms",
      description: "Some members of your community have noticed that plants grow from seeds. Growing food could change how people live.",
      choices: [
        {
          title: "Develop farming",
          description: "Begin the transition toward settled agriculture.",
          effects: {
            knowledge: 5,
            food: 12,
            stability: 3,
            unlockTechnology: "agriculture"
          }
        },
        {
          title: "Continue hunting and gathering",
          description: "Maintain a familiar way of life.",
          effects: { food: 6, environment: 2, stability: 2 }
        },
        {
          title: "Combine both approaches",
          description: "Experiment with farming while keeping traditional practices.",
          effects: { food: 8, knowledge: 3, research: 2 }
        }
      ]
    }
  ],

  "Ancient World": [
    {
      id: "irrigation",
      category: "AGRICULTURE",
      title: "Water for the fields",
      description: "Farmers are struggling with unpredictable rainfall. Rivers could provide a more reliable source of water.",
      choices: [
        {
          title: "Build irrigation systems",
          description: "Invest in canals and organized water management.",
          effects: {
            food: 12,
            wealth: 5,
            knowledge: 3,
            unlockTechnology: "irrigation"
          }
        },
        {
          title: "Expand farmland",
          description: "Clear more land to increase agricultural output.",
          effects: { food: 10, wealth: 3, environment: -8 }
        },
        {
          title: "Improve farming methods",
          description: "Develop better tools and farming practices.",
          effects: { food: 7, knowledge: 5, research: 3 }
        }
      ]
    },
    {
      id: "writing",
      category: "KNOWLEDGE",
      title: "Recording human knowledge",
      description: "As the community grows, remembering laws, trade agreements, and important events becomes difficult.",
      choices: [
        {
          title: "Develop a writing system",
          description: "Preserve information for future generations.",
          effects: {
            knowledge: 8,
            research: 5,
            stability: 3,
            unlockTechnology: "writing"
          }
        },
        {
          title: "Train more storytellers",
          description: "Pass knowledge through oral traditions.",
          effects: { stability: 5, knowledge: 3 }
        },
        {
          title: "Focus on practical skills",
          description: "Prioritize tools, farming, and construction.",
          effects: { wealth: 6, food: 4, knowledge: 2 }
        }
      ]
    },
    {
      id: "trade",
      category: "ECONOMY",
      title: "Trade with neighboring settlements",
      description: "Travelers have offered to exchange goods and materials. Trade could bring prosperity, but it may also introduce conflict.",
      choices: [
        {
          title: "Establish trade routes",
          description: "Encourage exchange and economic growth.",
          effects: { wealth: 12, knowledge: 4, stability: 3 }
        },
        {
          title: "Trade cautiously",
          description: "Exchange only essential resources.",
          effects: { wealth: 6, stability: 5, food: 3 }
        },
        {
          title: "Avoid outside contact",
          description: "Protect local traditions and resources.",
          effects: { stability: 4, wealth: -2 }
        }
      ]
    },
    {
      id: "metallurgy",
      category: "INNOVATION",
      title: "Working with metal",
      description: "Craftspeople are experimenting with metal ores. Better tools could transform farming, construction, and defense.",
      choices: [
        {
          title: "Invest in metalworking",
          description: "Support new tools and specialized craftspeople.",
          effects: { knowledge: 6, wealth: 6, research: 4 }
        },
        {
          title: "Use metal for farming",
          description: "Improve tools and increase food production.",
          effects: { food: 9, wealth: 4 }
        },
        {
          title: "Strengthen defenses",
          description: "Use new materials to protect the settlement.",
          effects: { stability: 7, wealth: 2 }
        }
      ]
    },
    {
      id: "government",
      category: "SOCIETY",
      title: "How should society be governed?",
      description: "The growing population needs shared rules and a system for resolving disputes.",
      choices: [
        {
          title: "Create a council",
          description: "Give community representatives a role in decisions.",
          effects: { stability: 9, knowledge: 3, wealth: -2 }
        },
        {
          title: "Centralize authority",
          description: "Create a stronger leadership structure.",
          effects: { stability: 5, wealth: 4 }
        },
        {
          title: "Keep local independence",
          description: "Allow settlements to govern themselves.",
          effects: { stability: 3, wealth: 2, knowledge: 2 }
        }
      ]
    }
  ],

  "Middle Ages": [
    {
      id: "education",
      category: "KNOWLEDGE",
      title: "The spread of education",
      description: "Scholars are asking for support to teach mathematics, medicine, philosophy, and astronomy.",
      choices: [
        {
          title: "Establish learning centers",
          description: "Make education more accessible.",
          effects: { knowledge: 9, research: 6, wealth: -3 }
        },
        {
          title: "Train skilled workers",
          description: "Focus education on practical skills.",
          effects: { wealth: 7, knowledge: 4 }
        },
        {
          title: "Limit education to specialists",
          description: "Concentrate resources among a small group.",
          effects: { knowledge: 3, wealth: 3, stability: -2 }
        }
      ]
    },
    {
      id: "plague",
      category: "PUBLIC HEALTH",
      title: "A dangerous disease",
      description: "An illness is spreading through crowded settlements. Your people need a response before it becomes a disaster.",
      choices: [
        {
          title: "Improve sanitation",
          description: "Clean water and better living conditions may slow the spread.",
          effects: { stability: 7, wealth: -5, environment: 3 }
        },
        {
          title: "Isolate affected areas",
          description: "Limit movement to protect the wider population.",
          effects: { food: -3, stability: 4, wealth: -2 }
        },
        {
          title: "Invest in medical research",
          description: "Support healers and the study of disease.",
          effects: { knowledge: 6, research: 5, wealth: -4 }
        }
      ]
    },
    {
      id: "printing",
      category: "INNOVATION",
      title: "A new way to share ideas",
      description: "New printing methods could make books and information more widely available.",
      choices: [
        {
          title: "Support printing technology",
          description: "Help knowledge travel beyond small groups of scholars.",
          effects: { knowledge: 8, research: 5, wealth: 5 }
        },
        {
          title: "Print practical manuals",
          description: "Focus on agriculture, engineering, and medicine.",
          effects: { wealth: 6, food: 5, knowledge: 4 }
        },
        {
          title: "Preserve traditional methods",
          description: "Avoid the cost and disruption of rapid change.",
          effects: { stability: 4, wealth: 2 }
        }
      ]
    },
    {
      id: "engineering",
      category: "INFRASTRUCTURE",
      title: "Building a stronger society",
      description: "Engineers have proposed roads, bridges, and improved buildings to connect settlements.",
      choices: [
        {
          title: "Build roads and bridges",
          description: "Improve transportation and trade.",
          effects: { wealth: 8, stability: 5, environment: -2 }
        },
        {
          title: "Improve public buildings",
          description: "Invest in shared spaces and safer settlements.",
          effects: { stability: 7, wealth: -2 }
        },
        {
          title: "Invest in defensive structures",
          description: "Protect important settlements.",
          effects: { stability: 6, wealth: -3 }
        }
      ]
    }
  ],

  "Renaissance": [
    {
      id: "scientific-method",
      category: "SCIENCE",
      title: "A new approach to understanding nature",
      description: "Researchers are questioning old assumptions and proposing experiments to test new ideas.",
      choices: [
        {
          title: "Fund scientific research",
          description: "Encourage observation, experimentation, and debate.",
          effects: { knowledge: 8, research: 8, wealth: -3 }
        },
        {
          title: "Apply science to engineering",
          description: "Turn discoveries into practical improvements.",
          effects: { wealth: 7, knowledge: 4 }
        },
        {
          title: "Focus on established knowledge",
          description: "Use existing methods rather than taking risks.",
          effects: { stability: 4, wealth: 3 }
        }
      ]
    },
    {
      id: "exploration",
      category: "EXPLORATION",
      title: "Expanding the known world",
      description: "Navigators are proposing long-distance voyages. New connections could bring resources and knowledge, but expansion has consequences.",
      choices: [
        {
          title: "Fund exploration",
          description: "Expand trade and geographic knowledge.",
          effects: { knowledge: 6, wealth: 9, environment: -3 }
        },
        {
          title: "Focus on peaceful exchange",
          description: "Prioritize trade and cooperation with other societies.",
          effects: { wealth: 7, stability: 5, knowledge: 3 }
        },
        {
          title: "Avoid expansion",
          description: "Concentrate resources on existing communities.",
          effects: { stability: 4, environment: 3 }
        }
      ]
    },
    {
      id: "education-expansion",
      category: "SOCIETY",
      title: "Who should have access to education?",
      description: "More people are demanding opportunities to learn and participate in intellectual life.",
      choices: [
        {
          title: "Expand public education",
          description: "Give more people access to knowledge.",
          effects: { knowledge: 8, research: 5, stability: 5, wealth: -4 }
        },
        {
          title: "Support specialist institutions",
          description: "Concentrate funding on advanced research.",
          effects: { research: 8, knowledge: 5, wealth: -2 }
        },
        {
          title: "Keep education limited",
          description: "Protect existing institutions and traditions.",
          effects: { stability: 2, knowledge: -2 }
        }
      ]
    }
  ],

  "Industrial Age": [
    {
      id: "factories",
      category: "INDUSTRY",
      title: "The rise of factories",
      description: "New machines promise to increase production. However, factory work could change communities and working conditions.",
      choices: [
        {
          title: "Rapid industrialization",
          description: "Prioritize production and economic growth.",
          effects: { wealth: 13, knowledge: 4, environment: -10, stability: -3 }
        },
        {
          title: "Regulated industrial growth",
          description: "Develop industry while protecting workers and communities.",
          effects: { wealth: 7, knowledge: 5, stability: 5, environment: -3 }
        },
        {
          title: "Slow industrial expansion",
          description: "Protect traditional livelihoods and the environment.",
          effects: { environment: 5, stability: 4, wealth: 1 }
        }
      ]
    },
    {
      id: "workers",
      category: "SOCIETY",
      title: "The rights of workers",
      description: "Factory workers are demanding safer conditions, fairer hours, and better treatment.",
      choices: [
        {
          title: "Improve working conditions",
          description: "Invest in worker safety and fair treatment.",
          effects: { stability: 9, wealth: -4 }
        },
        {
          title: "Prioritize production",
          description: "Keep costs low and expand manufacturing.",
          effects: { wealth: 9, stability: -8 }
        },
        {
          title: "Create worker representation",
          description: "Allow workers to negotiate with employers.",
          effects: { stability: 7, wealth: -2 }
        }
      ]
    },
    {
      id: "electricity",
      category: "INNOVATION",
      title: "Harnessing electricity",
      description: "Scientists and engineers are finding new ways to generate and distribute electricity.",
      choices: [
        {
          title: "Build an electrical network",
          description: "Bring power to homes, factories, and public spaces.",
          effects: { knowledge: 7, wealth: 8, research: 5 }
        },
        {
          title: "Use power for industry",
          description: "Prioritize manufacturing and economic output.",
          effects: { wealth: 10, environment: -5 }
        },
        {
          title: "Develop cleaner energy",
          description: "Invest in alternatives to heavily polluting fuels.",
          effects: { knowledge: 6, research: 6, environment: 4, wealth: -3 }
        }
      ]
    },
    {
      id: "pollution",
      category: "ENVIRONMENT",
      title: "The cost of industrial growth",
      description: "Smoke, waste, and polluted waterways are affecting communities. Your civilization must decide how to respond.",
      choices: [
        {
          title: "Introduce environmental protections",
          description: "Reduce pollution and protect public health.",
          effects: { environment: 12, stability: 5, wealth: -5 }
        },
        {
          title: "Continue expanding industry",
          description: "Accept environmental damage for faster growth.",
          effects: { wealth: 10, environment: -12 }
        },
        {
          title: "Invest in cleaner technology",
          description: "Use research to develop less damaging industry.",
          effects: { knowledge: 6, research: 7, environment: 6, wealth: -4 }
        }
      ]
    }
  ],

  "Modern Age": [
    {
      id: "computing",
      category: "TECHNOLOGY",
      title: "The age of computers",
      description: "Researchers are developing machines capable of processing information at unprecedented speeds. How should this technology be used?",
      choices: [
        {
          title: "Invest in computing research",
          description: "Build the foundations for a new technological era.",
          effects: { knowledge: 8, research: 9, wealth: 4 }
        },
        {
          title: "Use computers in industry",
          description: "Improve productivity and economic growth.",
          effects: { wealth: 9, knowledge: 4 }
        },
        {
          title: "Focus on public access",
          description: "Make new technology useful to more people.",
          effects: { stability: 6, knowledge: 5, wealth: -2 }
        }
      ]
    },
    {
      id: "nuclear",
      category: "ENERGY",
      title: "The power of the atom",
      description: "Scientists have discovered ways to release enormous amounts of energy from atomic reactions. The technology also carries serious risks.",
      choices: [
        {
          title: "Develop nuclear energy",
          description: "Expand energy production and scientific research.",
          effects: { wealth: 8, knowledge: 7, research: 6, stability: -2 }
        },
        {
          title: "Prioritize safety and research",
          description: "Study the risks before widespread adoption.",
          effects: { knowledge: 7, research: 7, stability: 4, wealth: -3 }
        },
        {
          title: "Avoid nuclear development",
          description: "Choose a more cautious energy strategy.",
          effects: { stability: 4, environment: 2, wealth: -2 }
        }
      ]
    },
    {
      id: "internet",
      category: "COMMUNICATION",
      title: "A connected world",
      description: "Computer networks could allow people to communicate and share information across the planet.",
      choices: [
        {
          title: "Connect the world",
          description: "Expand access to information and communication.",
          effects: { knowledge: 8, wealth: 7, stability: 3 }
        },
        {
          title: "Prioritize public access",
          description: "Make connectivity available to more communities.",
          effects: { stability: 8, knowledge: 5, wealth: -3 }
        },
        {
          title: "Keep networks restricted",
          description: "Limit access to protect institutions and information.",
          effects: { stability: 3, knowledge: -2, wealth: 2 }
        }
      ]
    },
    {
      id: "climate",
      category: "ENVIRONMENT",
      title: "A changing climate",
      description: "Scientists are warning that industrial activity is affecting the planet's climate. The consequences may become more serious over time.",
      choices: [
        {
          title: "Commit to sustainability",
          description: "Reduce pollution and invest in cleaner systems.",
          effects: { environment: 12, knowledge: 4, wealth: -5 }
        },
        {
          title: "Balance growth and protection",
          description: "Gradually change industry while maintaining economic growth.",
          effects: { environment: 6, wealth: 4, stability: 3 }
        },
        {
          title: "Prioritize economic expansion",
          description: "Continue growth despite environmental warnings.",
          effects: { wealth: 9, environment: -12 }
        }
      ]
    },
    {
      id: "biotechnology",
      category: "SCIENCE",
      title: "The possibilities of biotechnology",
      description: "Advances in biology are creating new opportunities in medicine, agriculture, and the study of life.",
      choices: [
        {
          title: "Fund medical research",
          description: "Focus on health, disease prevention, and treatments.",
          effects: { knowledge: 7, stability: 7, research: 6, wealth: -3 }
        },
        {
          title: "Improve agriculture",
          description: "Use biological research to strengthen food production.",
          effects: { food: 10, knowledge: 5, research: 4 }
        },
        {
          title: "Develop broad research programs",
          description: "Explore a wide range of scientific applications.",
          effects: { knowledge: 8, research: 8, wealth: -4 }
        }
      ]
    }
  ],

  "Future Age": [
    {
      id: "robotics",
      category: "TECHNOLOGY",
      title: "The rise of robotics",
      description: "Robots are becoming capable of handling more complex tasks. Your civilization must decide how to introduce them.",
      choices: [
        {
          title: "Automate major industries",
          description: "Increase productivity, while preparing workers for change.",
          effects: { wealth: 10, knowledge: 5, stability: -4 }
        },
        {
          title: "Use robotics for dangerous work",
          description: "Focus on safety and difficult tasks.",
          effects: { stability: 6, wealth: 5, knowledge: 4 }
        },
        {
          title: "Introduce automation gradually",
          description: "Give communities time to adapt.",
          effects: { stability: 6, research: 4, wealth: 3 }
        }
      ]
    },
    {
      id: "space",
      category: "EXPLORATION",
      title: "Humanity looks beyond Earth",
      description: "Your scientists believe that expanding into space could create new opportunities and answer important questions.",
      choices: [
        {
          title: "Invest in space exploration",
          description: "Expand scientific knowledge and exploration.",
          effects: { knowledge: 8, research: 8, wealth: -5 }
        },
        {
          title: "Focus on Earth's problems",
          description: "Address environmental and social challenges first.",
          effects: { environment: 7, stability: 6, wealth: -2 }
        },
        {
          title: "Develop practical space technology",
          description: "Focus on communications, research, and useful applications.",
          effects: { knowledge: 5, wealth: 6, research: 5 }
        }
      ]
    }
  ]
};

function urgentEvent(state) {
  if (state.food < 20) {
    return {
      id: "food-crisis",
      category: "SURVIVAL",
      title: "A shortage of food",
      description: "Food reserves are running low. If the shortage continues, your population and stability may suffer.",
      choices: [
        {
          title: "Distribute food fairly",
          description: "Protect the population and prevent unrest.",
          effects: { food: 17, stability: 6, wealth: -5 }
        },
        {
          title: "Expand food production",
          description: "Use resources to increase the food supply.",
          effects: { food: 13, environment: -3, wealth: -3 }
        },
        {
          title: "Seek outside trade",
          description: "Import food and supplies from neighboring communities.",
          effects: { food: 10, wealth: -6, knowledge: 2 }
        }
      ]
    };
  }

  if (state.environment < 25) {
    return {
      id: "environment-crisis",
      category: "ENVIRONMENT",
      title: "The environment is under pressure",
      description: "Natural resources are becoming harder to sustain. Your civilization must decide whether to change its course.",
      choices: [
        {
          title: "Restore damaged land",
          description: "Protect forests, water, and natural resources.",
          effects: { environment: 16, wealth: -4 }
        },
        {
          title: "Change production methods",
          description: "Invest in more sustainable ways of producing goods.",
          effects: { environment: 10, knowledge: 4, research: 3, wealth: -3 }
        },
        {
          title: "Keep expanding",
          description: "Maintain current production despite the damage.",
          effects: { wealth: 8, environment: -8 }
        }
      ]
    };
  }

  if (state.stability < 25) {
    return {
      id: "social-unrest",
      category: "SOCIETY",
      title: "Growing unrest",
      description: "People are losing confidence in the way society is being managed. Tensions are rising.",
      choices: [
        {
          title: "Listen to the population",
          description: "Address public concerns and rebuild trust.",
          effects: { stability: 14, wealth: -3 }
        },
        {
          title: "Invest in public services",
          description: "Improve living conditions and shared resources.",
          effects: { stability: 10, food: 4, wealth: -5 }
        },
        {
          title: "Use stronger authority",
          description: "Restore order through stricter control.",
          effects: { stability: 5, wealth: 3, knowledge: -2 }
        }
      ]
    };
  }

  return null;
}

function getEraEvents(state) {
  const era = getEra(state.year);
  const events = EVENTS[era] || EVENTS["Future Age"];

  // Some events should only be possible after the relevant historical period.
  return events.filter(event => {
    if (event.id === "agriculture") return state.year >= -9000;
    if (event.id === "irrigation") return state.year >= -4000;
    if (event.id === "writing") return state.year >= -3200;
    if (event.id === "computing") return state.year >= 1940;
    if (event.id === "internet") return state.year >= 1980;
    if (event.id === "biotechnology") return state.year >= 1990;
    return true;
  });
}

function canConsiderAI(state) {
  const hasComputers = state.technologies.some(
    tech => tech.id === "computers"
  );

  const hasAdvancedComputing = state.technologies.some(
    tech => tech.id === "advanced-computing"
  );

  return (
    state.year >= 2020 &&
    hasComputers &&
    hasAdvancedComputing &&
    state.knowledge >= 75 &&
    state.research >= 60 &&
    state.aiStatus === "unexplored"
  );
}

function aiDecision() {
  return {
    id: "ai-development",
    category: "A NEW FRONTIER",
    title: "The question of artificial intelligence",
    description: "Your civilization has developed advanced computing and the scientific foundations needed to pursue artificial intelligence. Researchers believe machines could eventually perform tasks that once required human intelligence. This could transform society, but its long-term effects are uncertain.",
    choices: [
      {
        title: "Invest in AI research",
        description: "Begin developing increasingly capable artificial intelligence.",
        effects: {
          knowledge: 5,
          research: 8,
          wealth: -4,
          aiStatus: "developing"
        }
      },
      {
        title: "Study the risks first",
        description: "Invest in safety, oversight, and responsible research before expanding development.",
        effects: {
          knowledge: 5,
          stability: 5,
          research: 5,
          aiStatus: "careful"
        }
      },
      {
        title: "Do not pursue AI",
        description: "Choose to focus on other scientific and social priorities.",
        effects: {
          stability: 4,
          research: 2,
          aiStatus: "rejected"
        }
      }
    ]
  };
}

function laterAIEvent(state) {
  if (state.aiStatus === "developing") {
    return {
      id: "ai-governance",
      category: "A NEW FRONTIER",
      title: "How should AI be governed?",
      description: "Artificial intelligence is becoming more capable and more widely used. Your society must decide how to manage its growing influence.",
      choices: [
        {
          title: "Create strong oversight",
          description: "Set clear rules, safety standards, and human accountability.",
          effects: { stability: 9, knowledge: 3, wealth: -3 }
        },
        {
          title: "Encourage rapid innovation",
          description: "Allow AI development to expand with fewer restrictions.",
          effects: { wealth: 8, research: 7, stability: -6 }
        },
        {
          title: "Keep humans in control",
          description: "Restrict the most consequential decisions to human institutions.",
          effects: { stability: 7, wealth: -2, knowledge: 3 }
        }
      ]
    };
  }

  if (state.aiStatus === "careful") {
    return {
      id: "ai-safety",
      category: "A NEW FRONTIER",
      title: "Building trustworthy AI",
      description: "Your researchers are working on ways to make artificial intelligence more reliable, transparent, and accountable.",
      choices: [
        {
          title: "Prioritize safety research",
          description: "Make reliability and oversight central to development.",
          effects: { knowledge: 6, research: 7, stability: 5 }
        },
        {
          title: "Expand carefully",
          description: "Allow useful applications while maintaining safeguards.",
          effects: { wealth: 5, knowledge: 4, stability: 3 }
        },
        {
          title: "Pause further development",
          description: "Limit new systems until society is better prepared.",
          effects: { stability: 7, research: 2 }
        }
      ]
    };
  }

  return null;
}

export function getNextDecision(state) {
  if (!state.alive) return null;

  const laterAI = laterAIEvent(state);

  if (laterAI) return laterAI;

  if (canConsiderAI(state)) {
    return aiDecision();
  }

  const urgent = urgentEvent(state);

  if (urgent) {
    return urgent;
  }

  const available = getEraEvents(state);

  if (available.length === 0) {
    return {
      id: "community-growth",
      category: "SOCIETY",
      title: "A changing civilization",
      description: "Your civilization continues to grow. How should its leaders invest in the future?",
      choices: [
        {
          title: "Invest in education",
          description: "Give future generations more opportunities.",
          effects: { knowledge: 5, research: 4, wealth: -2 }
        },
        {
          title: "Improve infrastructure",
          description: "Strengthen the foundations of society.",
          effects: { wealth: 5, stability: 4 }
        },
        {
          title: "Protect the environment",
          description: "Preserve the resources that sustain your people.",
          effects: { environment: 6, stability: 2 }
        }
      ]
    };
  }

  const unused = available.filter(
    event => !state.recentEvents.includes(event.id)
  );

  const pool = unused.length > 0 ? unused : available;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function rememberDecision(state, eventId) {
  if (!eventId) return;

  state.recentEvents.unshift(eventId);
  state.recentEvents = state.recentEvents.slice(0, 8);
}
