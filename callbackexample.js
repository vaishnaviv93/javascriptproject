//async callback

function login(callback){
    setTimeout(() => {
        console.log("Login successful");
        callback();
    }, 2000);
}
function dashboard(){
    console.log("welcome dashboard");
}
login(dashboard);


