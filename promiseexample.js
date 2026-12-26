//promise

/*
let promise = new Promise((resolve, reject) =>{
    let success = true;
    if(success){
        resolve("task completed");
    }
    else("task failed");
});
*/

// .then, .catch, .finally

/*
let promise = new Promise((resolve, reject) => {
    resolve("login successfully");
});
promise.then((result) =>{
    console.log(result);
})
.catch((error) =>{
    console.log(error);
})
.finally(() =>{
    console.log("Process completed");
});
*/


function getData(){
  return  new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
            
        }, 2000);
    });
}
async function display(){
    let result = await getData();
    console.log(result);
    console.log("end");
}
display();



