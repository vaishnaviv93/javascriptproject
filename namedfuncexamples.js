//Arrow function: short syntax using arrow

/*let greet = () => {
    console.log("Hello javascript");
}
greet();
*/

/*let addition = () =>{
    let a = 10;
    if (a %2 ==0){
        console.log("even");
    }
    else{
        console.log("odd");
    }
}
addition();
*/

//Call back function: mainly used for event(eg:pop up) handling. One func is passed as argument of another func

/*function greet(name){
    console.log("Vaishnavi");
}
function display(callback){
    callback("Deeshith");
}
display(greet);
*/

//func parameters

/*function add(a, b){
    console.log(a+b);
}
add(2,3);
*/

//default parameters

/*function sub(name = "trainer"){
    console.log(name);

}
sub("Vaishnavi");
sub();
*/

//Multiple parameter

function studentdetails(name, age, course){
    console.log(name);
    console.log(age);
    console.log(course);
}
studentdetails("Vaishnavi", 20, "Playwright");

