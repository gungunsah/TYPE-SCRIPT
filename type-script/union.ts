var studentData:string | number |[]="gungun";
studentData=9999
studentData=[]

function fruitsData():string | string [] | number{
    var item=1
    if(item>1){
        return['apple','banana']
    }else{
        return "apple"
    }
    return "apple"
}

console.log(fruitsData())

function studentInfo(name:string | number | boolean){
    if(typeof name=='string'){
        return "student name is"+name
    }
    if(typeof name=='number'){
        return 'student age is'+name
    }

}

studentInfo('gungun sah');

studentInfo(999);