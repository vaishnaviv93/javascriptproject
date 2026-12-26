//Task1
//regular function:Calculateresult
/*
function calculateresult(marks){
    if (marks >=50){
        return "Pass";
    }
    else {
        return "Fail";
    }
}
//arrow function: displayresult
let displayresult = (name, result) =>{
    console.log(name + ":" + result);

}
//learner data in array
let learnersdata = [

    {Name: "Anu",marks: 75},
    {Name: "Rahul",marks: 42},
    {Name: "Meena",marks: 68},
    {Name: "Arun",marks: 35}
];
//process data and display of result
for (let student of learnersdata){
    let result = calculateresult(student.marks);
    displayresult(student.Name, result);
}
*/

//Task2
//Student details
let students = [ 
{ name: "John", marks: 85, grade: "A" }, 
{ name: "David", marks: 72, grade: "B" }, 
{ name: "Peter", marks: 90, grade: "A+" }, 
{ name: "Sarah", marks: 65, grade: "C" }
]; 
students.forEach (function(students){
    console.log(students.name +" - "+ students.marks + " - " + students.grade);
//Names of students
});
let names = students.map(function(students){
    return students.name;
});
console.log(names);
//Student details who scored >=80
let topscores = students.filter(function(students){
    return students.marks >=80;
});
console.log(topscores);


    


