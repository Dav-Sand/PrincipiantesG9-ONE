
let nombre =0;
let Valor = 0;
let ValorFinal = 0;

nombre = prompt("Para poder inicar indicame tu nombre: ");

console.log(nombre);

alert(`Hola ${nombre}, bienvenido al sistema bancario`);



Valor = prompt("Por favor, indicame el valor que deseas depositar:");

console.log(Valor);

ValorFinal = (Valor * 3.75).toFixed(0);

alert(`Perfecto, ${nombre}, el valor que has depositado es: $${Valor} y el valor final en pesos méxicanos dentro de tu cuenta es: $${ValorFinal} mxn`);