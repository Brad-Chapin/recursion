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

//merge sort

const mergeSort = function (arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length/2);
    const left = arr.slice(0, mid);
    const right = arr.slice(mid);

    return merge(mergeSort(left), mergeSort(right));
}

const merge = function (left, right){
    let res = [];
    let leftIndex = 0;
    let rightIndex = 0;

    while (leftIndex < left.length && rightIndex < right.length){
        if (left[leftIndex] < right[rightIndex]) {
            res.push(left[leftIndex]);
            leftIndex++;
        } else {
            res.push(right[rightIndex]);
            rightIndex++;
        }
    }
    return res
        .concat(left.slice(leftIndex))
        .concat(right.slice(rightIndex));
}

console.log(mergeSort([8, 5, 2, 4, 1, 3, 7, 6]));