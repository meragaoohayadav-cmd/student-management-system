const signupForm = document.getElementById("signupForm");

if (signupForm) {
    signupForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const student = {
            name: name,
            email: email,
            password: password
        };

        localStorage.setItem("student", JSON.stringify(student));

        alert("Registration Successful!");

        window.location.href = "dashboard.html";
    });
}
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const email = document.getElementById("loginEmail").value;
        const password = document.getElementById("loginPassword").value;

        const student = JSON.parse(localStorage.getItem("student"));

        if (student && student.email === email && student.password === password) {
            alert("Login Successful!");
            window.location.href = "dashboard.html";
        } else {
            alert("Invalid Email or Password!");
        }
    });
}
function logout(){
    alert ("Logged out successfully!");
    window.location.href = "login.html";

}
const studentForm = document.getElementById("studentForm");

if (studentForm) {
    studentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("studentName").value;
        const id = document.getElementById("studentId").value;
        const email = document.getElementById("studentEmail").value;
        const course = document.getElementById("studentCourse").value;

        const newStudent = {
            name: name,
            id: id,
            email: email,
            course: course
        };

        let students = JSON.parse(localStorage.getItem("students")) || [];

        students.push(newStudent);

        localStorage.setItem("students", JSON.stringify(students));

        alert("Student Added Successfully!");

        studentForm.reset();
    });
}
const studentList = document.getElementById("studentList");

if (studentList) {
    const students = JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(function(student) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
    `;

    const actionCell = document.createElement("td");

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function() {
        let latestStudents = JSON.parse(localStorage.getItem("students")) || [];

        const index = latestStudents.findIndex(function(item) {
            return item.id === student.id;
        });

        if (index !== -1) {
            latestStudents.splice(index, 1);

            localStorage.setItem("students", JSON.stringify(latestStudents));

            row.remove();

            alert("Student Deleted Successfully!");
        }
    });

    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    studentList.appendChild(row);
});
}
const editStudentForm = document.getElementById("editStudentForm");

if (editStudentForm) {
    editStudentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const id = document.getElementById("editStudentId").value;
        const name = document.getElementById("editStudentName").value;
        const email = document.getElementById("editStudentEmail").value;
        const course = document.getElementById("editStudentCourse").value;

        let students = JSON.parse(localStorage.getItem("students")) || [];

        const studentIndex = students.findIndex(function(student) {
            return student.id === id;
        });

        if (studentIndex !== -1) {
            students[studentIndex].name = name;
            students[studentIndex].email = email;
            students[studentIndex].course = course;

            localStorage.setItem("students", JSON.stringify(students));

            alert("Student Updated Successfully!");
        } else {
            alert("Student ID Not Found!");
        }
    });
}
const searchStudent = document.getElementById("searchStudent");

if (searchStudent) {
    searchStudent.addEventListener("input", function() {
        const searchValue = searchStudent.value.toLowerCase();
        const rows = document.querySelectorAll("#studentList tr");

        rows.forEach(function(row) {
            const studentDetails = row.textContent.toLowerCase();

            if (studentDetails.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
}