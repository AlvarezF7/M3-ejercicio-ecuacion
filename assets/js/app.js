//ecuación cuadratica

window.alert("Función cuadratica, ingresa el valor de a, b y c.");

//define las 3 variables para los valores y verifica que no ingrese letras.
function pedirNumero(mensaje) {
    let valor;
    do {
        valor = parseFloat(prompt(mensaje));
        if (isNaN(valor)) {
            alert("Error: Debes ingresar un número");
        }
    } while (isNaN(valor) );
    return valor;
}
let valora = pedirNumero("Ingresa valor a:");
let valorb = pedirNumero("Ingresa valor b:");
let valorc = pedirNumero("Ingresa valor c:");

let resultado = discriminante(valora,valorb, valorc); //esto solo modifica el DOM no devuelve valor
//hace el calculo
 function discriminante(a, b ,c){

    let calculo = Math.pow( b,2 ) -4 * a * c;
    let mensaje= document.getElementById("mensaje");// se declara en una variante para mejorar el uso de recursos y q no sea repetitivo
   
    if (calculo < 0){
       mensaje.innerHTML = 'Error: No hay soluciones en el conjunto de números ingresados.';

       console.log("No hay soluciones reales");

    }else if (calculo === 0 ){

        let solucion = -b / (2 * a);
        mensaje.innerHTML = `La ecuación es ${Math.pow(b, 2) -4 * a * c} y su solución es igual a ${solucion}`;

    }else {
        let solucion1=(-b + Math.sqrt(calculo)) / (2 * a)
        let solucion2=(-b - Math.sqrt(calculo)) / (2 * a)
        mensaje.innerHTML = `Dos soluciones : ${solucion1} y  <br> ${solucion2}`;
      
        console.log(`Dos soluciones : ${solucion1} y ${solucion2}`)
    }
    

 }


