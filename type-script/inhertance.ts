 class Auth{
    Login(name:string,password:string){
        if(name && password){
            return "student Login"
        }else{
            return "not Login"
        }
    }
}
class student extends Auth{
    login(name:string,password:string){
        if(name && password){
            return "student Login"
        }else{
            return "not Login"
        }
    }
    result(marks:number){
        if(marks>33){
            return "pass"
        }else{
            return "fail"
        }
    }

}
var s1=new student();
console.log(s1.result(60));



class teacher extends Auth {
    
    subject(subject:number){
        return "he teach"+subject    
    }
}
 var t1 = new teacher();
//console.log(t1.login("sam","12345"));


