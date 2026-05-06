const hands = ["rock", "paper", "scissor"];
let playerScore = 0;
let cpuScore = 0;
let playerChoice = "";
let cpuChoice = "";
const key = "histories";
const olEl = document.querySelector("#ol-el");
const clrBtn = document.querySelector("#clear-btn");
let histories = [];

// WHAT ARE YOU DOING IN THE COODE ???

clrBtn.addEventListener("click", function () {
  localStorage.clear();
  histories = [];
  reCalculateHistoryScore();
  renderHistory();
});
if (localStorage.getItem(key) != null) {
  histories = JSON.parse(localStorage.getItem(key));
  reCalculateHistoryScore();
  renderHistory();
} else {
  localStorage.setItem(key, JSON.stringify(histories));
}

function getHand() {
  let randomIndex = Math.floor(Math.random() * hands.length);
  return hands[randomIndex];
}

function rock() {
  playerChoice = "rock";
  cpuChoice = getHand();
  play();
}

function paper() {
  playerChoice = "paper";
  cpuChoice = getHand();
  play();
}

function scissor() {
  playerChoice = "scissor";
  cpuChoice = getHand();
  play();
}

function play() {
  const cpuChoice = getHand();
  let resultText = "";

  // Showing CPU choice
  document.getElementById("cpuChoice").textContent =
    "🤖 CPU chose: " + cpuChoice;

  // seeing the winner
  if (playerChoice === cpuChoice) {
    resultText = "🤝 It's a tie! You both chose " + playerChoice;
    histories.push(2);
  } else if (
    (playerChoice === "rock" && cpuChoice === "scissor") ||
    (playerChoice === "paper" && cpuChoice === "rock") ||
    (playerChoice === "scissor" && cpuChoice === "paper")
  ) {
    playerScore++;
    histories.push(1);
    resultText = "✅ You win! " + playerChoice + " beats " + cpuChoice;
  } else {
    cpuScore++;
    histories.push(3);
    resultText = "❌ You lose! " + cpuChoice + " beats " + playerChoice;
  }
  localStorage.setItem(key, JSON.stringify(histories));
  renderHistory();

  // refresh
  document.getElementById("result").textContent = resultText;
  document.getElementById("scoreboard").textContent =
    "Player: " + playerScore + " | CPU: " + cpuScore;
}

function reCalculateHistoryScore() {
  playerScore = 0;
  cpuScore = 0;
  for (let i = 0; i < histories.length; i++) {
    if (histories[i] == 1) {
      playerScore++;
    } else if (histories[i] == 3) {
      cpuScore++;
    }
  }
}

function renderHistory() {
  let text = "";
  for (let i = 0; i < histories.length; i++) {
    if (histories[i] == 1) {
      text += '<li class="win">Player win</li>';
    } else if (histories[i] == 2) {
      text += '<li class="tie">Player and CPU tie</li>';
    } else {
      text += '<li class="loss">CPU win</li>';
    }
  }
  olEl.innerHTML = text;
  document.getElementById("scoreboard").textContent =
    "Player: " + playerScore + " | CPU: " + cpuScore;
}
