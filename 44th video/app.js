let btn=document.querySelector('#button');
let h1=document.querySelector('#h1');
let body=document.querySelector('#body');

let arr = [
    { name: "CSK", primary_color: "#FDB913", secondary_color: "#0081E9" },
    { name: "RCB", primary_color: "#D71920", secondary_color: "#171717" },
    { name: "MI", primary_color: "#004BA0", secondary_color: "#D1AB3E" },
    { name: "PBKS", primary_color: "#ED1B24", secondary_color: "#A7A9AC" },
    { name: "LSG", primary_color: "#00AEEF", secondary_color: "#FF6B35" },
    { name: "DC", primary_color: "#17479E", secondary_color: "#EF1B23" },
    { name: "SRH", primary_color: "#F26522", secondary_color: "#000000" },
    { name: "GT", primary_color: "#1B2133", secondary_color: "#C5A253" },
    { name: "KKR", primary_color: "#3A225D", secondary_color: "#D4AF37" },
    { name: "RR", primary_color: "#EA1A85", secondary_color: "#254AA5" }
];


btn.addEventListener('click',function(){
    
    var win=arr[Math.floor(Math.random()*arr.length)]
    h1.textContent=win.name;
    h1.style.backgroundColor=win.secondary_color;
    body.style.backgroundColor=win.primary_color;
    
})

