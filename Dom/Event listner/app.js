let sel = document.querySelector("select")
let device = document.querySelector("#device")

sel.addEventListener("change", function(dets) {
    device.textContent = `${dets.target.value}${" Device selected"}`;
})

let i = 0;
let head = document.querySelectorAll("h1")

setInterval(function() {

    if(i===0){head.forEach(h => h.style.color="pink");}
    if(i===1){head.forEach(h => h.style.color="green");}
    if(i===2){head.forEach(h => h.style.color="blue");}
    if(i===3){head.forEach(h => h.style.color="black");}
    if(i===4){head.forEach(h => h.style.color="red");}
    if(i===5){head.forEach(h => h.style.color="yellow");}

    i++;

    if(i===6) {
        i=0;
    }

}, 1000);

let para=document.querySelector("p")

para.style.color="red"