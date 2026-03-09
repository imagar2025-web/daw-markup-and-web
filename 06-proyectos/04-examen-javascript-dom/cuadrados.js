/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
function CambiarColor(){
  let colores=['red','blue','green'];
  let cuadrados=document.getElementsByClassName("cuadrado");
  let colorActual="red";
    for (let i = 0; i < cuadrados.length; i++) {
      cuadrados[i].onclick = function() {
        // Obtenemos el color actual del fondo
        let colorActual = this.style.backgroundColor || "red";

        // Buscamos el siguiente color en la lista
        for (let j = 0; j < colores.length; j++) {
          if (colores[j] === colorActual) {
            let siguienteColor = colores[(j + 1) % colores.length];
            this.style.backgroundColor = siguienteColor;
            break;
          }
        }
        let primerColor = cuadrados[0].style.backgroundColor;
        let todosIguales = true;

        for (let k = 1; k < cuadrados.length; k++) {
          if (cuadrados[k].style.backgroundColor !== primerColor) {
            todosIguales = false;
            break;
          }
        }

        // Si todos tienen el mismo color, eliminarlos del DOM
        if (todosIguales) {
          while (cuadrados.length > 0) {
            cuadrados[0].remove();
          }
      };
    
    
    
    
}
    }
}
