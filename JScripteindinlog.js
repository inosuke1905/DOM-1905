function login() {
  const u = document.getElementById("username").value;
  const t = document.getElementById("tussenvoegsel").value;
  const s = document.getElementById("surname").value;
  const msg = document.getElementById("msg");
 
  if (u === "Said" && t === "Efe" && s === "Aslan") {
    msg.textContent = "Welkom Said";
  } else {
    msg.textContent = "Jij bent niet Said";
  }
}