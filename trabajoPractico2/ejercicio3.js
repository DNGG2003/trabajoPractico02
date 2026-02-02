/*3- Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. Al salir con “cancelar” deben mostrarse todas las cadenas concatenadas con un guión -.

Nota: usar confirm() https://www.w3schools.com/jsref/met_win_confirm.asp

Dificultad:  🟢🟡
 */

let texto = "";

do {
  const frase = prompt(`Ingresa lo que deseas escribir`);
  if (texto.length === 0) {
    texto = frase;
  } else {
    texto = texto + "-" + frase;
  }
} while (window.confirm(`Presione aceptar para agregar otro texto`));
alert(texto);
