const questions = [
    { q: "What did God create in the beginning?", a: ["The earth", "The heavens and the earth", "Light", "Man"], c: 1 },
    { q: "What was the condition of the earth at first?", a: ["Perfect", "Void and dark", "Full of life", "Covered in fire"], c: 1 },
    { q: "What moved upon the face of the waters?", a: ["Angels", "Wind", "Spirit of God", "Light"], c: 2 },
    { q: "What was the first thing God said to exist?", a: ["Land", "Light", "Animals", "Stars"], c: 1 },
    { q: "What did God call the light?", a: ["Brightness", "Morning", "Day", "Sun"], c: 2 },
    { q: "What did God call the darkness?", a: ["Night", "Void", "Shadow", "Abyss"], c: 0 },
    { q: "On which day was light created?", a: ["First", "Second", "Third", "Fourth"], c: 0 },
    { q: "What separated the waters?", a: ["Land", "Firmament", "Light", "Wind"], c: 1 },
    { q: "What did God call the firmament?", a: ["Sky", "Heaven", "Air", "Cloud"], c: 1 },
    { q: "On which day was the firmament created?", a: ["First", "Second", "Third", "Fourth"], c: 1 },
    { q: "What gathered the waters together?", a: ["Seas", "Rivers", "Oceans", "Springs"], c: 0 },
    { q: "What did God call the dry land?", a: ["World", "Ground", "Earth", "Soil"], c: 2 },
    { q: "On which day did plants appear?", a: ["Second", "Third", "Fourth", "Fifth"], c: 1 },
    { q: "What kind of plants were created?", a: ["Only trees", "Seed-bearing plants", "Flowers only", "Grass only"], c: 1 },
    { q: "What were the lights in the sky for?", a: ["Decoration", "Signs and seasons", "Heat only", "Beauty"], c: 1 },
    { q: "On which day were the sun and moon created?", a: ["Third", "Fourth", "Fifth", "Sixth"], c: 1 },
    { q: "What ruled the day?", a: ["Stars", "Moon", "Greater light", "Sky"], c: 2 },
    { q: "What ruled the night?", a: ["Stars", "Moon", "Lesser light", "Darkness"], c: 2 },
    { q: "On which day were birds created?", a: ["Fourth", "Fifth", "Sixth", "Seventh"], c: 1 },
    { q: "What did God tell the animals to do?", a: ["Rest", "Multiply", "Obey man", "Rule"], c: 1 },
    { q: "On which day was man created?", a: ["Fifth", "Sixth", "Seventh", "Fourth"], c: 1 },
    { q: "In whose image was man created?", a: ["Angels", "God", "Animals", "Spirit"], c: 1 },
    { q: "What were humans told to rule over?", a: ["Angels", "Earth and animals", "Stars", "Heaven"], c: 1 },
    { q: "What food was given to humans?", a: ["Meat", "Fish", "Seed-bearing plants", "Bread"], c: 2 },
    { q: "What food was given to animals?", a: ["Meat", "Plants", "Fruit only", "Seeds only"], c: 1 },
    { q: "How did God see everything He made?", a: ["Good", "Acceptable", "Very good", "Perfect"], c: 2 },
    { q: "How many days did God create?", a: ["5", "6", "7", "8"], c: 1 },
    { q: "What day did God rest?", a: ["Sixth", "Seventh", "Fifth", "Fourth"], c: 1 },
    { q: "What did God do on the seventh day?", a: ["Worked", "Destroyed", "Rested", "Created man"], c: 2 },
    { q: "What did God bless?", a: ["The earth", "The seventh day", "Man only", "Animals"], c: 1 }
];


let shuffled = [];
let index = 0;
let score = 0;
let time = 300;
let timer;
let user = "";

document.getElementById("startBtn").onclick = startGame;

function startGame() {
    user = document.getElementById("username").value.trim();
    if (!user) return alert("Enter a username");

    document.getElementById("startScreen").classList.add("hidden");
    document.getElementById("gameScreen").classList.remove("hidden");

    shuffled = [...questions].sort(() => Math.random() - 0.5);
    index = 0;
    score = 0;
    time = 60;

    loadQuestion();
    startTimer();
}

function loadQuestion() {
    if (index >= shuffled.length) index = 0;

    const q = shuffled[index];
    document.getElementById("question").textContent = q.q;

    const options = document.getElementById("options");
    options.innerHTML = "";

    q.a.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.textContent = opt;
        btn.onclick = () => answer(i);
        options.appendChild(btn);
    });
}

function answer(choice) {
    if (choice === shuffled[index].c) score++;
    document.getElementById("score").textContent = "Score: " + score;
    index++;
    loadQuestion();
}

function startTimer() {
    timer = setInterval(() => {
        time--;
        document.getElementById("timer").textContent =
            `${Math.floor(time/60)}:${(time%60).toString().padStart(2,"0")}`;

        if (time <= 0) endGame();
    }, 1000);
}

function endGame() {
    clearInterval(timer);
    document.getElementById("gameScreen").classList.add("hidden");
    document.getElementById("endScreen").classList.remove("hidden");

    const best = localStorage.getItem(user) || 0;
    if (score > best) localStorage.setItem(user, score);

    document.getElementById("finalScore").textContent =
        `${user}, Score: ${score} | Best: ${localStorage.getItem(user)}`;
}
