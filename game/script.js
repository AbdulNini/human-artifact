
const technologies = [
    "Stone Age",
    "Agriculture",
    "Bronze Age",
    "Iron Age",
    "Middle Ages",
    "Industrial Age",
    "Information Age",
    "Artificial Intelligence Age"
];

let civilization;

const events = [
    {
        question: "Your community is growing. How should people obtain food?",
        choices: [
            {
                text: "Develop agriculture",
                effect: { population: 20, science: 10, society: 10 }
            },
            {
                text: "Continue hunting and gathering",
                effect: { population: 5, science: 2, environment: 5 }
            }
        ]
    },
    {
        question: "Your population is increasing. What should the community prioritize?",
        choices: [
            {
                text: "Build permanent settlements",
                effect: { population: 15, society: 15, science: 5 }
            },
            {
                text: "Explore new territories",
                effect: { population: 10, science: 10, environment: -5 }
            }
        ]
    },
    {
        question: "New tools are becoming possible. What should people develop?",
        choices: [
            {
                text: "Improve tools and technology",
                effect: { science: 20, population: 5 }
            },
            {
                text: "Focus on education and knowledge",
                effect: { science: 10, society: 20 }
            }
        ]
    },
    {
        question: "Different civilizations are beginning to interact. What should they do?",
        choices: [
            {
                text: "Establish trade and cooperation",
                effect: { society: 20, population: 10 }
            },
            {
                text: "Compete for land and resources",
                effect: { population: 10, science: 5, environment: -15 }
            }
        ]
    },
    {
        question: "Industrial technology is emerging. How should it be used?",
        choices: [
            {
                text: "Expand factories and production",
                effect: { science: 20, population: 15, environment: -20 }
            },
            {
                text: "Develop cleaner technologies",
                effect: { science: 15, society: 10, environment: 10 }
            }
        ]
    },
    {
        question: "Computers are transforming society. What should humanity focus on?",
        choices: [
            {
                text: "Invest in computer science and research",
                effect: { science: 25, society: 5 }
            },
            {
                text: "Focus on social development",
                effect: { society: 20, science: 5 }
            }
        ]
    },
    {
        question: "Artificial intelligence research is becoming possible. What should humanity do?",
        choices: [
            {
                text: "Invest heavily in AI research",
                effect: { science: 30, society: 5 }
            },
            {
                text: "Prioritize other technologies",
                effect: { science: 5, society: 15 }
            }
        ]
    }
];

const initialCivilization = () => ({
    year: -10000,
    population: 100,
    science: 5,
    society: 10,
    environment: 100,
    technology: 0,
    aiCreated: false,
    eventIndex: 0,
    history: ["10000 BCE: A small human community begins its journey."]
});

function startGame() {
    civilization = initialCivilization();
    showEvent();
    updateDisplay();
}

function showEvent() {
    const event = events[civilization.eventIndex];

    if (!event) {
        document.getElementById("event").textContent =
            "Your civilization has reached a new era. Continue advancing to see what happens next.";
        document.getElementById("choices").innerHTML = "";
        return;
    }

    document.getElementById("event").textContent = event.question;

    const choices = document.getElementById("choices");
    choices.innerHTML = "";

    event.choices.forEach(choice => {
        const button = document.createElement("button");
        button.textContent = choice.text;

        button.addEventListener("click", () => {
            makeDecision(choice);
        });

        choices.appendChild(button);
    });
}

function makeDecision(choice) {
    const effect = choice.effect;

    civilization.population += effect.population || 0;
    civilization.science += effect.science || 0;
    civilization.society += effect.society || 0;
    civilization.environment += effect.environment || 0;

    civilization.population = Math.max(10, civilization.population);
    civilization.science = Math.min(100, civilization.science);
    civilization.society = Math.min(100, civilization.society);
    civilization.environment = Math.max(0, Math.min(100, civilization.environment));

    civilization.history.unshift(
        `${civilization.year} CE/BCE: ${choice.text}.`
    );

    civilization.eventIndex++;

    updateTechnology();
    updateDisplay();
    showEvent();
}

function updateTechnology() {
    let newTechnology = 0;

    if (civilization.year >= -8000) newTechnology = 1;
    if (civilization.year >= -3300) newTechnology = 2;
    if (civilization.year >= -1200) newTechnology = 3;
    if (civilization.year >= 500) newTechnology = 4;
    if (civilization.year >= 1750) newTechnology = 5;
    if (civilization.year >= 1950) newTechnology = 6;

    civilization.technology = newTechnology;

    // AI requires sufficient scientific and social development.
    if (
        civilization.year >= 2000 &&
        civilization.science >= 70 &&
        civilization.society >= 30
    ) {
        civilization.aiCreated = true;
        civilization.technology = 7;
    }
}

function advanceTime() {
    civilization.year += 100;

    civilization.population = Math.floor(
        civilization.population * (1.02 + civilization.society / 1000)
    );

    civilization.population = Math.min(
        civilization.population,
        10000000000
    );

    if (civilization.environment < 30) {
        civilization.population = Math.floor(civilization.population * 0.95);
    }

    civilization.science = Math.min(
        100,
        civilization.science + Math.floor(Math.random() * 4)
    );

    updateTechnology();

    if (civilization.aiCreated) {
        civilization.history.unshift(
            `${civilization.year}: Artificial intelligence has been created. Humanity enters a new era.`
        );
    }

    updateDisplay();
}

function updateDisplay() {
    document.getElementById("year").textContent =
        civilization.year < 0
            ? `${Math.abs(civilization.year)} BCE`
            : `${civilization.year} CE`;

    document.getElementById("population").textContent =
        civilization.population.toLocaleString();

    document.getElementById("technology").textContent =
        technologies[civilization.technology];

    document.getElementById("environment").textContent =
        civilization.environment >= 70
            ? "Healthy"
            : civilization.environment >= 30
            ? "Declining"
            : "Critical";

    document.getElementById("scienceProgress").style.width =
        civilization.science + "%";

    document.getElementById("socialProgress").style.width =
        civilization.society + "%";

    document.getElementById("description").textContent =
        civilization.aiCreated
            ? "Artificial intelligence has emerged. Humanity must decide how to live alongside its creation."
            : "Your decisions are shaping humanity's development. The future of technology remains uncertain.";

    document.getElementById("historyLog").innerHTML =
        civilization.history.map(entry => `<p>${entry}</p>`).join("");
}

document.getElementById("advanceButton").addEventListener("click", advanceTime);

document.getElementById("restartButton").addEventListener("click", startGame);

startGame();
