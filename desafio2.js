solucion = document.getElementById("solucion");
let respuesta;

function dia2(){
    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 2</h3><br>
        <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `; 
    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia2);
}

function iniciarDia2() {
    solucion.innerHTML = " ";

    let nombre = prompt("Cual es tu nombre?");
    while (nombre == null || nombre.trim() === ""){
        alert("Ingresa un nombre valido");
        nombre = prompt("Cual es tu nombre?");
    }
    
    let edad = prompt("Cuantos años tienes?");
    while (edad < 1 || edad > 150) {
        alert("ingresa una edad valida");
        edad = prompt("Cuantos años tienes?");
    }

    let lenguaje = prompt("Que lenguaje de programacion estas utilizando?");
    while (lenguaje == null || lenguaje.trim() === ""){
        alert("Ingresa un lenguaje valido");
        lenguaje = prompt("Que lenguaje de programacion estas utilizando?");
    }

    let satisfaccion = parseInt(prompt(`Te gusta estudiar ${lenguaje}? Responde 1 para si o 2 para no.`));
    while (satisfaccion != 1 && satisfaccion != 2) {
        alert("Selecciona uno de los caracteres especificados.")
        satisfaccion = parseInt(prompt(`Te gusta estudiar ${lenguaje}? Responde 1 para si o 2 para no.`));
    }

    if (satisfaccion == 1){
        respuesta = "Muy bien, sigue estudiando y tendras mucho exito.";
    } else {
        respuesta = "Oh, que pena... Ya intentaste con otros lenguajes?";
    }

    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 2</h3><br>
        Hola ${nombre}, tienes ${edad} años y ya estas aprendiendo ${lenguaje}.<br><br>
        ${respuesta}
    `;
}