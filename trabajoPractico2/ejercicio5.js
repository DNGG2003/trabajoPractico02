/*Dificultad:  🟢🟡🔴
5- Realizar una página con un script que calcule el valor de la letra de un número de DNI (Documento nacional de identidad).

El algoritmo para calcular la letra del dni es el siguiente :

El número debe ser entre 0 y 99999999
Debemos calcular el resto de la división entera entre el número y el número 23.
Según el resultado, de 0 a 22, le corresponderá una letra de las siguientes:  (T, R, W, A, G, M, Y, F, P, D, X, B, N, J, Z, S, Q, V, H, L, C, K, E) 
Si lo introducido no es un número deberá indicarse con un alert y volver a preguntar.
Deberá de repetirse el proceso hasta que el usuario pulse «cancelar».

Ejemplo: 



Input:  40773821 
Output: ‘L’
 */

const letrasDni = "TRWAGMYFPDXBNJZSQVHLCKE";
let dni;
//Creo la variable letra para despues darle un valor dentro del bucle
let letra;

while (true) {
  dni = prompt(`Ingresa tu DNI(Documento Nacional de Identidad)`);
  if (dni === null) {
    break;
  }
  //Uso el parseInt en otra linea de codigo para saber cuando el usuario presiona el cancelar
  dni = parseInt(dni);

  if (isNaN(dni) || dni <= 0 || dni > 99999999) {
    alert(`Ingresaste un valor erroneo, intentalo nuevamente`);
  } else if (!isNaN(dni)) {
    //Creo la variable resto para guardar el resultado de la division del dni
    const resto = dni % 23;
    //Aqui le doy valor a la variable letra, indicandole la posicion que tiene que indicar dependiendo del resto de la división
    letra = letrasDni.charAt(resto);
    alert(`La letra que le corresponde al ${dni} es ${letra}`);
  }
}
