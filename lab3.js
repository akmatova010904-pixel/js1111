document.body.style.backgroundColor = "#333";
document.body.style.color = "white";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.textAlign = "center";
document.body.style.paddingTop = "50px";
let userName = prompt("Введите ваше имя:");

let greeting = document.createElement("h1");
greeting.textContent = `Привет, ${userName}!`;

document.body.appendChild(greeting);
