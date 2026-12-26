class Student{

    #studentName;
    #mark;

    constructor(name, mark){
        this.#studentName = name;
        this.#mark = mark;
    }
    getDetails(){
        console.log(this.#studentName);
        console.log(this.#mark);
    }
updateMark(newMark){
if(newMark>=0 && newMark <=100){
this.#mark= newMark;
}
else{
console.log("Invalid mark");
}
}
}
const s1= new Student("Chinnu", 120);
//s1.updateMark(87);
s1.updateMark(-1);
s1.getDetails();
