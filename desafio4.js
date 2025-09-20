function dia4(){

    const numeroAleatorio = Math.floor(Math.random() * 10) + 1;
    const intentosMaximos = 3;
    console.log("numero secreto " + numeroAleatorio);
    
    solicitarNumero();  
    let intentos = 0;
    
    while(intentos < intentosMaximos){
        intentos ++;
        if (numeroAleatorio == numeroUsuario){
            alert(`Felicidades, acertaste el numero en ${intentos} intentos!!!`);
            break;
            // intentos += intentosMaximos;
        } else {
            mayorOMenor ();
            
            if (intentos >= intentosMaximos ) {
                alert (`Game over, el numero era ${numeroAleatorio}. Has consumidos los ${intentos} intentos.`)
            } else {
                solicitarNumero();
            }
        }
    }
    
    function solicitarNumero() {
        return numeroUsuario = parseInt(prompt("Ingresa un numero del 1 al 10."));
    }
    
    function mayorOMenor () {
        if (numeroAleatorio <= numeroUsuario) {
            alert(`El numero ingresado es mayor que el numero secreto, intentalo de nuevo.`);
        } else{
            alert(`El numero ingresado es menor que el numero secreto, intentalo de nuevo.`);
        }
    }
}