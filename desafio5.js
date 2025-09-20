function dia5(){

    
    let articulos = [ ];
    let grupos = { frutas: [], lacteos: [], congelados: [], dulces: [], verduras: [], otro:[] }
    let categorias = ["frutas", "lacteos", "congelados", "dulces", "verduras", "otro"];
    
    inicio();
    
    while (pregunta != "no"){
        if (pregunta == "si"){
            let concepto = prompt("Que articulo deseas agregar?");
        articulos.push(concepto);

        let seleccion = prompt(`Ingresa un numero en base a la categoria del articulo: 
            \n 1. ${categorias[0]}. \n 2. ${categorias[1]}. \n 3. ${categorias[2]}. \n 4. ${categorias[3]}. \n 5. ${categorias[4]}. \n 6. ${categorias[5]}.`);
            //Preguntar si se puede simplificar el prompt y hacerlo sostenible.
            
        let categoria = categorias[seleccion - 1];
        
        if (seleccion < 1 || seleccion > categorias.length){
            alert(`Valor no valido, el articulo se agrego a la categoria 6 "Otro".`);
            grupos["otro"].push(concepto);
        } else{
            grupos[categoria].push(concepto);
        }
        
        inicio();
        } else {
            alert("Valor no valido, intentelo de nuevo.");
            inicio();
        }
    }

    if (articulos.length == 0){
        alert(`No se han agregado articulos.`)
    } else {
        let resultado = "Lista de compras: \n\n";

        for(let categoria in grupos) {
            let lista = grupos[categoria];
            if(lista.length > 0){
                resultado += `${categoria}: ${lista.join(", ")} \n`;
            } else {
                resultado += `${categoria}: \n`;
            }
        }
        alert(resultado );
    }

    function inicio(){
        return pregunta = prompt("Deseas agregar un nuevo articulo a la canasta? \n si / no");
    }


// Tener en cuenta para realizar correccione y ajustes en el futuro
}