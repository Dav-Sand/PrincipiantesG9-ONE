alert ("Bienvenido al juego de adivinanza de números");//Alert se encagra de mostar mensajes emergentes

/*Let son nuestras varibles 
La primera randomiza un número entre 0 y 10, el segundo es el número que el usuario va a ingresar, 
el tercero es la cantidad de intentos, y la cuarta es la palabra vez para el mensaje final*/
let NumSecreto = Math.floor(Math.random() * 10) + 0;
let NumUser = 0;
let Numintentos = 1;
let intentos = 5; //Número máximo de intentos permitidos

/*while es un bucle que se ejecuta mientras la condición sea verdadera
mientras que el signo ! se usa para indicar si en NumUser es diferente a Numsecreto*/
while (NumUser !=NumSecreto){

NumUser = prompt("Por favor, indicame un número del 0 al 10");

console.log(NumUser); //console.log guarda en la consola el número ingresado por el usuario

//if es una estructara que solo se ejecuta si la condición es verdadera, mientras else si es falsa
if (NumUser == NumSecreto) 
    {
    alert(`🎉¡Felicidades! Has adivinado el número secreto: ${NumSecreto}🎉, lo lograste en ${Numintentos} ${Numintentos ==1 ? `intento` : `intentos`}`);
    
    } 
else 
    if(NumUser < NumSecreto)
    {   
    alert("Lo siento, no acertaste el numero😥, es un numero mayor: ");
    }
    else
    {
    alert("Lo siento, no acertaste el numero😥, es un numero menor: ");
    }
    Numintentos++; //Aumenta el contador de intentos en 1 cuando no se acierta
    if (Numintentos == intentos) {
        alert("Has alcanzado el máximo de intentos permitidos. El número secreto era: " + NumSecreto);
        break; // Sale del bucle si se alcanzan 5 intentos
    }

}