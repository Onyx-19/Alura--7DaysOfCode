console.log("_________________Dia 2__________________________________________");

let nombre = prompt("Cual es tu nombre?");
let edad = prompt("Cuantos años tienes?");
let lenguaje = prompt("Que lenguaje de programacion estas utilizando?");

console.log(`Hola ${nombre}, tienes ${edad} años y ya esta aprendiendo ${lenguaje}.`);

let satisfaccion = parseInt(prompt(`Te gusta estudiar ${lenguaje}? Responde 1 para o 2 para no.`));

if (satisfaccion == 1){
    console.log("Muy bien, sigue estudiando y tendras mucho exito.");    
} else {
    console.log("Oh, que pena... Ya intentaste con otros lenguajes?");
    
}
