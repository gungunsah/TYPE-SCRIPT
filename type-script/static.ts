class Company{
     static name:string="google"
     location="Nodia"

     getName(){
        return this.location
     }
}

var c1 = new Company();
//console.log(c1.name);
console.log(Company.name);
console.log(c1.getName());