let students = [
    { id: 101, name: "Amit", marks: 75 },
    { id: 102, name: "Rahul", marks: 58 },
    { id: 103, name: "Priya", marks: 85}
];

function displayStudents(studentList = students) {
    let container = document.getElementById("studentList");
    container.innerHTML = "";

    if(studentList.length === 0) {
        container.textContent = "No students found."
        return;
    }
    studentList.forEach(function(student) {
        let row = document.createElement("div");
        row.className = "student-row";

        let details = document.createElement("span");
        details.textContent = "ID: " + student.id +
            " | Name: " + student.name +
            " | Marks: " + student.marks;

        let status = document.createElement("span");
        status.textContent = student.marks >= 35 ? 
        "Pass" : "Fail";

        row.appendChild(details);
        row.appendChild(status);

        container.appendChild(row);
    });
}

function addStudent() {
    let idInput = document.getElementById("studentId").value;
    let id = Number(idInput);
    let name = document.getElementById("studentName").value.trim();
    let marksInput = document.getElementById("studentMarks").value;
    let marks = Number(marksInput);

    if(idInput.trim() === "" || !Number.isInteger(id) || id <= 0 || name === "" ||
        marksInput.trim() === "" || !Number.isFinite(marks) ||
        marks < 0 || marks > 100) {
            alert("Enter valid student details");
            return;
        }
    
    let existingStuents = students.find(function(student) {
        return student.id === id;
    });
    if(existingStuents) {
        alert("Student ID already exist");
        return;
    }

    let student = {
        id: id,
        name: name,
        marks: marks
    }
    students.push(student);

    displayStudents();

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("studentMarks").value = "";
}

function searchStudent() {
    let idInput = document.getElementById("searchId").value;
    let id = Number(idInput);

    let result = document.getElementById("searchResult");
    result.innerHTML = "";

    if(idInput.trim() === "" || !Number.isInteger(id) || id <= 0) {
        result.textContent = "Enter a valid student ID.";
        return;
    }

    let student = students.find(function(student) {
        return student.id === id;
    });
    if(student) {
        result.textContent = "ID: " + student.id +
        " | Name: " + student.name + 
        " | Marks: " + student.marks +
        " | Status: " + (student.marks >= 35 ? "Pass" : "Fail");
    } else { 
        result.textContent = " Student not found";
    }
}

function filterPassedStudents() {
    let passedStudents = students.filter(function(student) {
        return student.marks >= 35;
    });
    displayStudents(passedStudents);
}

function calculateAvg() {
    let result = document.getElementById("avgResult");
    if(students.length === 0) {
        result.textContent = "No students available";
        return;
    }

    let totalMarks = students.reduce(function(total, student) {
        return total + student.marks;
    }, 0);

    let avg = totalMarks / students.length;

    result.textContent = "Avg Marks: " + avg.toFixed(2);
}

function deleteStudent() {
    let idInput = document.getElementById("deleteId").value;
    let id = Number(idInput);
    let result = document.getElementById("deleteResult");

    if(idInput.trim() === "" || !Number.isInteger(id) || id <= 0) {
        result.textContent = "Enter a valid Student ID";
        return;
    }

    let student = students.find(function(student) {
        return student.id === id;
    });
    if(!student) {
        result.textContent = "student not found";
        return;
    }

    students = students.filter(function(student) {
        return student.id !== id;
    });
    result.textContent = "student deleted";

    displayStudents();

    document.getElementById("deleteId").value = "";
}

document.getElementById("addBtn").onclick = addStudent;
document.getElementById("searchBtn").onclick = searchStudent;
document.getElementById("filterBtn").onclick = filterPassedStudents;
document.getElementById("avgBtn").onclick = calculateAvg;
document.getElementById("deleteBtn").onclick = deleteStudent;

displayStudents();