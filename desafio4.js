solucion = document.getElementById("solucion");

function dia4(){
    solucion.innerHTML = `
        <h3 class="contenido__respuesta">Dia 4</h3><br>
        <button class="Contenido__iniciar" id="iniciar"> Iniciar </button>
    `;

    let proceso = document.getElementById("iniciar");
    proceso.addEventListener("click", iniciarDia4);
}

function iniciarDia4(){
    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;
    const intentosMaximos = 3;
    
    solicitarNumero();  
    let intentos = 0;
    
    while(intentos < intentosMaximos){
        intentos ++;
        if (numeroAleatorio == numeroUsuario){
            if (intentos > 1){
                solucion.innerHTML = `
                    <h3 class="contenido__respuesta">Dia 4</h3><br>
                    <p class="contenido__respuesta">
                        Felicidades, acertaste el numero secreto en ${intentos} intentos!!!
                    </p>
                `
            } else{
                solucion.innerHTML = `
                    <h3 class="contenido__respuesta">Dia 4</h3><br>
                    <p class="contenido__respuesta">
                        Felicidades, acertaste el numero secreto en ${intentos} intento!!!
                    </p>
                `
            }
            break;
        } else {
            mayorOMenor ();
        }
    }
    
    function solicitarNumero() {
        return numeroUsuario = parseInt(prompt("Ingresa un numero del 1 al 10."));
    }
    
    function mayorOMenor () {
        if (intentos < intentosMaximos){
            if (numeroAleatorio <= numeroUsuario) {
                alert(`El numero ingresado es mayor que el numero secreto, intentalo de nuevo.`);
                solicitarNumero();
            } else{
                alert(`El numero ingresado es menor que el numero secreto, intentalo de nuevo.`);
                solicitarNumero();
            }
        } else {
            solucion.innerHTML = `
                <p class="contenido__respuesta">
                    Game over, el numero secreto era ${numeroAleatorio}. Has consumidos los ${intentos} intentos.
                </p>
            `
        }
    }
}