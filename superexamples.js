// calling constructor using super keyword
/*class Employee{

    constructor(name, salary){

        this.name = name;
        this.salary = salary;
    }

    displayEmployee(){

        console.log("Employee name:" + this.name);
        console.log("Employee Salary:" + this.salary);

    }
}

class Tester extends Employee{

    constructor(name, salary, tool){

        super(name, salary);
        this.tool = tool;
    }
    displayTester(){

        console.log("Tool:" + this.tool);
    }
}

const t1 = new Tester("Chinnu", 20000, "Playwright");
t1.displayEmployee();
t1.displayTester();
*/

//calling method using super keyword

/* class Login{

    loginDetails(){

        console.log("User logged successfully");

    }

}

class Adminlogin extends Login{

    loginDetails(){
        super.loginDetails();
    console.log("Admin login successful");
    }
}

const a1 = new Adminlogin();
a1.loginDetails();
*/