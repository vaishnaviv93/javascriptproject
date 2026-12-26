//multi level inheritance
/*
1 parent/base class
2 1 is inherited to 2(child/derived class)
3 2 is inherited to 3(have property and methods of both 2 and 1)
4 3 is inherited to 3(have property and methods of 1,2,3)
*/

//Parent class, customer details
class User{

constructor(name, email){
    this.name = name;
    this.email = email;
}
login(){
    console.log(this.name + " Logged into app");
}
userDetails(){
    console.log("Name:" + this.name +"; Email:" + this.email); 
}

}

class Customer extends User{

    placeOrder(product){
        console.log("Order placed: " + product);

    }


}

class PremiumCustomer extends Customer{
    applyDiscount(){
        console.log("20% premium discount applied");
    }


}
const p1 = new PremiumCustomer("Anu", "abc@gmail.com");
p1.login();
p1.userDetails();
p1.placeOrder("laptop");
p1.applyDiscount();
