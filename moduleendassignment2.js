 //Task1 Classes, Objects, Constructor & Methods
 /*class TestResult{

    constructor(testName, status){
        this.testName = testName;
        this.status = status;
    }
        showResult(){
            console.log("Test Name: " + this.testName);
            console.log("Status: " +this.status);
        }
    
 }
 let loginTest = new TestResult("Login Test", "Passed");
 loginTest.showResult();
 let checkoutTest = new TestResult("Checkout Test", "Failed");
 checkoutTest.showResult();
 */

//Task2: Inheritance & Method Overriding 

class Animal{

    makeSound(){
        console.log("Dog says: woof Woof");
        console.log("Cat says: Meow Meow");
    }
}