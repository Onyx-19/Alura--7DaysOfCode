let solucion = document.getElementById("solucion");

let numeroUn = 1;
let stringUn = '1';

let numeroTreinta = 30;
let stringTreinta = '30';

let numeroDiez = 10;
let stringDiez = '10';

let respuestaUno = "";
let respuestaDiez = "";
let respuestaTreinta = "";


if(numeroUn == stringUn){
    respuestaUno = "Las variables numeroUno y stringUno tienen un mismo valor, pero tipos diferentes.";
} else {
    respuestaUno = 'Las variables numeroUno y stringUno no tienen el mismo valor.';
}

if (numeroTreinta === stringTreinta) {
  respuestaTreinta = 'Las variables numeroTreinta y stringTreinta tienen el mismo valor y el mismo tipo.';
} else {
  respuestaTreinta = 'Las variables numeroTreinta y stringTreinta tienen el mismo valor pero no el mismo tipo.';
}

if (numeroDiez == stringDiez) {
  respuestaDiez = 'Las variables numeroDiez y stringDiez tienen el mismo valor, pero tipos diferentes.';
} else {
  respuestaDiez = 'Las variables numeroDiez y stringDiez no tienen el mismo valor.';
}

function dia1(){
  solucion.innerHTML = " ";
  solucion.innerHTML = `
    <h3 class="contenido__respuesta">Dia 1</h3><br>
    Teniendo como principio el tipo de valor "int" y "string" podemos afirmar que las siguientes columnas contienen valores distintos a pesar de tener datos similares: <br><br>  
    numeroUno = 1 |-/ stringUno = "1" <br> 
    ${respuestaUno}<br><br>
    numeroTreinta = 30 |-/ stringTreinta = '30' <br>
    ${respuestaTreinta}<br><br>
    numeroDiez = 10 |-/ stringDiez = '10' <br>
    ${respuestaDiez}<br>
  `; 
}