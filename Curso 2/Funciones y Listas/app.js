//Variables globales
let NumSecreto = GenerarNumAleatorio(); //Se llama a la función para generar un número aleatorio que se asigna a la variable NumSecreto
let NumUsuario = 0;
let Numintentos = 1;
let intentos = 5;

//Guardar variables en el almacenamiento local
console.log(NumSecreto);

// Asignar texto a los elementos HTML
asignarTextoElemento('h1', 'Juego adivina el número'); //h1 es el título principal del juego
asignarTextoElemento('p', 'Adivina un numero entre 1 y 10. Tienes 5 intentos para acertar.'); //p es la descripción del juego


// Función para asignar texto a un elemento HTML
function asignarTextoElemento(elemento, texto)
{
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function intentoDeUsuario() // Función que se ejecuta al hacer clic en el botón intentar
{
    let NumUsuario = document.getElementById("ValorUser").value;
    console.log(NumUsuario);
    asignarTextoElemento('h2', `Lllevas ${Numintentos} ${Numintentos ==1 ? `intento` : `intentos`}`);

    if(NumUsuario == NumSecreto) // Se ejecuta si el número ingresado por el usuario es igual al número secreto
    {
        asignarTextoElemento(`p`, `🎉¡Felicidades! Has adivinado el número secreto: ${NumSecreto}🎉, lo lograste en ${Numintentos} ${Numintentos ==1 ? `intento` : `intentos`}`);
        limpiarCaja();
        botonesfinal(); 
    }
    else 
    {
        if(NumUsuario < NumSecreto) //Se ejecuta si el número ingresado por el usuario es menor que el número secreto
            {   
            asignarTextoElemento(`p`, `Lo siento, no acertaste el numero😥, es un numero mayor ➕`);
            limpiarCaja();
            }
        else // Se ejecuta si el número ingresado por el usuario es mayor que el número secreto
            {
            asignarTextoElemento(`p`, `Lo siento, no acertaste el numero😥, es un numero menor ➖`);
            limpiarCaja();
            }
            Numintentos++; 
        if (Numintentos == intentos) // Se ejecuta si el número de intentos alcanza el máximo permitido
            {
            asignarTextoElemento(`p`, `Has alcanzado el máximo de intentos permitidos. El número secreto era: ${NumSecreto}`);
            botonesfinal();
            }

        return;
    }
}

function reiniciarJuego() // Función que se ejecuta al hacer clic en el botón reiniciar
{   
Reinicio();
GenerarNumAleatorio();
NumSecreto = GenerarNumAleatorio();
Numintentos = 1;
console.log(NumSecreto);
asignarTextoElemento('h2', ` `);
botoneInicio();
}

function GenerarNumAleatorio() // Función para generar un número aleatorio entre 1 y 10
{
       return  Math.floor(Math.random() *10)+1;
}

function limpiarCaja() // Función para limpiar el valor del usuario en la caja de entrada
{
  document.getElementById("ValorUser").value = "";
}

function Reinicio() // Función para deshabilitar el botón reiniciar
{
asignarTextoElemento('h1', 'Juego adivina el número');
asignarTextoElemento('p', 'Adivina un numero entre 1 y 10. Tienes 5 intentos para acertar.');
botoneInicio();
}

function botoneInicio() // Función para activar el botón de intentar y apagar el botón de reiniciar
{
    document.getElementById("Intentar").removeAttribute("disabled"); // Habilita el botón de intentar
    document.getElementById("reiniciar").setAttribute("disabled", "true"); // Deshabilita el botón de reiniciar
}

function botonesfinal() // Función para deshabilitar el botón de intentar y activar el botón de reiniciar
{
    document.getElementById("Intentar").setAttribute("disabled", "true");
    document.getElementById("reiniciar").removeAttribute("disabled");
}

