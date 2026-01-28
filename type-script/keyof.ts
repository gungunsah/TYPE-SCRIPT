type PersonT ={
    name:string,
    age:number,
    isEmp:boolean,
}
let PersonData:PersonT={
     name:'gungun sah',
     age:20,
     isEmp:true
}
type PersonX=keyof PersonT;
let PersonDataX:PersonX;
PersonDataX="name";
PersonDataX="age";
PersonDataX="isEmp";
let UserX :keyof PersonT="name"