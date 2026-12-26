class Payment{

    makePayment(){

        console.log("Processing general payment");

    }
}

class Creditcard extends Payment{

    makePayment(){

        console.log("Processing payment with credit card");
    }
}

class Upi extends Payment{

    makePayment(){

        console.log("Processing UPI payment");
    }
}

const c1 = new Creditcard();
c1.makePayment();
const u1 = new Upi();
u1.makePayment();
