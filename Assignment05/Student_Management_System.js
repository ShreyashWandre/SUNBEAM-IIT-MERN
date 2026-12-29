

const Students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
    
];
// Q1 DISPLAYING details of all students 
Students.forEach(s => {
        console.log(s);
  });  

// Q2 Desplayig name , email,course of all student by map method  
Students.map((student) => {
    console.log(student.name);
    console.log(student.email);
    console.log(student.course);
});
 // Q3 Display all students belonging to the mern stack usimg filter method
console.log("Mern stack students : ");
const Mern_stud = Students.filter((e)=>e.course==="MERN Stack").forEach((e) =>console.log(e.name));

// Q4 Display all students who scored more than 75 marks  using filter method
console.log("Students scored more than 75 marks: ");
const toppers = Students.filter((e)=> e.marks>75).forEach((e)=> console.log(e.name));

// Q5 Find the student whose ID is 3 using the find() method.
console.log("Id3_finding");
const Id3_finding = Students.find((e)=> e.id===3);
console.log(Id3_finding);

// Q6 Sort students by their marks in descending order using the sort() method.

const order_by_desc_mark = Students.sort((a,b)=> b.marks- a.marks);
console.log(order_by_desc_mark);

// Q7 Display the names of all students in uppercase using the map() method
const upper_case_name = Students.map((e)=>e.name.toUpperCase());
console.log(upper_case_name);

// Same to lowercase- Turn name into lower case by map() method
const Lower_case_name = Students.map((e)=>e.name.toLowerCase());
console.log(Lower_case_name);