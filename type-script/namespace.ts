namespace UserNameSpace{
    export class Auth{
    login(){
        console.log("user login function");
    }
}
 export function getList(){
    console.log("List of users",apiURL);
}

const apiURL="www.com"
}
namespace AdminUserNameSpace{
    export class Auth{
    login(){
        console.log("user login function");
    }
}
export function getList(){
    console.log("List of users");
}
}

var user8=new UserNameSpace.Auth()
user8.login()
UserNameSpace.getList()

