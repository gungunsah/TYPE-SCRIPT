var Company = /** @class */ (function () {
    function Company() {
        this.location = "Nodia";
    }
    Company.prototype.getName = function () {
        return this.location;
    };
    Company.name = "google";
    return Company;
}());
var c1 = new Company();
//console.log(c1.name);
console.log(Company.name);
console.log(c1.getName());
