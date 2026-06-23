const button = document.querySelector(".button")
const container = document.querySelector(".container")
let count = 0;
button.addEventListener("click", function() {


while (count < 49) {

count++;
const element = document.createElement("div");
element.classList.add("container__item");
element.textContent = count;
container.appendChild(element);
}
});
