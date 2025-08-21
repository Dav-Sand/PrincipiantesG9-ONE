let titulo = document.querySelector('h1');
let cuidad = 0;



titulo.innerHTML = 'Hora del desafio';


function console() 
{
    alert('El boton fue clickeado');
}

function Alert()
{
    alert(`Yo amo JS`)
}

function Prompt()
{
    cuidad = prompt(`Indicame una cuidad de México`);
    alert(`Estuve en la cuidad de ${cuidad} y me acorde de ti `);
}

function Suma() 
{
    let num1 = parseInt(prompt("Ingresa el primer número:"));
    let num2 = parseInt(prompt("Ingresa el segundo número:"));
    let resultado = num1 + num2;
    alert(`El resultado de la suma es: ${resultado}`);
}