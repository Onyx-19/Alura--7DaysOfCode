
function dia3(){

    let area = prompt("Bienvenido viajero, a continuacion podras escoger un camino entre Front-End (1) y Back-End (2).");
    
    //2
    if (area == 1) {
        prompt("Buscas aprender React (1) o prefieres Vue (2).");
    eleccion();
    } else {
        prompt("Buscas aprender C# (1) o prefieres Java (2).");
        eleccion();
    } 

//3
    function eleccion() {
        let camino = prompt("Que buena eleccion, te gustaria continuar especializandote en el area elegida (1) o preferirias dominar ambas areas y ser full stack (2).");

        if (camino == 1 ){
            alert("Al especializarte podras profundizar de lleno en el area de tu eleccion con un nivel avanzado.");
        } else {
            alert("Al ser full stack podras manejar lo mejor de los dos mundos en un nivel intermedio.");   
        }
    }

    let tecnologia = []
    let respuesta = prompt("En que tecnologias te gustaria especializarte?"); 
    tecnologia.push(respuesta);

    let agregar = prompt(`Deseas agregar alguna otra tecnologia? Si no escribe "ok".`);

    while (agregar != "ok") {
        tecnologia.push(agregar);
        agregar = prompt(`Deseas agregar alguna otra tecnologia? Si no escribe "ok".`);
    }

    alert(tecnologia);
}