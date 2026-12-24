let h1=document.querySelector('h1')
h1.innerHTML="hello boys"
h1.style.color="red"
h1.style.backgroundColor="yellow"

let box=document.querySelector("#box")
box.style.backgroundColor="red"
box.style.width="100px"
let button=document.querySelector('button')

button.addEventListener('click',function(){
    console.log(console.log("clicked button"))
})