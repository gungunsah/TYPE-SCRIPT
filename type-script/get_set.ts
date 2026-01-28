class EmpInfo{
    _name:string="gungun sah";
    _email:string="gungunsah559@gmail.com"


    get name():string{
        return "MR." +this._name;
    }

    set email(val:string){
        this._email="emp_" +val
    }

}
var emp1= new EmpInfo();

emp1.email="peter@test.com";
console.log(emp1.name);