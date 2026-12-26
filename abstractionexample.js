//implementation details hiding
//show functionality details only

class Atm{

    #balance= 10000;

    withdraw(amount){

        if(amount >0 && amount <=this.#balance){
            this.#processTransaction(amount);
            debugger;
            console.log("Please collect cash");
    
        }
        else{
            console.log("Insufficient balance");
        }

    }
        #processTransaction(amount){
            this.#balance = this.#balance-amount;
            console.log("Transaction");
        }

        checkBalance(){
            console.log("Available balance:" + this.#balance);
        }
    
}
const a1 = new Atm();
a1.withdraw(1000);
a1.checkBalance();
