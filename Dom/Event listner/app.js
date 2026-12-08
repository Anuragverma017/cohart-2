let sel = document.querySelector("select")
let device= document.querySelector("#device")
sel.addEventListener("change",function(dets){
    device.textContent=`${dets.target.value}${" Device selected"}`;
    
})
let i=0;
let head= document.querySelector("#heading")
setInterval(function(){
    
if(i===0){head.style.color="pink"; }
if(i===1){head.style.color="green"; }
if(i===2){head.style.color="blue"; }
if(i===3){head.style.color="black"; }
if(i===4){head.style.color="red";}
if(i===5){head.style.color="yellow"; i=0;}

i++;
if(i==6 ){
    i=0;    
}

},1000);