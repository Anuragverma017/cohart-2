// var main=document.querySelector('main')
let h1=document.querySelector('h1')
var btn=document.querySelector('button')
btn.addEventListener('click',function(){
h1.innerHTML="changing user..."
setTimeout(() => {
    h1.innerHTML="Hello i am SmarTy017"
    
},3000);
})

// setInterval(function(){
//     console.log("setinterval hai ye ")
// },2000)
