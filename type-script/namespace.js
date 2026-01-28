var UserNameSpace;
(function (UserNameSpace) {
    var Auth = /** @class */ (function () {
        function Auth() {
        }
        Auth.prototype.login = function () {
            console.log("user login function");
        };
        return Auth;
    }());
    UserNameSpace.Auth = Auth;
    function getList() {
        console.log("List of users", apiURL);
    }
    UserNameSpace.getList = getList;
    var apiURL = "www.com";
})(UserNameSpace || (UserNameSpace = {}));
var AdminUserNameSpace;
(function (AdminUserNameSpace) {
    var Auth = /** @class */ (function () {
        function Auth() {
        }
        Auth.prototype.login = function () {
            console.log("user login function");
        };
        return Auth;
    }());
    function getList() {
        console.log("List of users");
    }
})(AdminUserNameSpace || (AdminUserNameSpace = {}));
var user8 = new UserNameSpace.Auth();
user8.login();
UserNameSpace.getList();
