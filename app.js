
// VARIABLES DEL JUEGO// 

let segundos = 60;
let intervalo = null;
let juegoActivo = false;
let score = 0;
let racha = 0;
let dificultad = 2;


// ELEMENTOS DEL DOM /

let botonStart = document.getElementById("startboton");
let botonPlay = document.getElementById("playBoton");
let textoTime = document.getElementById("time");
let textoScore = document.getElementById("score");
let descrption = document.getElementById("Description");
let cambiarFondo = document.getElementById("gameArea");
let contenedorRunas = document.getElementById("runasContainer");


// RECURSOS (IMÁGENES / SONIDO)//
let imgPlay = "Imagenes/BotonPlay.png";
let imgPause = "Imagenes/BotonPause.png";

let sonidoAcierto = new Audio("Sonidos/acierto.mp3");
let sonidoFallo = new Audio("Sonidos/fallo.mp3");


// ========================================
// DATOS DEL JUEGO
// ========================================

let runas = [
    "Imagenes/Runas-magenta/Runa-1.png",
    "Imagenes/Runas-magenta/Runa-2.png",
    "Imagenes/Runas-magenta/Runa-3.png",
    "Imagenes/Runas-magenta/Runa-4.png",
    "Imagenes/Runas-magenta/Runa-5.png",
    "Imagenes/Runas-magenta/Runa-6.png",
    "Imagenes/Runas-magenta/Runa-7.png",
    "Imagenes/Runas-magenta/Runa-8.png",
    "Imagenes/Runas-magenta/Runa-9.png",
    "Imagenes/Runas-magenta/Runa-10.png",
];

let runaObjetivo = "";


// ========================================
// FUNCIONES DE INTERFAZ (UI)
// ========================================

function mostrarInstrucciones() {
    descrption.style.display = "block";

    descrption.innerHTML = `
        <p>
        HOW TO PLAY<br><br>
        Find the correct rune<br>
        Click it before time runs out<br>
        Wrong rune = lose time<br><br>
        Good luck...
        </p>
    `;
}


// ========================================
// EVENTO START
// ========================================

botonStart.addEventListener("click", function () {

    // Reset posición botón
    botonPlay.style.position = "absolute";
    botonPlay.style.bottom = "10px";
    botonPlay.style.right = "10px";

    botonPlay.style.left = "";
    botonPlay.style.top = "";
    botonPlay.style.transform = "";

    botonPlay.style.opacity = "0.5";
    botonPlay.style.zIndex = "10";

    botonStart.style.display = 'none';

    mostrarInstrucciones();

    botonPlay.style.display = "block";

    cambiarFondo.style.backgroundImage = "url('Imagenes/background_1.png')";
    cambiarFondo.style.backgroundSize = "cover";
    cambiarFondo.style.backgroundPosition = "center";

    botonPlay.classList.remove("boton-start");
    botonPlay.classList.add("boton-play");
});


// ========================================
// EVENTO PLAY / PAUSE
// ========================================

botonPlay.addEventListener("click", function () {

    contenedorRunas.style.opacity = "1";
    cambiarFondo.style.transform = "scale(1)";

    botonPlay.style.backgroundImage = "url('./Imagenes/boton_play.png')";
    descrption.style.display = "none";

    if (!juegoActivo) {

        // Reset visual
        cambiarFondo.style.backgroundImage = "url('./Imagenes/background_1.png')";
        contenedorRunas.style.opacity = "1";
        cambiarFondo.style.transform = "scale(1)";
        cambiarFondo.style.filter = "brightness(1)";

        juegoActivo = true;
        botonPlay.style.backgroundImage = "url('./Imagenes/boton_pause.png')";

        generarRunas();

        intervalo = setInterval(function() {

            segundos--;

            if (segundos <= 10) {
                textoTime.style.color = "red";
            }

            let minutos = Math.floor(segundos / 60);
            let segRestantes = segundos % 60;

            if (segRestantes < 10) {
                segRestantes = "0" + segRestantes;
            }

            textoTime.innerHTML = minutos + ":" + segRestantes;

            if (segundos <= 0) {
                clearInterval(intervalo);
                juegoActivo = false;
                terminarJuego();
            }

        }, 1000);

    } else {

        // PAUSA
        juegoActivo = false;
        botonPlay.style.backgroundImage = `url(${imgPlay})`;
        botonPlay.style.backgroundImage = "url('./Imagenes/boton_pause.png')";
        clearInterval(intervalo);
    }
});


// ========================================
// GENERAR RUNAS
// ========================================

