//function test1(){
//  setTimeout(()=>{
//console.log("test1");
//},2000);
function complexLogic() {
    return new Promise(function (resolved) {
        setTimeout(function () {
            resolved({
                name: 'gungun sah',
                id: 10,
                email: 'gungunkumari559@gmail.com'
            });
        }, 2000);
    });
}
complexLogic().then(function (data) {
    console.log(data);
});
