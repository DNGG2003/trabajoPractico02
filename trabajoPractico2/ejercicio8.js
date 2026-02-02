/*Dificultad:  🟢🟡
8- Crea script para generar pirámide siguiente con los números del 1 al número que indique el usuario (no mayor de 50) 

1
12
123
1234
12345
123456
……
 */

const numPedir = parseInt(prompt(`Ingresa un número no mayor a 50`));

//Escribo el condicional para que si ingresan caracterés especiales, números negativos o números mayores a 50 no se ejecute el bucle
if (isNaN(numPedir) || numPedir < 0 || numPedir > 50) {
  alert(`Ingresaste un valor erroneo, intentalo nuevamente`);
} else {
  //Elijo el bucle for porque vamos a recorrer cierta cantidad de números dependiendo lo que escriba el usuario, con este for controlamos la cantidad de números que se piden
  for (let num = 1; num <= numPedir; num++) {
    //Con este bucle for controlamos la cantidad de columnas que se van a hacer dependiendo lo que escriba el usuario. No cuenta el 1 porque ya arranca en 1 y muestra el siguiente número siempre que se cumpla la condición
    for (let columnas = 1; columnas < num; columnas++) {
      document.writeln(`${columnas}`);
    }
    document.writeln(`${num}</br>`);
  }
}
