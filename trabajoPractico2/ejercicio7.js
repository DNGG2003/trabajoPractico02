/*Dificultad:  🟢🟡
7- Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).

303030303030303030303030303030303030303030303030303030303030
2929292929292929292929292929292929292929292929292929292929
28282828282828282828282828282828282828282828282828282828
…..
333
22
1
 */

const num = parseInt(prompt(`Ingresa un número, que no sea mayor de 50`));
//Escribo el condicional para que si ingresan caracterés especiales, números negativos o números mayores a 50 no se ejecute el bucle
if (isNaN(num) || num < 0 || num > 50) {
  alert(`Ingresaste un valor invalido, intentalo nuevamente`);
} else {
  //Elijo el bucle for porque se van a recorrer distintos tipos de números y controla la cantidad de lineas dependiendo el número que ingresen
  for (let numero = num; numero >= 1; numero--) {
    //En este bucle especifico las cantidades de veces que quiero que se escriba el número en la fila
    for (let fila = 1; fila <= numero; fila++) {
      document.writeln(numero);
    }
    document.writeln(`</br>`);
  }
}
