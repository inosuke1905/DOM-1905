const gooiknop = document.getElementById("gooiknop");
const resultaatDiv = document.getElementById("resultaat");

var dobbelstenen = [];

function gooiDobbelsteen() {
dobbelstenen = [];

for (var i = 0; i < 5; i++) {
var randomgetal = Math.floor(Math.random() * 6) + 1;
dobbelstenen.push(randomgetal);
resultaatDiv.innerHTML = dobbelstenen;
}
}
gooiknop.onclick = gooiDobbelsteen