var btn=document.querySelector('button')
var h1=document.querySelector('h1')
var progress=document.querySelector('#inner')
let grow=0
let random=Math.floor(Math.random()*100);

btn.addEventListener('click',()=>{
  let invteral=  setInterval(function(){
        btn.style.pointerEvents="none";
        random++;
        h1.innerHTML=random+'%';
        progress.style.width=random+'%';

        if(random===100){
            clearInterval(invteral);
            btn.innerHTML="Downloaded"
            btn.style.backgroundColor="gray"

            
        }
    },random)
    console.log(random);


})
