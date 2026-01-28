class Product{
    name:string;
    price:number;
    pId:number
    inCart=false;
    isOrdered=false;
    constructor(name:string,price:number,pid:number){
        this.name=name
        this.price=price;
        this.pId=pid
    }
    addToCart():void{
        this.inCart=true 
        true

    }
    buyProduct():string{
        if(this.inCart){
            return `product ${this.name} is
            ordered in ${this.price}`
        }else{
            return `no product in cart`
        }
    }
}

var product = new Product('samsung',1000000,101)
product.addToCart();
console.log(product.buyProduct())

var product = new Product('phone',2000000,301)
product.addToCart();
console.log(product.buyProduct())