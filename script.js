
let students = [];

// Add Student
function addStudent() {

    let name = document.getElementById("studentName").value.trim();

    if (name === "") {
        alert("Please enter student name");
        return;
    }

    // Check duplicate name
    let exists = students.some(function(student) {
        return student.name.toLowerCase() === name.toLowerCase();
    });

    if (exists) {
        alert("Student already exists!");
        return;
    }

    let student = {
        name: name,
        status: "Not Marked"
    };

    students.push(student);

    document.getElementById("studentName").value = "";

    displayStudents();
}


// Display Students
function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        let li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${student.name} - ${student.status}
            </span>

            <div>
                <button class="present-btn"
                onclick="markAttendance(${index}, 'Present')">
                Present
                </button>

                <button class="absent-btn"
                onclick="markAttendance(${index}, 'Absent')">
                Absent
                </button>

                <button class="remove-btn"
                onclick="removeStudent(${index})">
                Remove
                </button>
            </div>
        `;

        list.appendChild(li);

    });

    updateCount();
}


// Mark Attendance
function markAttendance(index, status) {

    students[index].status = status;

    displayStudents();
}


// Remove Student
function removeStudent(index) {

    students.splice(index, 1);

    displayStudents();
}


// Calculate Present and Absent
function updateCount() {

    let present = 0;
    let absent = 0;

    students.forEach(function(student) {

        if (student.status === "Present") {
            present++;
        }

        else if (student.status === "Absent") {
            absent++;
        }

    });

    document.getElementById("presentCount").innerText = present;

    document.getElementById("absentCount").innerText = absent;
}
