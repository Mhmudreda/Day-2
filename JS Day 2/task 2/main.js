
//================= Task 2 =======================================

let student = {
    name: 'Mahmoud',
    age:24,
    grade: 'B',
    isGraduated: true
}

console.log( student.name , student.age );
student.grade='A';
console.log(student.grade);
console.log(Object.keys(student));
console.log(Object.values(student));
student.email='mahmoud@gmail'
console.log(student);
delete student.isGraduated;
console.log(student);





