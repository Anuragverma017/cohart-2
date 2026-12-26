var main=document.querySelector('main')
var btn=document.querySelector('button')
const arr=["anurag is good person","js is love ","React toh papa hai!!","work bro"]
btn.addEventListener('click',function (){
    var h1=document.createElement('h1')
    let text=arr[Math.floor(Math.random()*arr.length)]
    h1.textContent=text
    let r1=Math.floor(Math.random()*360)
    var x=Math.random()*100
    var y=Math.random()*100
    var scl=Math.random()*3
    h1.style.top=x+'%'
    h1.style.left=y+'%'
    h1.style.rotate=r1+'deg'
    h1.style.scale= scl
    
    

    main.appendChild(h1)
    // console.log(div)
    
})