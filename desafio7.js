// Definitivamente al realizar este ejercicio a traves de prompts y alerts resulto muy sencillo, sin embargo, adquirio complejidad al renderizarlo en html y establecer una conexion funcional entre ambos archivos, y definitivamente me cuestiono si tome la decision adecuada al hacer todo el proceso a traves de JS, se volvio terriblemente complejo al eliminar la construccion de la calculadora en el archivo HTML y realizarlo a traves de innerHTML. 

// En conclusion nada de esto seria posible sin el apoyo de chatGPT y su paciencia para explicar cada proceso de manera entendible. Sin mas subire esto a git y me ire a dormir, antes de llegar a un colapso mental.

solucion = document.getElementById("solucion");

function dia7() {
    solucion.innerHTML = `
    <h3 class="contenido__respuesta">Dia 7</h3><br>
    <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `;
    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia7);
}


function iniciarDia7() {
    solucion.innerHTML = `
        <div class="calculadora__container">
            <div class="calculadora__subcontenedor__view">
                <div class="input">
                    <input type="text" class="preview" id="preview" disabled>
                    <input type="text" class="pantalla" id="pantalla" disabled>
                </div>
            </div>
            <div class="calculadora__subcontenedor__alt">
                <button class="calculadora__btn__alt" id="btnClear">Clear</button>
                <button class="calculadora__btn__alt" id="btnSalir">Salir</button>
            </div>
            ${crearFila(["7","8","9","+"])}
            ${crearFila(["4","5","6","-"])}
            ${crearFila(["1","2","3","*"])}
            ${crearFila([".","0","=","/"])}
        </div>   
    `;

    const pantalla = document.getElementById("pantalla");
    const preview = document.getElementById("preview");

    let numero1 = 0;
    let numero2 = 0;
    let operador;

    function agregar(valor){
        if(["+", "-", "*", "/"].includes(valor)){
            numero1 = parseInt(pantalla.value) || 0;
            operador = valor
            preview.value = `${numero1} ${operador}`;
            pantalla.value = "";
            return
        }

        if (valor == "="){
            resultado();
            return
        }

        pantalla.value += valor;
    }

    function resultado(){
        numero2 = parseInt(pantalla.value) || 0;
        let total;

        switch (operador) {
            case "+": total = numero1 + numero2; break;
            case "-": total = numero1 - numero2; break;
            case "*": total = numero1 * numero2; break;
            case "/": total = numero1 / numero2;break;
            default : total = numero2; break;
        }

        pantalla.value = total;
        preview.value = `${numero1} ${operador} ${numero2} = `;
        numero1 = total;
        numero2 = 0;
    }

    function limpiar(){
        preview.value = "";
        pantalla.value = "";
        numero1 = 0;
        numero2 = 0;
        operador = "";
    }
    
    function salir(){
        limpiar ();
        solucion.innerHTML = "";
    }

    solucion.querySelectorAll(".calculadora__btn").forEach(btn => {
        btn.addEventListener("click", () => agregar(btn.dataset.valor));
    });

    document.getElementById("btnClear").addEventListener("click", limpiar);
    document.getElementById("btnSalir").addEventListener("click", salir);

    function crearFila(valores) {
        return `
            <div class="calculadora__subcontenedor">
                ${valores.map(v => `
                        <button class="calculadora__btn" data-valor="${v}">${v}</button>
                `).join("")}
            </div>
        `        
    }
}