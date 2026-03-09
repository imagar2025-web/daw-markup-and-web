/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */


function añadirNodos(tipo){
    let texto = prompt("Introduce el texto que quieres insertar");
    
    let div = document.getElementById(`elementos${tipo.toUpperCase()}`);
    let h1 = document.createElement(tipo.toLowerCase());
    let textoh1 = document.createTextNode(texto);
    
    h1.appendChild(textoh1);  // Añades el texto al h1
    div.appendChild(h1);      // Añades el h1 al div
}   
function eliminarNodos(tipo){
    let elemento=document.getElementById(`elementos${tipo.toUpperCase()}`);
    
    let hijos=document.getElementsByTagName(tipo.toLowerCase());
    let numeroE=hijos.length;
    if (hijos.length <= 1) {
        document.getElementById(`añade${tipo.toUpperCase()}`).style.display="none";
    
        let eliminar=document.getElementById(`elimina${tipo.toUpperCase()}`).style.display="none";
        eliminar.disabled=true;
    }
    elemento.removeChild(hijos[hijos.length-1]);
    
}