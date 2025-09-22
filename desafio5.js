solucion = document.getElementById("solucion");

function dia5(){
    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 5</h3><br>
        <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `;

    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia5);
}

function iniciarDia5() {
    let frutas = [];
    let lacteos = [];
    let dulces = [];
    let congelados = [];
    let otro = [];  
    
    let comida = "";
    let categoria = "";
    let conceptos = 0;

    inicio();
    
    while (pregunta != "no") {
        console.log(conceptos);
        conceptos ++;
        console.log(conceptos);
        while (pregunta != "si" && pregunta != "no") {
            alert("Valor invalido, intentalo nuevamente.")
            inicio();            
        }

        if (pregunta == "si"){
            comida = prompt("Que articulo deseas agregar?")

            while (comida.length == 0) {
                alert("No puedes dejar el campo vacio, ingresa un articulo.")
                comida = prompt("Que articulo deseas agregar?")
            }

            categoria = parseInt(prompt("A que categoria pertenece el articulo?\n (Ingresa el valor numerico correspondiente)\n 1. Frutas \n 2. Lacteos \n 3. Dulces \n 4. Congelados \n 5. Otros"));

            switch (categoria) {
                case 1:
                    frutas.push(comida);
                    break;
                case 2:
                    lacteos.push(comida);
                    break;
                case 3:
                    dulces.push(comida);
                    break;
                case 4:
                    congelados.push(comida);
                    break;
                case 5: 
                    otro.push(comida);
                    break;
                default:
                    alert(`La respuesta no es valida, se ha añadido el articulo a "Otros".`);
                    otro.push(comida);
                    break;
            }

            inicio()
        }
    }

    if(conceptos == 0){
        solucion.innerHTML = `
        <p class="respuesta_resaltada">
            No se han añadido articulos
        </p>   
        `;
    } else{
        solucion. innerHTML = `
            <p class="lista__compras">
                Lista de compras:<br><br>
                Frutas: ${frutas}.<br>
                Lácteos: ${lacteos}.<br>
                Dulces: ${dulces}.<br>
                Congelados: ${congelados}.<br>
                Otros: ${otro}.    
            </p>
        `;
    }

    function inicio(){
        return pregunta = prompt("Deseas agregar un nuevo articulo a la canasta? \n Si / No"); 
    }
}