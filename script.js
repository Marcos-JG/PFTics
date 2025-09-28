const palabras = ["javascript", "ahorcado", "programa", "vector", "computadora",
                  "html", "css", "navegador", "codigo", "teclado", 
                  "pantalla", "mouse", "internet", "desarrollo", "web",
                  "servidor", "cliente", "funcion", "variable", "constante"];

let palabra = palabras[Math.floor(Math.random() * palabras.length)];
let letrasCorrectas = [];
let intentos = 0;

const contenedorPalabra = document.getElementById("palabra");
contenedorPalabra.innerHTML = palabra.split("").map(_ => "_").join(" ");
const contenedorBotones = document.getElementById("letras");
const abecedario = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";

abecedario.split("").forEach(letra => {
    let btn = document.createElement("button");
    btn.textContent = letra;
    btn.addEventListener("click", () => jugar(letra.toLowerCase(), btn));
    contenedorBotones.appendChild(btn);
});
function jugar(letra, boton) {
    boton.disabled = true;
    if (palabra.includes(letra)) {
        letrasCorrectas.push(letra);
        mostrarPalabra();
        verificarVictoria();
    } else {
        intentos++;
        dibujar(intentos);
        if (intentos === 7) gameOver(false);
    }
}
function mostrarPalabra() {
    contenedorPalabra.innerHTML = palabra.split("")
        .map(l => letrasCorrectas.includes(l) ? l : "_")
        .join(" ");
}
function verificarVictoria() {
    if (!contenedorPalabra.innerHTML.includes("_")) {
        gameOver(true);
    }
}
function gameOver(ganador) {
    if (ganador) {
        alert(`¡Ganaste! Adivinaste la palabra "${palabra}" en ${intentos} intentos.`);
    } else {
        alert(`Perdiste. La palabra era: "${palabra}".`);
    }
    location.reload();
}
function dibujar(intento) {
    const canvas = document.getElementById("ahorcado");
    const ctx = canvas.getContext("2d");
    ctx.lineWidth = 2;

    switch(intento) {
        case 1: ctx.arc(100, 50, 20, 0, Math.PI*2); ctx.stroke(); break;
        case 2: ctx.moveTo(100,70); ctx.lineTo(100,120); ctx.stroke(); break;
        case 3: ctx.moveTo(100,120); ctx.lineTo(80,150); ctx.stroke(); break;
        case 4: ctx.moveTo(100,120); ctx.lineTo(120,150); ctx.stroke(); break;
        case 5: ctx.moveTo(100,80); ctx.lineTo(80,110); ctx.stroke(); break;
        case 6: ctx.moveTo(100,80); ctx.lineTo(120,110); ctx.stroke(); break;
        case 7: ctx.moveTo(60,10); ctx.lineTo(140,10); ctx.stroke(); 
    }
}
