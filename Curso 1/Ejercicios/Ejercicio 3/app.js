alert ("Buen día, bienvenido usuario");

let NumGame = 0;
let NumSecreto = Math.floor(Math.random() * 10) + 0;;
let NumUser = 0;
let Numintentos = 1;
let intentos = 6;
while (NumUser !=NumSecreto)
{
    NumUser = prompt("Por favor, indicame un numero del 0 al 10");

    console.log(NumUser);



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
    Numintentos++;
    NumGame = parseFloat(((350 / Numintentos)*2).toFixed(0));
     if (Numintentos == intentos) 
        {
        alert("Has alcanzado el máximo de intentos permitidos. El número secreto era: " + NumSecreto);
        break; // Sale del bucle si se alcanzan 5 intentos
        }
    
}
if (NumGame >= 100) 
{
    alert(`Felicidades, tu puntaje es mayor a 100✅ ${NumGame} puntos`);
    window.location.href = "pagina_ganador.html"; // Cambia por la ruta de tu página de ganador
}
else 
{
alert(`Lo siento, tu puntaje es menor a 100❌ ${NumGame} puntos`);
window.location.href = "pagina_perdedor.html"; // Cambia por la ruta de tu página de perdedor
}

