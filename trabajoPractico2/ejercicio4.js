/*Dificultad:  🟢🟡
4- Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá indicarse con un «alert» y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la suma total de los números introducidos.

 */

let suma = 0;

do {
  const numPedir = parseInt(prompt(`Ingresa un número`));
  if (isNaN(numPedir)) {
    alert(`Ingresaste un valor no valido, intentalo de nuevo`);
  } else {
    suma += numPedir;
  }
} while (
  window.confirm(
    `Pulsa aceptar para seguir escribiendo números o pulsa cancelar para ver la suma total de los números concatenados`,
  )
);
alert(`La suma total de los números concatenados es: ${suma}`);
