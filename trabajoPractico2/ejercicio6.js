/*Dificultad:  🟢🟡
6- Realiza un script que escriba una pirámide del 1 al 30 de la siguiente forma :

1
22
333
4444
55555
666666
…….
 */

//Uso el bucle for porque va a recorrer los números del 1 al 30
for (let num = 1; num <= 30; num++) {
  //Creo la variable numRepetido vacia para que en la segunda vuelta repita el mismo número
  let numRepetido = "";
  //Uso el bucle for para que repita la variable numRepetido, sin contar el uno porque la inicializo en 1
  for (let i = 1; i <= num; i++) {
    numRepetido += num;
  }
  document.writeln(`${numRepetido} </br>`);
}
