// Student Grade Tracker

let students = [
    {
        name: "Hilda",
        grade: 85
    },
    {
        name: "Brian",
        grade: 72
    },
    {
        name: "Grace",
        grade: 90
    },
    {
        name: "John",
        grade: 65
    }
];

for (let i = 0; i < students.length; i++) {
    console.log("Student:", students[i].name);
    console.log("Grade:", students[i].grade);

    if (students[i].grade >= 80) {
        console.log("Performance: Excellent");
    } else if (students[i].grade >= 50) {
        console.log("Performance: Pass");
    } else {
        console.log("Performance: Fail");
    }

    console.log("----------------");
}