//1. Serie de Fibonacci
function fibonacci(n) {
    let serie = [];
    if (n >= 1) serie.push(0);
    if (n >= 2) serie.push(1);
    for (let i = 2; i < n; i++) {
        serie.push(serie[i-1] + serie[i-2]);
    }
    return serie;
}
console.log(fibonacci(20));
//2.Divisores de un numero
function divisores(n) {
    let divs = [];
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) divs.push(i);
    }
    return divs;
}
 console.log(divisores(12));
 //3. Suma de divisores de un numero
 function sumaDivisores(n) {
    let suma = 0;
    for (let i = 1; i <= n; i++) {
        if (n % i === 0) suma += i;
    }
    return suma;
}
console.log(sumaDivisores(12));
//4. Verificar si un numero es perfecto
function esPerfecto(n) {
    let suma = 0;
    for (let i = 1; i < n; i++) {
        if (n % i === 0) suma += i;
    }
    return suma === n;
}
console.log(esPerfecto(6)); 
//5. Verificar si un numero es primo
function esPrimo(n) {
    if (n <= 1) return false;
    for (let i = 2; i < n; i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log(esPrimo(11));
//6. Invertir los digitos de un numero
function invertirDigitos(n) {
    let invertido = 0;
    while (n > 0) {
        invertido = invertido * 10 + (n % 10);
        n = Math.floor(n / 10);
    }
    return invertido;
}
console.log(invertirDigitos(1234));
//7.Contar digitos de un numero 
function contarDigitos(n) {
    let contador = 0;
    while (n > 0) {
        n = Math.floor(n / 10);
        contador++;
    }
    return contador;
}
console.log(contarDigitos(9876)); 
//8. Facorial de un numero
function factorial(n) {
    let fact = 1;
    for (let i = 1; i <= n; i++) {
        fact *= i;
    }
    return fact;
}
console.log(factorial(5));
//9. Sumas susesivas 
function sumasSucesivas(num, veces) {
    let suma = 0;
    for (let i = 0; i < veces; i++) {
        suma += num;
    }
    return suma;
}
console.log(sumasSucesivas(3, 4));
//10. Restas Sucesivas 
function restasSucesivas(num, valor) {
    let contador = 0;
    while (num >= valor) {
        num -= valor;
        contador++;
    }
    return { resultado: num, restas: contador };
}
console.log(restasSucesivas(15, 4));