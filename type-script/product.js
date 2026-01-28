var Product = /** @class */ (function () {
    function Product(name, price, pid) {
        this.inCart = false;
        this.isOrdered = false;
        this.name = name;
        this.price = price;
        this.pId = pid;
    }
    Product.prototype.addToCart = function () {
        this.inCart = true;
        true;
    };
    Product.prototype.buyProduct = function () {
        if (this.inCart) {
            return "product ".concat(this.name, " is\n            ordered in ").concat(this.price);
        }
        else {
            return "no product in cart";
        }
    };
    return Product;
}());
var product = new Product('samsung', 1000000, 101);
product.addToCart();
console.log(product.buyProduct());
var product = new Product('phone', 2000000, 301);
product.addToCart();
console.log(product.buyProduct());
