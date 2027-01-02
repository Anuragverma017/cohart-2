class bottle {
    constructor(){
        this.name="bottle";
        this.volume="50ml";
        this.color="blue";

    }
    drink(){
        console.log("drink");
    }
    refill(){
        console.log("refilled");
    }

}
let bottle1= new bottle;
bottle1.drink()
bottle1.refill()