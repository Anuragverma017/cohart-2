// // function sayHello (){
// //     console.log("HELLO" 
// //     )
// // }
// // sayHello(   )

// // function add (a,b){
// //     console.log(a+b);
// // }
// // add(1,14)

// function greet(gust){
//     console.log("hello"+" "+ gust)
// }
// greet("mango")

// let arr=[1,3,4,5,7,8,9]
// arr.pop();
// arr.shift();
// arr.push(2);
// arr.reverse();
// arr.sort();

// let newarr=arr.filter(function(val){
//     if(val<6){
//     return val;
//     }
// })

// let arr =[1,3,4,6,2,5,8,7,9];
// let arr2=[...arr];


let obj={
    name:"anurag",
    subject:"Aiml",
    age:13,
    location:"indore",
    work:"software engineering"
}
for(let val in obj){
    console.log(val, obj[val])
}