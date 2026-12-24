// pure function

// function pure(a){
//     console.log(a)
// }

// let global=1;
// function impure(a){
// global++;
// console.log(global+a)
// }

// pure(1)
// pure(1)
// impure(1)
// impure(1)
// obj={
//     name:"anurag",
//     age:13,
//     work:"developer"
// }
// function some(obj){
//     console.log(obj.name)

// }
// some(obj)
// let arr=[1,2,3,4,5]
// let newarr=arr.map(function(val){
//     return val*val;
// })
// console.log(newarr)

// user filter function for sorting the array's even number's 

arr=[1,2,3,4,5,6,7,8,9,10]

let newarr=arr.filter(function(val){
    return val%2===0
})
console.log(newarr);