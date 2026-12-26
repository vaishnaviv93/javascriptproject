//public, private, protected-control the accessibility of methods in a class

//public: this is default

/*class Employee{

    constructor(name, age){
        this.name = name;
        this.age = age;
    }
    displayMethods(){
        console.log("employee name:" +this.name);
        console.log("employee age:" +this.age);
    }
}

const e1 = new Employee("Chinnu", 20);
e1.displayMethods();
*/

//Private--# is used to denote private
/*class Login{

    #password;
    constructor(username, password){
this.username = username;
this.#password = password;
    }
    validatePassword(inputPassword){
        if(this.#password === inputPassword){

            console.log("Login successful");

        }
        else{
            console.log("invalid password");
        }
        
    }
}

const l1 = new Login("Vaishnavi", "Abcd!1234");
l1.validatePassword("Abcd!123");
console.log(l1.#password);
*/

//protected-"_" is used

/*
class Employee{

    constructor(name){
        
        this._id = 123;
        this.name = name;
    }
    displayId(){

        console.log("Display ID:" + this._id);
    }
}

class Tester extends Employee{

    showemployeedetails(){

        console.log("Employee name:" + this.name);
        console.log("Employee ID:" + this._id);
    }

}
const t1 = new Tester("Chinnu");
t1.displayId();
t1.showemployeedetails();
console.log(t1._id);
*/



