function reverseIndex(array) {
    let newArray = [];
    for (let i = array.length - 1; i >= 0; i--) {
        newArray.push(array[i]);
    }
    console.log(newArray);
}
let array = [1,2,3,4,5];
reverseIndex(array); 