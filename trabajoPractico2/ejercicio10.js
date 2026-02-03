/*Dificultad:  🟢🟡🔴
10- Realiza un script que pida número de filas y columnas y escriba una tabla. Dentro de cada una de las celdas deberá escribirse un número consecutivo en orden descendente. Si, por ejemplo, la tabla es de 7×5 los números irán del 35 al 1.
 */

const filasPedir = parseInt(prompt(`Ingresa un número de filas`));
const columnasPedir = parseInt(prompt(`Ingresa un número de columnas`));
//Con esta variable calculamos la multiplicacion de filas y columnas
let multiplicacion = filasPedir * columnasPedir;

//Con el primer document.writeln dibujamos la tabla
document.writeln(`<table class = "table table-dark table-striped"><tbody>`);
//Con el primer for indicamos la cantidad de filas que se van a hacer básandose en la cantidad de filas que ingrese el usuario
for (let filas = 1; filas <= filasPedir; filas++) {
  document.writeln(`<tr>`);
  //Con el segundo for indicamos la cantidad de columnas que se van a hacer básandose en la cantidad de columnas que ingrese el usuario.
  for (let columnas = 1; columnas <= columnasPedir; columnas++) {
    document.writeln(`<td>${multiplicacion}</td>`);
    multiplicacion--;
  }
  document.writeln(`</tr>`);
}
document.writeln(`</tbody></table>`);
