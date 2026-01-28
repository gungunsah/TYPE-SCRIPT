//type personTA={name:string}
//type personTB={age:number}
//type personTC=personTA & personTB
//type x=string | number

interface personTA {name:string}
interface personTB {age:number}
type personTC=personTA & personTB

var PersonDataA:personTA={name:'gungun sah'}
var PersonDataB:personTB={age:20}

var PersonDataC:{name:string,age:number}=
{name:'gungun',age:30}

