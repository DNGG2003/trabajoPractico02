/*Dificultad:  🟢🟡
16- Realiza un script que pida una cadena de texto y la devuelva al revés. Es decir, si tecleo “hola que tal” deberá mostrar “lat euq aloh”.
 */

const texto = prompt(`Ingresa un texto`);
let textoAlReves = "";

//Inicializo la variable de esta forma porque el texto.length devuelve la cantidad de caracteres, que no coinciden con las posiciones (ya que siempre arranca en 0)
//Al restar 1, comienza desde la ultima posicion válida del texto
for (let i = texto.length - 1; i >= 0; i--) {
  textoAlReves += texto[i];
}
alert(textoAlReves);
