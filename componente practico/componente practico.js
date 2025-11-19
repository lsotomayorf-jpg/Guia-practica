
//      1. CONTAR PALABRAS
function contarPalabras(texto) {
    let palabras = 0;
    let dentro = false;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] !== " " && texto[i] !== "\n") {
            if (!dentro) {
                palabras++;
                dentro = true;
            }
        } else {
            dentro = false;
        }
    }
    return palabras;
}

let t1 = prompt("1) Ingrese un texto para contar palabras:");
console.log("Número de palabras:", contarPalabras(t1));



// 2. CONTAR SIGNOS DE PUNTUACIÓN

function contarPuntuacion(texto) {
    let signos = ".,;:!?¿¡\"";
    let c = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < signos.length; j++) {
            if (texto[i] === signos[j]) c++;
        }
    }
    return c;
}

let t2 = prompt("2) Ingrese un texto para contar signos de puntuación:");
console.log("Signos de puntuación:", contarPuntuacion(t2));


//      3. CONTAR VOCALES
function contarVocales(texto) {
    let vocales = "aeiouAEIOU";
    let c = 0;

    for (let i = 0; i < texto.length; i++) {
        for (let j = 0; j < vocales.length; j++) {
            if (texto[i] === vocales[j]) c++;
        }
    }
    return c;
}

let t3 = prompt("3) Ingrese un texto para contar vocales:");
console.log("Cantidad de vocales:", contarVocales(t3));



//   4. CONTAR CONSONANTES
function contarConsonantes(texto) {
    let vocales = "aeiouAEIOU";
    let c = 0;

    for (let i = 0; i < texto.length; i++) {
        let x = texto[i];
        if ((x >= "a" && x <= "z") || (x >= "A" && x <= "Z")) {
            let esVocal = false;
            for (let j = 0; j < vocales.length; j++) {
                if (x === vocales[j]) esVocal = true;
            }
            if (!esVocal) c++;
        }
    }
    return c;
}

let t4 = prompt("4) Ingrese un texto para contar consonantes:");
console.log("Cantidad de consonantes:", contarConsonantes(t4));



//        5. CONTAR DÍGITOS

function contarDigitos(texto) {
    let c = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] >= "0" && texto[i] <= "9") c++;
    }
    return c;
}

let t5 = prompt("5) Ingrese un texto para contar dígitos:");
console.log("Cantidad de dígitos:", contarDigitos(t5));


// 6. PALABRAS QUE EMPIEZAN EN MAYÚSCULA
function palabrasMayuscula(texto) {
    let c = 0;
    let nueva = true;

    for (let i = 0; i < texto.length; i++) {
        let x = texto[i];
        if (x === " " || x === "\n") {
            nueva = true;
        } else {
            if (nueva && x >= "A" && x <= "Z") c++;
            nueva = false;
        }
    }
    return c;
}

let t6 = prompt("6) Ingrese un texto para contar palabras con inicial mayúscula:");
console.log("Palabras con mayúscula inicial:", palabrasMayuscula(t6));



// 7. PALABRAS CON MINÚSCULA INICIAL
function palabrasMinuscula(texto) {
    let c = 0;
    let nueva = true;

    for (let i = 0; i < texto.length; i++) {
        let x = texto[i];
        if (x === " " || x === "\n") {
            nueva = true;
        } else {
            if (nueva && x >= "a" && x <= "z") c++;
            nueva = false;
        }
    }
    return c;
}

let t7 = prompt("7) Ingrese un texto para contar palabras con inicial minúscula:");
console.log("Palabras con minúscula inicial:", palabrasMinuscula(t7));


//       8. CONTAR PÁRRAFOS
function contarParrafos(texto) {
    if (texto.length === 0) return 0;

    let c = 1;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === "\n") c++;
    }
    return c;
}

let t8 = prompt("8) Ingrese un texto para contar párrafos (use ENTER):");
console.log("Número de párrafos:", contarParrafos(t8));


//      9. INVERTIR TEXTO
function invertirTexto(texto) {
    let inv = "";
    for (let i = texto.length - 1; i >= 0; i--) {
        inv += texto[i];
    }
    return inv;
}

let t9 = prompt("9) Ingrese un texto para invertir:");
console.log("Texto invertido:", invertirTexto(t9));


//   10. CONTAR CARACTERES
function contarCaracteres(texto) {
    return texto.length;
}

let t10 = prompt("10) Ingrese un texto para contar caracteres:");
console.log("Total de caracteres:", contarCaracteres(t10));


// 11. BUSCAR UNA PALABRA
function buscarPalabra(texto, palabra) {
    let pos = 0;

    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === palabra[pos]) {
            pos++;
            if (pos === palabra.length) return true;
        } else {
            pos = 0;
        }
    }
    return false;
}

let t11 = prompt("11) Ingrese el texto donde buscar:");
let p11 = prompt("Ingrese palabra a buscar:");

console.log(
    buscarPalabra(t11, p11)
        ? "La palabra SÍ está en el texto."
        : "La palabra NO está en el texto."
);


// 12. CONTAR UN CARÁCTER
function contarCaracter(texto, caracter) {
    let c = 0;
    for (let i = 0; i < texto.length; i++) {
        if (texto[i] === caracter) c++;
    }
    return c;
}

let t12 = prompt("12) Ingrese un texto:");
let c12 = prompt("Ingrese el carácter a contar:");
console.log(`El carácter '${c12}' aparece:`, contarCaracter(t12, c12), "veces");


// 13. CARACTERES EN POSICIONES PARES
function caracteresPares(texto) {
    let c = 0;
    for (let i = 0; i < texto.length; i += 2) c++;
    return c;
}

let t13 = prompt("13) Ingrese un texto para contar caracteres en índices pares:");
console.log("Caracteres en posiciones pares:", caracteresPares(t13));


// 14. CARACTERES EN POSICIONES IMPARES
function caracteresImpares(texto) {
    let c = 0;
    for (let i = 1; i < texto.length; i += 2) c++;
    return c;
}

let t14 = prompt("14) Ingrese un texto para contar caracteres en índices impares:");
console.log("Caracteres en posiciones impares:", caracteresImpares(t14));


// 15. AGREGAR TEXTO AL INICIO Y FINAL
function agregarTexto(texto, fragmento) {
    let inicio = fragmento + " " + texto;
    let fin = texto + " " + fragmento;
    return { inicio, fin };
}

let t15 = prompt("15) Ingrese un texto:");
let f15 = prompt("Ingrese el fragmento a agregar:");
let r15 = agregarTexto(t15, f15);

console.log("Texto con fragmento al INICIO:", r15.inicio);
console.log("Texto con fragmento al FINAL:", r15.fin);
