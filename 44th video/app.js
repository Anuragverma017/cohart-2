var main=document.querySelector('main')
var btn=document.querySelector('button')

btn.addEventListener('click',function (){
    var div=document.createElement('div')
    div.style.height='100px';
    div.style.width='100px';
    div.style.position='absolute'
    var x=Math.random()*100
    var y=Math.random()*100
    var c1=Math.random()*256
    var c2=Math.random()*256
    var c3=Math.random()*256
    div.style.top=x+'%'
    div.style.left=y+'%'
    div.style.backgroundColor=`rgb(${c1},${c2},${c3})`;

    main.appendChild(div)
    // console.log(div)
    
})