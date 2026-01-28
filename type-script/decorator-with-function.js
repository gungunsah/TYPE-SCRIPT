function updatedSum(target, key, descriptor) {
    descriptor.value = function sum(x, y) {
        var output = x + y;
        return "the output of" + x + " and " + y + "is :" + output;
    };
}
var CustomMaths1 = /** @class */ (function () {
    function CustomMaths1() {
    }
    //@updatedSum
    CustomMaths1.prototype.sum = function (x, y) {
        return x + y;
    };
    return CustomMaths1;
}());
var cm1 = new CustomMaths1();
//console.log(cm2.sum(10,20));
