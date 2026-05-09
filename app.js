// ===============================
// CALCULADORA TIRO PARABÓLICO
// ===============================

const gravedad = 9.81;

// ===============================
// OBTENER DATOS
// ===============================

function obtenerDatos() {

    let vo = parseFloat(document.getElementById("vo").value);

    const voUnit =
        parseFloat(document.getElementById("voUnit").value);

    let angulo =
        parseFloat(document.getElementById("angulo").value);

    const anguloUnit =
        document.getElementById("anguloUnit").value;

    let alturaInicial =
        parseFloat(document.getElementById("alturaInicial").value);

    const alturaUnit =
        parseFloat(document.getElementById("alturaUnit").value);

    let tiempo =
        parseFloat(document.getElementById("tiempo").value);

    // ===========================
    // VALIDACIONES
    // ===========================

    if (isNaN(vo)) vo = 0;
    if (isNaN(angulo)) angulo = 0;
    if (isNaN(alturaInicial)) alturaInicial = 0;
    if (isNaN(tiempo)) tiempo = 0;

    // ===========================
    // CONVERSIONES
    // ===========================

    vo = vo * voUnit;

    alturaInicial =
        alturaInicial * alturaUnit;

    // Convertir a radianes
    if (anguloUnit === "deg") {

        angulo =
            angulo * (Math.PI / 180);

    }

    return {

        vo,
        angulo,
        alturaInicial,
        tiempo

    };

}

// ===============================
// MOSTRAR RESULTADO
// ===============================

function mostrarResultado(texto) {

    const resultado =
        document.getElementById("resultado");

    resultado.innerHTML = texto;

}

// ===============================
// ALTURA MÁXIMA
// ===============================

function calcularAlturaMaxima() {

    const datos = obtenerDatos();

    const voY =
        datos.vo * Math.sin(datos.angulo);
        

    const hmax =
        (voY * voY)  / (2 * gravedad);

    mostrarResultado(
        `
        Altura Máxima:
        <br><br>
        ${hmax.toFixed(2)} m
        `
    );

}

// ===============================
// ALCANCE HORIZONTAL
// ===============================

function calcularAlcance() {

    const datos = obtenerDatos();

    const alcance =
        (Math.pow(datos.vo, 2) *
            Math.sin(2 * datos.angulo))
        / gravedad;

    mostrarResultado(
        `
        Alcance Horizontal:
        <br><br>
        ${alcance.toFixed(2)} m
        `
    );

}

// ===============================
// TIEMPO TOTAL DE VUELO
// ===============================

function calcularTiempoVuelo() {

    const datos = obtenerDatos();

    const tiempo =
        (2 *
            datos.vo *
            Math.sin(datos.angulo))
        / gravedad;

    mostrarResultado(
        `
        Tiempo Total:
        <br><br>
        ${tiempo.toFixed(2)} s
        `
    );

}

// ===============================
// VELOCIDAD HORIZONTAL
// ===============================

function calcularVelocidadX() {

    const datos = obtenerDatos();

    const vx =
        datos.vo *
        Math.cos(datos.angulo);

    mostrarResultado(
        `
        Velocidad Horizontal:
        <br><br>
        ${vx.toFixed(2)} m/s
        `
    );

}

// ===============================
// VELOCIDAD VERTICAL
// ===============================

function calcularVelocidadY() {

    const datos = obtenerDatos();

    const vy =
        (datos.vo *
            Math.sin(datos.angulo))
        - (gravedad * datos.tiempo);

    mostrarResultado(
        `
        Velocidad Vertical:
        <br><br>
        ${vy.toFixed(2)} m/s
        `
    );

}

// ===============================
// LIMPIAR CAMPOS
// ===============================

function limpiarCampos() {

    document.getElementById("vo").value = "";

    document.getElementById("angulo").value = "";

    document.getElementById("alturaInicial").value = "";

    document.getElementById("tiempo").value = "";

    mostrarResultado("Esperando cálculo...");

}

// ===============================
// ANIMACIÓN SIMPLE
// ===============================

const canvas =
    document.getElementById("animCanvas");

const ctx =
    canvas.getContext("2d");

canvas.width = 800;
canvas.height = 300;

function dibujarTrayectoria() {

    const datos = obtenerDatos();

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    ctx.beginPath();

    let escala = 5;

    for (let t = 0; t <= 10; t += 0.1) {

        const x =
            datos.vo *
            Math.cos(datos.angulo) *
            t;

        const y =
            (datos.vo *
                Math.sin(datos.angulo) *
                t)
            -
            (0.5 *
                gravedad *
                t *
                t);

        const drawX =
            50 + x * escala;

        const drawY =
            canvas.height - 50 - y * escala;

        if (t === 0) {

            ctx.moveTo(drawX, drawY);

        } else {

            ctx.lineTo(drawX, drawY);

        }

    }

    ctx.strokeStyle = "#4af0b0";
    ctx.lineWidth = 3;
    ctx.stroke();

}

// ===============================
// REDIBUJAR AUTOMÁTICO
// ===============================

document
    .querySelectorAll("input")
    .forEach(input => {

        input.addEventListener(
            "input",
            dibujarTrayectoria
        );

    });

dibujarTrayectoria();