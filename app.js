function fibonacci(n) {
    let array = []
    let num = 0;
    let counter = 0;
    while(num < n){
        if(counter == 0 || counter == 1) {
            num = counter;
            array.push(num);
        }else{
            num = (array[counter - 1]) + (array[counter - 2]);
            array.push(num);
        }
        counter++
    }

    return array;
}

function fibonacciRecursive(n) {
    if(n < 2){
        return n
    } else{
        return fibonacciRecursive(n-1) + fibonacciRecursive(n-2);
    }
}

function fibonacciArrayRecursive(n, counter = 0, array = []){
    if (n === 0){
        return;
    };
    array[counter] = fibonacciRecursive(n);
    counter++;
    fibonacciArrayRecursive((n-1), counter, array);
    return array;
}
// let array = []
// let num = 0;
// let counter = 0;
// if(num  == n ){
//     console.log(array);
//     return; 
// }
// if(counter == 0 || counter == 1) {
//         num = counter;
//         array.push(num);
//     }else{
//         num = (array[counter - 1]) + (array[counter - 2]);
//         array.push(num);
//     }
//     counter++
// return array;

fibonacci(13);
let array = fibonacciArrayRecursive(13);
console.log(array);