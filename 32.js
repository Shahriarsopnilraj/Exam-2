function sumArray(arr){
    let sum = 0 
    for (let i = 0; i < arr.length; i++) {
        sum+= arr[i];
    }
    return sum;
}
let num = [1,2,3,4]
console.log("Total Numbers ",sumArray(num))