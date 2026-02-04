/*Dificultad:  🟢
17- Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.

Ejemplo:



Input: Hola mundo

Output: la vocal ‘o’ está en la posición 1
 */

const texto = prompt(`Ingresa un texto`);
let vocal = -1;

for (let i = 0; i < texto.length; i++) {
  if (
    texto.charAt(i) == "a" ||
    texto.charAt(i) == "e" ||
    texto.charAt(i) == "i" ||
    texto.charAt(i) == "o" ||
    texto.charAt(i) == "u"
  ) {
    vocal = i;
    break;
  }
}
if (vocal !== -1) {
  alert(`La vocal ${texto[vocal]} esta en la posición ${vocal}`);
} else {
  alert(`No se encontró ninguna vocal`);
}
