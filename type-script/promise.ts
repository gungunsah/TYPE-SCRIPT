//function test1(){
  //  setTimeout(()=>{
    //console.log("test1");
    //},2000);
    
//}
//function test2(){
  //  console.log("test2")
//}
//test1();
//test2();

//function complexLogic():Promise<string>{
  //  return new Promise((resolved)=>{
    //setTimeout(()=>{
     //resolved("result is here")
    //},2000);
    //})
//}

//complexLogic().then((data:string)=>{
  //  console.log(data);
//})


type resultType={
    name:string,
    id:number,
    email:string,
}
function complexLogic():Promise<resultType>{
    return new Promise((resolved)=>{
    setTimeout(()=>{
     resolved({
        name:'gungun sah',
        id:10,
        email:'gungunkumari559@gmail.com'
    })
    },2000);
    })
}
complexLogic().then((data:resultType)=>{
    console.log(data);
})



