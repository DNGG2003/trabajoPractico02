/*Dificultad:  🟢🟡
14- Realiza un script que pida una cadena de texto y lo muestre poniendo el signo – entre cada carácter sin usar el método replace. Por ejemplo, si tecleo “hola qué tal”, deberá salir “h-o-l-a- -q-u-e- -t-a-l”.
 */

let texto = prompt(`Ingresa un texto`);
let textoFinal = "";

for (let i = 0; i < texto.length; i++) {
  //El programa va recorriendo cada letra y cada espacio del texto que escribio el usuario
  textoFinal += texto[i];
  //Con esta condición le indicamos que agregue el guión despues del ultimo caracter
  if (i < texto.length - 1) {
    textoFinal += "-";
  }
}

alert(textoFinal);
