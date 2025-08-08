let runs = 0;
let wickets = 0;
let balls = 0;

function updateScore(run) {
  runs += run;
  document.getElementById("runs").innerText = runs;
}

function addWicket() {
  if (wickets < 10) {
    wickets++;
    document.getElementById("wickets").innerText = wickets;
  }
}

function addBall() {
  balls++;
  let overs = Math.floor(balls / 6) + "." + (balls % 6);
  document.getElementById("overs").innerText = overs;
}

function resetScore() {
  runs = 0;
  wickets = 0;
  balls = 0;
  document.getElementById("runs").innerText = runs;
  document.getElementById("wickets").innerText = wickets;
  document.getElementById("overs").innerText = "0.0";
}
