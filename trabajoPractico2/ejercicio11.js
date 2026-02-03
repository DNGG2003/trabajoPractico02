/*Dificultad:  🟢🟡
11- Realiza un script que pida por teclado 3 edades y 3 nombres e indique el nombre del mayor. *

Nota: ver funcion Math() https://www.w3schools.com/js/js_math.asp

 */

let nombreMayor = "";
//Creamos esta variable para tener una referencia, ya que con el método math.max() qie retorna el mayor de cero o el mayor de los números ingresados mediante los parametros de entrada o NaN si es que cualquier parámetro no es un número y no puede ser convertido en uno
let edadMayor = -1;

for (let i = 1; i <= 3; i++) {
  nombre = prompt(`Ingresa un nombre`);
  edad = parseInt(prompt(`Ingresa la edad de ${nombre}`));
    while (true) {
      if (isNaN(edad)) {
        alert(`Ingresaste un valor invalido, intentalo nuevamente`);
      } else if (nombre === null) {
        alert(`Intentalo nuevamente`);
      } else {
        break;
      }
    }
  let max = Math.max(edadMayor, edad);
  if (max === edad) {
    edadMayor = edad;
    nombreMayor = nombre;
  }
}

document.writeln(`La persona mayor es ${nombreMayor} con ${edadMayor} años`);
