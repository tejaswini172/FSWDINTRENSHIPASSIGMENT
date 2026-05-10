let students = [
    {
        name: "Rahul",
        marks: [85, 90, 88]
    },
    {
        name: "Anjali",
        marks: [78, 82, 80]
    },
    {
        name: "Tejas",
        marks: [92, 95, 91]
    }
];

for (let i = 0; i < students.length; i++) {

    let total = 0;

    for (let j = 0; j < students[i].marks.length; j++) {
        total += students[i].marks[j];
    }

    let average = total / students[i].marks.length;

    console.log("Student Name: " + students[i].name);
    console.log("Marks: " + students[i].marks.join(", "));
    console.log("Average Marks: " + average);
    console.log("----------------------");
}