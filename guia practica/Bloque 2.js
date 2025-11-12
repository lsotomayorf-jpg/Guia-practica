//Bloque 2 
//1. Serie de Fibonacci para varios términos
function fibonacciMultiple(nValores) {
    let resultados = {};
    nValores.forEach(n => {
        let serie = [];
        if (n >= 1) serie.push(0);
        if (n >= 2) serie.push(1);
        for (let i = 2; i < n; i++) {
            serie.push(serie[i-1] + serie[i-2]);
        }
        resultados[`Fibonacci(${n})`] = serie;
    });
    return resultados;
}
console.log(fibonacciMultiple([5, 8, 10]));
//2. Divisores de varios números
function divisoresMultiple(numeros) {
    let resultados = {};
    numeros.forEach(n => {
        let divs = [];
        for (let i = 1; i <= n; i++) {
            if (n % i === 0) divs.push(i);
        }
        resultados[n] = divs;
    });
    return resultados;
}
console.log(divisoresMultiple([6, 10, 15]));
//3.Suma de divisores de varios números
function sumaDivisoresMultiple(numeros) {
    let resultados = {};
    numeros.forEach(n => {
        let suma = 0;
        for (let i = 1; i <= n; i++) {
            if (n % i === 0) suma += i;
        }
        resultados[n] = suma;
    });
    return resultados;
}
console.log(sumaDivisoresMultiple([6, 12, 28]));
//4.Números perfectos en una lista
function perfectosEnLista(numeros) {
    let perfectos = [];
    numeros.forEach(n => {
        let suma = 0;
        for (let i = 1; i < n; i++) {
            if (n % i === 0) suma += i;
        }
        if (suma === n) perfectos.push(n);
    });
    return perfectos;
}
console.log(perfectosEnLista([6, 10, 28, 30]));
//5. Números primos en una lista
function primosEnLista(numeros) {
    let primos = [];
    numeros.forEach(n => {
        if (n > 1) {
            let esPrimo = true;
            for (let i = 2; i < n; i++) {
                if (n % i === 0) {
                    esPrimo = false;
                    break;
                }
            }
            if (esPrimo) primos.push(n);
        }
    });
    return primos;
}
console.log(primosEnLista([5, 6, 7, 8, 11]));
//6.Invertir varios números
function invertirMultiple(numeros) {
    let resultados = {};
    numeros.forEach(n => {
        let invertido = 0;
        let temp = n;
        while (temp > 0) {
            invertido = invertido * 10 + (temp % 10);
            temp = Math.floor(temp / 10);
        }
        resultados[n] = invertido;
    });
    return resultados;
}
console.log(invertirMultiple([123, 456, 780]));
//7.Contar dígitos de varios números
function contarDigitosMultiple(numeros) {
    let resultados = {};
    numeros.forEach(n => {
        let contador = 0;
        let temp = n;
        while (temp > 0) {
            temp = Math.floor(temp / 10);
            contador++;
        }
        resultados[n] = contador;
    });
    return resultados;
}
console.log(contarDigitosMultiple([45, 678, 12345]));
//8.Factorial de varios números
function factorialMultiple(numeros) {
    let resultados = {};
    numeros.forEach(n => {
        let fact = 1;
        for (let i = 1; i <= n; i++) {
            fact *= i;
        }
        resultados[`${n}!`] = fact;
    });
    return resultados;
}
console.log(factorialMultiple([3, 4, 5]));
//9.Sumas sucesivas en una lista
function sumasSucesivasMultiple(numeros, veces) {
    let resultados = {};
    numeros.forEach(n => {
        let suma = 0;
        for (let i = 0; i < veces; i++) {
            suma += n;
        }
        resultados[n] = suma;
    });
    return resultados;
}
console.log(sumasSucesivasMultiple([2, 3, 4], 4));
//10. Restas sucesivas en una lista
function restasSucesivasMultiple(numeros, valor) {
    let resultados = {};
    numeros.forEach(n => {
        let temp = n;
        while (temp >= valor) {
            temp -= valor;
        }
        resultados[n] = temp;
    });
    return resultados;
}
console.log(restasSucesivasMultiple([15, 22, 30], 4));
