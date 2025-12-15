//ecuación cuadratica

window.alert("Para una función cuadratica, ingresa el valor de a, b y c.");

let valora = parseFloat(prompt("Ingresa coeficiente a: "));
let valorb = parseFloat(prompt("Ingresa coeficiente b: "));
let valorc = parseFloat(prompt("Ingresa coeficiente c: "));

let resultado = disc(valora,valorb, valorc); //esto solo modifica el DOM no devuelve valor

 function disc(a, b ,c){
    let discriminante = Math.pow(b,2)-4*a*c;
    let mensaje= document.getElementById("mensaje");// se declara en una variante para mejorar el uso de recursos y q no sea repetitivo
    if (discriminante < 0){
       mensaje.innerHTML = 'Error: No hay soluciones en el conjunto de los números reales ingresados';

       console.log("No hay soluciones reales");
    }else if (discriminante ===0 ){

        let solucion = -b /(2*a);
        mensaje.innerHTML = `La ecuación es ${Math.pow(b,2)-4*a*c} y su solución  unica es igual a ${solucion}`;

    }else {
        let solucion1=(-b+Math.sqrt(discriminante))/(2*a)
        let solucion2=(-b-Math.sqrt(discriminante))/(2*a)
        mensaje.innerHTML = `Dos soluciones : ${solucion1} y  <br> ${solucion2}`;
      
        console.log(`Dos soluciones : ${solucion1} y ${solucion2}`)
    }
    

 }