/** 
1. CREATE subjects array
   → Store default subject names

2. CREATE displaySubjects()
   → Get subjects container
   → Clear existing content
   → FOR EACH subject in subjects:
       → Create subject row
       → Create subject label
       → Create marks input
       → Create remove button
       → Attach remove event with subject index
       → Append elements to row
       → Append row to container

3. CREATE addSubject()
   → Get new subject input
   → Read and trim subject name
   → Validate input
   → Add subject to array
   → Call displaySubjects()
   → Clear input field

4. CREATE removeSubject(index)
   → Remove subject from array using index
   → Call displaySubjects()

5. CREATE calculateResult()
   → Get student name and age
   → Get all marks inputs
   → Initialize totalMarks = 0
   → Initialize passed = true
   → Validate student details
   → Validate each subject's marks
   → Calculate total marks
   → Check pass/fail condition
   → Calculate percentage
   → Prepare result details
   → Display result in DOM

6. EXECUTE displaySubjects()
   → Render initial subjects when page loads
*/

/** 
let subjects = [
    "DSA",
    "DBMS",
    "Frontend",
    "Backend",
    "AI",
    "Cloud"
];

function displaySubjects() {

    let container = document.getElementById("subjects");

    container.innerHTML = "";

    subjects.forEach(function(subject, index) {

        let row = document.createElement("div");
        row.className = "subject-row";

        // 1.
        let label = document.createElement("span");
        label.textContent = subject;

        // 2
        let input = document.createElement("input");
        input.type = "number";
        input.placeholder = "Marks";
        input.min = 0;
        input.max = 100;

        // 3. 
        let removeButton = document.createElement("button");
        removeButton.textContent = "X";
        removeButton.className = "remove-btn";
        removeButton.onclick = function() {
            removeSubject(index);
        };

        // append elements to row
        row.appendChild(label);
        row.appendChild(input);
        row.appendChild(removeButton);

        // append row to container
        container.appendChild(row);
    });
}

function addSubject() {

    let input = document.getElementById("newSubject");

    let subjectName = input.value.trim();

    if (subjectName === "") {
        alert("Enter a subject name");
        return;
    }

    subjects.push(subjectName);

    displaySubjects();

    input.value = "";
}

function removeSubject(index) {

    subjects.splice(index, 1);

    displaySubjects();
}

function calculateResult() {

    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;

    let marksInputs = document.querySelectorAll("#subjects input");

    let totalMarks = 0;
    let passed = true;

    if (
        name === "" ||
        age === "" ||
        !Number.isInteger(Number(age)) ||
        Number(age) <= 0 ||
        subjects.length === 0
    ) {
        alert("Please enter valid student details and at least one subject.");
        return;
    }

    for (let input of marksInputs) {

        if (
            input.value.trim() === "" ||
            !Number.isFinite(Number(input.value)) ||
            Number(input.value) < 0 ||
            Number(input.value) > 100
        ) {
            alert("Enter valid marks between 0 and 100 for every subject.");
            return;
        }

        let marks = Number(input.value);

        totalMarks += marks;

        if (marks < 35) {
            passed = false;
        }
    }

    let maximumMarks = subjects.length * 100;

    let percentage = (totalMarks / maximumMarks) * 100;

    let status;

    if (passed) { status = "Pass"; }
    else { status = "Fail"; }

    let result = document.getElementById("result");

    result.textContent = "";

    let details = [
        "Name: " + name,
        "Age: " + age,
        "Total Subjects: " + subjects.length,
        "Total Marks: " + totalMarks + "/" + maximumMarks,
        "Percentage: " + percentage.toFixed(2) + "%",
        "Status: " + status
    ];

    for (let detail of details) {
        let paragraph = document.createElement("p");
        paragraph.textContent = detail;
        result.appendChild(paragraph);
    }
}

displaySubjects();
*/

