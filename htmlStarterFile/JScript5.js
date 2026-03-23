const gooiknop = document.getElementById("gooiknop");
const resultaatDiv = document.getElementById("resultaat");
const tellingDiv = document.getElementById("telling");
let dobbelstenen = [];

function gooiDobbelsteen() {
    dobbelstenen = [];

    for (let i = 0; i < 5; i++) {
        const randomgetal = Math.floor(Math.random() * 6) + 1;
        dobbelstenen.push(randomgetal);
    }

    resultaatDiv.innerHTML = "Je gooide: " + dobbelstenen.join(", ");

    let tekst = "Jouw tellingen:<br>";
    for (let i = 1; i <= 6; i++) {
        tekst += "telling  " + i +": " + countNumber(i) + "<br>";
    }

    tellingDiv.innerHTML = tekst;
}

function countNumber(getal) {
    let teller = 0;
    for (let i = 0; i < dobbelstenen.length; i++) {
        if (dobbelstenen[i] === getal) {
            teller++;
        }
    }
    return teller;
}

gooiknop.onclick = gooiDobbelsteen;