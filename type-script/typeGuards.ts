//let userData20:number |string |boolean="gungun sah"

//userData20=true
//if(typeof userData20 =='boolean'){
  //console.log('this is a full data type');
//}
//else if(typeof userData20 =="string"){
  //console.log('this is a string data type');
//}else{
  //  console.log("this is a number");
//}

//function checkDataType(data:string|boolean|number){
//if(typeof data =='number'){
  //  console.log();
//}else{
  //  console.log("this is a string");
//}
//}
//checkDataType(29)
//class Product {
//}
//var p1 = new Product21()
//class Order21{
//}
//var o1 = new Order21();
//function checkDetails(data :Order21 | Product21 ){
  //  if(data instanceof Order21){
    //    console.log('this is a order');
    //}else{
      //  console.log('this is a  product');
    //}
//}
//checkDetails(p1);

interface userData{
   name:string,
   city:string,
}
interface userInfo{
    id:number,
    email:string
}
var userData22 :userData | userInfo
userData22={
    name:'gungun sah',
    city:'gurgaon'
}
 function checkuserInfo(data:userData|userInfo){
  if((data as userData).name!=undefined){
    console.log('this is user data');
  }else{
    console.log('this is a user data info');
    
  }
 }

 checkuserInfo(userData22)