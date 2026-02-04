//*1- Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.*

let edad;

while (true) {
  edad = parseInt(prompt(`Ingresa tu edad`));
  if (isNaN(edad)) {
    alert(`No ingresaste lo solicitado, intentalo nuevamente`);
  } else if (edad > 90) {
    alert(`Sos una persona mayor, no podes manejar`);
  } else if (edad < 18) {
    alert(`Sos menor de edad, no podes manejar🫠`);
  } else {
    break;
  }
}
if (edad >= 18) {
  alert(`Sos mayor de edad, ya tenes edad para manejar🚗`);
}
