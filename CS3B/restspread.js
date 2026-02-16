// // function add(a,b,c){
// //     return a+b+c;
// // }
// // console.log(add(1,2,3)); // 6

// function add(...numbers){//rest operator
//     let total = 0;
//     // for(let i=0; i<numbers.length; i++){
//     //     total += numbers[i];
//     // }
//     //     for(let i in numbers){
//     //     total += numbers[i];
//     // }
//             for(let i of numbers){
//         total += i;
//     }
//     return total;
// }
// //console.log(add([1,2,3,3,4]));
// console.log(add(1,2,3,3,4)); // NaN


// //other use of rest operator
// let a=[1,2,3,34,45,88];
// let[first,sec,...last] = a;
// console.log(first,sec,last); // 1 2 88

// const isEven = (num) => {
//     return num % 2 === 0 ? "Even" : "Odd";
// };

// // Example
// console.log(isEven(4)); // Even
// console.log(isEven(7)); // Odd


// const reverseString = (str) => {
//     return str.split("").reverse().join("");
// };

// // Example
// console.log(reverseString("hello")); // olleh


const averageMarks = (marks) => {
    let sum = 0;
    for (let m of marks) {
        sum += m;
    }
    let avg = sum / marks.length;
    return avg >= 40 ? "Pass" : "Fail";
};

// Example
console.log(averageMarks([45, 50, 40])); // Pass
console.log(averageMarks([30, 35, 20])); // Fail
