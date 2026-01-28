function totalPrice(item:number,price:number,text?:string){
    var price=100;

    if(text){
    console.log(text+ price*item)
    }else{
        console.log(price*item)
    }
}

//totalPrice(50,100,"total price is")
//totalPrice(20,200);

function simple(data:string){
    console.log(data)
}
simple("gungun sah")

