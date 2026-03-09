
// Variables 

var mivariable;

mivariable=4;

mivariable=4.44;

mivariable="string";

mivariable='Cadena de texto';

mivariable=true;

mivariable=1;

var miArray;

miArray=[2,3,4,"String",44.4,'España',true];

miArray[0]=mivariable;


// El triple igual nos permite comprobar que la variable es del mismo tipo y guarda el mismo dato
mivariable === 1;

//Devuelve true si no cumple lo anterior
mivariable !== true; 

// los peradores tiene diferente uso si van detras o delante (++ || --)
//Se produce el incremento antes de la operacion
var num= ++mivariable +2;
//Se produce tras la ocasion de la operacion
num=mivariable++ +3;

// diferencias == y ===
//El == solo compara el contenido 

var sieteint,sieteString;

sieteint=7;

sieteString="7";

sieteString == sieteint; // devolveria true;

// Estructuras de control 
    // Condicionales
        //if
        if (sieteint == 0){
            
            
        }else if (sieteString=== 7) {
    
        }else{
            
            
        }
        //Swicht
        switch (key) {
    case value:
        
        break;
        
    default:
        
        break;
}
    //Bucles 
        //For
        for (var i = 0; i < max; i++) {
    
        }
        //Forin
        for (var actual in miArray) {
                    
        }
        //While
        while (true) {
    
        }
        //Do while
        do{
            
            
        }while(true);
        //

