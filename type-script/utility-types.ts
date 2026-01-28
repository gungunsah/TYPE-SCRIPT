interface collegeType{
    name:string,
    location:string,
    student:number,
    branch:number 
}

//var CollageData7:Omit<collegeType,'students'|'branch'>={
  //  name:'iit delhi',
    //location:'delhi',
    //students:10000
//}

type APIStatus="loading" | 'error' | 'pending' | 'success'


var APICall:Exclude<APIStatus,'pending'>='success'
APICall="loading";
var APICall2:Extract<APIStatus,'error'|'success'>='success'
APICall2='error'

type RandomType=string|number|undefined |null | string[];

var randomData:NonNullable<RandomType>=20;

//type siteRole ='Admin' | 'user | 'guest';
//var siteRoleOption:siteRole='Admin'
//var RoleName:Record<siteRole,string>={
  //Admin:'GUNGUN',
  //user:'sah',
  //guest:'peter'
//}

var randomData:NonNullable<RandomType>="Hello"
//APICall="pending"
//let CollegeData3:Partial<CollegeType>={
//  name:'IIT DELHI',
//  location:'delhi',
//  students:600,
//}
function getCollageData(data:Partial<collegeType>){
    return data
}
getCollageData({name:'IIT BOMBAY',location:'bombay'})

//function getCollageData2(data:Required<CollageType>){
  //  return data
//}
//getCollageData2({name:'iit bombay',location:'bombay',students:30,branch:3})

//var getCollageData4:readonly<collegeType>={
  //  name:'iit delhi',
    //location:400,
    //branch:5
//}
//getCollageData4.name='iit durgapur'

//var getCollageData5:pick<collegeType,'name'|'location>={
  //  name:'iit delhi',
    //location:400,
    //branch:5
//}