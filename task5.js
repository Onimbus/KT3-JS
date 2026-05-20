function checkElem(array, callback) {
    for (let i = 0; i < array.length; i++) {
        if (callback(array[i])) {
            return true;
        }
    }
    return false;
}
let array = [1,2,3,4];
let result = checkElem(array, (elem) => elem == 3);
console.log(result); 
let result2 = checkElem(array, (elem) => elem > 10);
console.log(result2); 
let result3 = checkElem(array, (elem) => elem % 2 === 0);
console.log(result3); 