const student={
    name : "Abhishek",
    age: 33,
    address:{
        city:"Gzb",
        state:"UP"
    }
}
// const name =student.name;
// const age =student.age;
//const{name,age}=student;
// const{name:stuname,age,address:{city}}=student;
// //console.log(name,age);
// console.log(stuname,age,city);

function display(name,age ){
console.log(`my name is ${name} and age is ${age}`);
}
display(student);