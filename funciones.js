//suma.//

function sumar (numero1, numero2){

    return numero1 + numero2


}

console.log(sumar(500 , 1000))

//texto. //

function mostrarTexto(texto) {
    console.log(texto);
}

mostrarTexto("Hello my friend");

//texto por palabra. //


function leeTexto(text){

    let leer = text.split(" ")
    leer.forEach(element => {
        
        console.log(element)
        
    });
}

    leeTexto("función que haga una suma, función que reciba un texto, función de ingresar un texto y que separe el texto por palabras")
