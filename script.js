//fibonacci getter

const fib = function (n){
    if (n <= 0) return [];
    if (n === 1) return [0];
    let fibs = [0, 1];
    for (let i = 2; i < n; i++) {
        fibs.push(fibs[i - 1] + fibs[i - 2]);
    }
    return fibs;
}

console.log(fib(7));

const fibRec = function (n, arr = [0, 1]) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (arr.length  >= n) return arr.slice(0, n);

    arr.push(arr[arr.length - 1] + arr[arr.length -2]);

    return fibRec(n, arr);
}

console.log(fibRec(7));