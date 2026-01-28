var EmpInfo = /** @class */ (function () {
    function EmpInfo() {
        this._name = "gungun sah";
        this._email = "gungunsah559@gmail.com";
    }
    Object.defineProperty(EmpInfo.prototype, "name", {
        get: function () {
            return "MR." + this._name;
        },
        enumerable: false,
        configurable: true
    });
    Object.defineProperty(EmpInfo.prototype, "email", {
        set: function (val) {
            this._email = "emp_" + val;
        },
        enumerable: false,
        configurable: true
    });
    return EmpInfo;
}());
var emp1 = new EmpInfo();
emp1.email = "peter@test.com";
console.log(emp1.name);