function generarRunas() {

    contenedorRunas.innerHTML = "";

    contenedorRunas.style.display = "grid";
    contenedorRunas.style.gridTemplateColumns = "repeat(5, 1fr)";
    contenedorRunas.style.gap = "10px";
    contenedorRunas.style.justifyItems = "center";
    contenedorRunas.style.alignItems = "center";
    contenedorRunas.style.marginBottom = "20px";
    contenedorRunas.style.background = "rgba(0,0,0,0.3)";
    contenedorRunas.style.padding = "10px";
    contenedorRunas.style.borderRadius = "10px";
    contenedorRunas.style.width = "100%";

    // Runa objetivo
    let objetivoIndex = Math.floor(Math.random() * runas.length);
    runaObjetivo = runas[objetivoIndex];

    document.getElementById("objective").innerHTML =
        `<img src="${runaObjetivo}" style="max-width:100%; max-height:100%;">`;

    let runasEnPantalla = [runaObjetivo];

    let cantidadRunas = 6 + dificultad * 2;

    while (runasEnPantalla.length < cantidadRunas) {
        let r = runas[Math.floor(Math.random() * runas.length)];

        if (!runasEnPantalla.includes(r)) {
            runasEnPantalla.push(r);
        }
    }

    runasEnPantalla.sort(() => Math.random() - 0.5);

    // Crear imágenes
    runasEnPantalla.forEach(r => {

        let img = document.createElement("img");
        img.src = r;
        img.classList.add("runa");
        img.style.width = "90px";

        img.dataset.tipo = r;

        img.addEventListener("click", function() {

            if (img.dataset.tipo === runaObjetivo) {

                score++;
                racha++;

                sonidoAcierto.currentTime = 0;
                sonidoAcierto.play();

                cambiarFondo.classList.add("flash-acierto");
                setTimeout(() => {
                    cambiarFondo.classList.remove("flash-acierto");
                }, 300);

                if (score % 10 === 0) {
                    dificultad++;
                }

                if (racha === 5) {

                    let combo = document.createElement("div");
                    combo.innerText = "COMBO x5!";
                    combo.classList.add("combo-texto", "combo-anim");

                    cambiarFondo.appendChild(combo);

                    setTimeout(() => {
                        combo.remove();
                    }, 900);

                    cambiarFondo.style.boxShadow = "0 0 60px #ab1c9d";

                    setTimeout(() => {
                        cambiarFondo.style.boxShadow = "";
                    }, 300);

                    score += 5;
                    segundos += 5;
                    racha = 0;

                    textoScore.innerHTML = score;
                }

                textoScore.innerHTML = score;

                textoScore.classList.add("score-pop");

                setTimeout(() => {
                    textoScore.classList.remove("score-pop");
                }, 200);

                img.style.transform = "scale(1.3)";
                img.style.transition = "0.1s";

                setTimeout(() => {
                    img.style.transform = "scale(1)";
                }, 100);

                setTimeout(() => {
                    generarRunas();
                }, 150);

            } else {

                segundos -= 2;
                racha = 0;

                textoScore.innerHTML = score;

                sonidoFallo.currentTime = 0;
                sonidoFallo.play();

                cambiarFondo.classList.add("shake");

                setTimeout(() => {
                    cambiarFondo.classList.remove("shake");
                }, 200);

                if (racha === 0) {
                    segundos -= 1;
                }

                img.style.filter = "brightness(2)";

                setTimeout(() => {
                    img.style.filter = "brightness(1)";
                }, 100);
            }
        });

        contenedorRunas.appendChild(img);
    });
}


// ========================================
// GAME OVER
// ========================================

function terminarJuego() {

    descrption.style.opacity = "0";

    setTimeout(() => {
        descrption.style.opacity = "1";
        descrption.style.transition = "1s";
    }, 100);

    cambiarFondo.style.transform = "scale(1.05)";

    setTimeout(() => {
        cambiarFondo.style.transform = "scale(1)";
    }, 200);

    cambiarFondo.style.backgroundImage = "url('./Imagenes/background_prueba.png')";

    contenedorRunas.innerHTML = "";

    botonPlay.style.position = "absolute";
    botonPlay.style.left = "50%";
    botonPlay.style.top = "85%";
    botonPlay.style.transform = "translate(-50%, -50%)";
    botonPlay.style.backgroundImage = "url('./Imagenes/boton_start.png')";

    descrption.style.display = "block";

    descrption.innerHTML = `
        <p style="
            font-size:40px;
            color:#ff2e2e;
            text-shadow:
            0 0 10px #ff0000,
            0 0 20px #ff0000,
            0 0 40px #ff0000;
            margin-bottom:20px;
        ">
        GAME OVER
        </p>

        <p style="font-size:16px;">
        SCORE: ${score}<br><br>
        Press START
        </p>
    `;

    descrption.style.opacity = "0";

    setTimeout(() => {
        descrption.style.transition = "1s";
        descrption.style.opacity = "1";
    }, 100);

    contenedorRunas.style.opacity = "0.2";

    botonPlay.style.transform = "translate(-50%, -50%) scale(1.2)";

    segundos = 60;
    score = 0;
    racha = 0;

    textoScore.innerHTML = score;
    textoTime.innerHTML = "00:00";
}
