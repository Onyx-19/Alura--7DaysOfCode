solucion = document.getElementById("solucion");

function dia5_6(){
    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 5 y 6</h3><br>
        <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `;
    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia5_6);
}

function iniciarDia5_6() {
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
        conceptos ++;
        while (pregunta != "si" && pregunta != "no" && pregunta != "borrar") {
            alert("Valor invalido, intentalo nuevamente.")
            inicio();            
        }

        if (pregunta == "si"){
            comida = prompt("Que articulo deseas agregar?")
            while (comida.length == 0) {
                alert("No puedes dejar el campo vacio, ingresa un articulo.");
                comida = prompt("Que articulo deseas agregar?");
            }

            seleccionCategoria();

            if (categoria == 1){
                frutas.push(comida);
            } else if (categoria == 2){
                lacteos.push(comida);
            } else if (categoria == 3){
                dulces.push(comida);
            } else if (categoria == 4){
                congelados.push(comida);
            } else {
                otro.push(comida);
                alert(`La respuesta no es valida, se ha añadido el articulo a "Otros".`);
            }
            inicio();
            
        } else if (pregunta == "borrar") {
            if (frutas.length == 0 && lacteos.length == 0 && dulces.length == 0 && congelados.length == 0 && otro.length == 0) {
                alert("La lista de compras esta vacia");
                inicio();
            } else {
                comida = prompt(`A continuacion podras visualizar los articulos en la lista de compras:\n\n 1. Frutas: ${frutas}.\n 2. Lácteos: ${lacteos}.\n 3. Dulces: ${dulces}.\n 4. Congelados: ${congelados}.\n 5. Otros: ${otro}.\n\n Ingresa el nombre del articulo a eliminar...`);

                if (frutas.indexOf(comida) != -1 ){
                    frutas.splice(frutas.indexOf(comida) -1);
                    alert(`El articulo ${comida} ha sido eliminado`);
                    conceptos --;
                } else if (lacteos.indexOf(comida) != -1 ){
                    lacteos.splice(lacteos.indexOf(comida) -1);
                    alert(`El articulo ${comida} ha sido eliminado`);
                    conceptos --;
                } else if (dulces.indexOf(comida) != -1 ){
                    dulces.splice(dulces.indexOf(comida) -1);
                    alert(`El articulo ${comida} ha sido eliminado`);
                    conceptos --;
                } else if (congelados.indexOf(comida) != -1 ){
                    congelados.splice(congelados.indexOf(comida) -1);
                    alert(`El articulo ${comida} ha sido eliminado`);
                    conceptos --;
                } else if (otro.indexOf(comida) != -1 ){
                    otro.splice(otro.indexOf(comida) -1);
                    alert(`El articulo ${comida} ha sido eliminado`);
                    conceptos --;
                } else {
                    alert("No se ha encontrado el articulo.")
                }
                inicio()
            }
        }
    }

    if(conceptos == 0){
        solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 5 y 6</h3><br>
        <p class="respuesta_resaltada">
            No se han añadido articulos.
        </p>   
        `;
    } else{
        listarArticulos();
    }

    function inicio(){
        if (conceptos == 0) {
            return pregunta = prompt("Deseas agregar un nuevo articulo a la canasta? \n Si / No"); 
        } else {
            return pregunta = prompt(`Deseas agregar un nuevo articulo a la canasta? \n Si / No \n\n Si deseas eliminar algun articulo escribe "borrar".`); 
        }
    }

    function seleccionCategoria() {
        categoria = parseInt(prompt("A que categoria pertenece el articulo?\n (Ingresa el valor numerico correspondiente)\n 1. Frutas \n 2. Lacteos \n 3. Dulces \n 4. Congelados \n 5. Otros"));
    }

    function listarArticulos() {
        solucion. innerHTML = `
            <h3 class="contenido__respuesta">Dia 5 y 6</h3><br>
            <p class="lista__compras">
                Lista de compras:<br><br>
                Frutas:<br> ${frutas}.<br><br>
                Lácteos:<br> ${lacteos}.<br><br>
                Dulces:<br> ${dulces}.<br><br>
                Congelados:<br> ${congelados}.<br><br>
                Otros:<br> ${otro}.<br><br> 
            </p>
        `;
    }
}