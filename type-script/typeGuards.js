//let userData20:number |string |boolean="gungun sah"
var userData22;
userData22 = {
    name: 'gungun sah',
    city: 'gurgaon'
};
function checkuserInfo(data) {
    if (data.name != undefined) {
        console.log('this is user data');
    }
    else {
        console.log('this is a user data info');
    }
}
checkuserInfo(userData22);
