var studentData = "gungun";
studentData = 9999;
studentData = [];
function fruitsData() {
    var item = 1;
    if (item > 1) {
        return ['apple', 'banana'];
    }
    else {
        return "apple";
    }
    return "apple";
}
console.log(fruitsData());
function studentInfo(name) {
    if (typeof name == 'string') {
        return "student name is" + name;
    }
    if (typeof name == 'number') {
        return 'student age is' + name;
    }
}
studentInfo('gungun sah');
studentInfo(999);
