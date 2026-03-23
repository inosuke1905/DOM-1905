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

    resultaatDiv.innerHTML = "Gooi: " + dobbelstenen.join(", ");

   const cijfer = 3;
    const hoeveelheid = countNumber(cijfer);
    tellingDiv.innerHTML =cijfer + ": " + hoeveelheid ;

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