let count=0;
for(i=1;i<=20;i++){

    if(i%2!==0){
        console.log(i)
        count++;
    }
    else if(count===3){
        console.log(count+" count is reachd with odd numbers.")
        break;
    }
}