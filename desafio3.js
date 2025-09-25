solucion = document.getElementById("solucion");
let alternativa
let camino
respuesta
let textoAdicional

function dia3(){
    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 3</h3><br>
        <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `;

    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia3);
}

function iniciarDia3(){
    let area = prompt("Bienvenido viajero, a continuacion podras escoger un camino entre Front-End (1) y Back-End (2).");
    while (area != 1 && area != 2) {
        alert("Respuesta no valida. Selecciona uno de los caracteres especificados.")
        area = prompt("Bienvenido viajero, a continuacion podras escoger un camino entre Front-End (1) y Back-End (2).");
    }

    if (area == 1) {
        alternativa = prompt("Buscas aprender React (1) o prefieres Vue (2).");

        while(alternativa != 1 && alternativa != 2){
            alert("Respuesta no valida. Selecciona uno de los caracteres especificados.")
            alternativa = prompt("Buscas aprender React (1) o prefieres Vue (2).");
            }
        if (alternativa == 1) {
                alternativa = "React"
            } else {
                alternativa = "Vue"
            }
        area = "Front-end"
        eleccion();
    } else {
        alternativa = prompt("Buscas aprender C# (1) o prefieres Java (2).");
        while(alternativa != 1 && alternativa != 2){
            alert("Respuesta no valida. Selecciona uno de los caracteres especificados.")
            alternativa = prompt("Buscas aprender C# (1) o prefieres Java (2).");
        }
        if(alternativa == 1){
            alternativa = "C#"
        } else{
            alternativa = "Java"
        }
        area = "Back-end"
        eleccion();
    } 

    
    let agregar = prompt(`Ingresa una tecnologia que te gustaria aprender, si por ahora no sabes de ninguna ingresa "ok".`);
    let tecnologia = []

    while (agregar != "ok") {
        tecnologia.push(agregar);
        agregar = prompt(`Deseas agregar alguna otra tecnologia? Si tu respuesta es no, escribe "ok".`);
    }

    if(tecnologia.length == 0){
        textoAdicional = "";
    } else{
        textoAdicional = `Te dejo un listado como recordatorio de las tecnologias por las que sientes algun tipo de interes: <br><span class="respuesta_resaltada">${tecnologia}.</span><br><br>`;
    }

    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 3</h3><br>
        <p>
            Veo con alegria que has trazado tu camino iniciando tus estudios en <span class="respuesta_resaltada">${area}</span>, aprender logica a traves de <span class="respuesta_resaltada">${alternativa}</span> es un gran paso ya que te permite conocer los fundamentos de tu campo y al convertirte en <span class="respuesta_resaltada">${camino}</span> llegaran a tu vida grandes oportunidades laborales.<br><br> <span class="respuesta_resaltada">${respuesta}</span><br><br>
            ${textoAdicional}
            Buena suerte en tu camino.
        </p>
    `
    function eleccion() {
        camino = prompt(`Que buena eleccion, te gustaria continuar especializandote en ${area} (1) o preferirias dominar ambas areas y ser Full stack (2).`);
                
        while (camino != 1 && camino != 2) {   
            alert("Debes ingresar un camino valido");
            camino = prompt(`Que buena eleccion, te gustaria continuar especializandote en ${area} (1) o preferirias dominar ambas areas y ser Full stack (2).`);
        }
        if (camino == 1){
            respuesta = `Al especializarte en ${area} podras profundizar de lleno en los fundamentos de tu campo, y a medida que superes los distintos retos adquririras experiencia hasta convertirte en un programador ${area} senior.`;
            camino = "Especialista";
        } else {
            respuesta = "Al convertirte en Full-stack combinaras lo mejor de ambos mundos, ofreciendo versatilidad para diseñar, desarrollar y liderar proyectos de principio a fin.";
            camino = "Fullstack"
        }
    }
}