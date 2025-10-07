
function findOdd(arr) {
    let result = [];
    for (let i = 0; i < arr.length; i++){
        if (arr[i] % 2 !== 0){
            return arr[i];
        } else{
            return arr[i] % 2;
        }
    }
    return result;
}

console.log(findOdd([7]));
console.log(findOdd([0]));
console.log(findOdd([1,1,2]));
console.log(findOdd([0,1,0,1,0]));
console.log(findOdd([1,2,2,3,3,3,4,3,3,2,1]));
