//single inheritance
//parent class
class Employee{

    constructor(name, empID){
        this.name = name;
        this.empID = empID;
    }
    login(){
        console.log(this.name   +  ": Login successfully");
    }
    employeedetails(){
        console.log("EmpName:" + this.name);
        console.log("empID:" + this.empID);
    }
}
//child class; extends- used to call 1 class to another class
class Developer extends Employee{
    constructor(name, empID, Technology){
        super(name, empID);
        this.Technology = Technology;
    }

    developerDetails(){
        console.log("Technology:" + this.Technology);
    }
}

const d1 = new Developer("Chinnu", 31, "Javascript");
d1.login();
d1.employeedetails();
d1.developerDetails();

