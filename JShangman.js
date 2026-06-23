let woord = "";
let geradenLetters = [];
let attempts = 3;

function startSpel() {
  woord = document.getElementById("woordinput").value.toLowerCase();
  geradenLetters = [];
  attempts = 3;

  document.getElementById("schermwoord").style.display = "none";
  document.getElementById("schermspel").style.display = "block";

  updateScherm();
}

function raadLetter() {
  let input = document.getElementById("letterinput");
  let letter = input.value.toLowerCase();
  input.value = "";

  if (letter === "" || geradenLetters.includes(letter)) {
    return;
  }

  geradenLetters.push(letter);

  if (!woord.includes(letter)) {
    attempts = attempts - 1;
  }

  updateScherm();
}

function updateScherm() {
  let zichtbaarWoord = "";

  for (let letter of woord) {
    if (geradenLetters.includes(letter)) {
      zichtbaarWoord += letter + " ";
    } else {
      zichtbaarWoord += "_ ";
    }
  }

  document.getElementById("streepjes").textContent = zichtbaarWoord;
  document.getElementById("attempts").textContent = "attempts: " + attempts;

  if (attempts === 0) {
    document.getElementById("bericht").textContent =
      "Fout! Het juiste woord was: " + woord;
  }

  if (!zichtbaarWoord.includes("_")) {
    document.getElementById("bericht").textContent =
      "Success";
  }
}
