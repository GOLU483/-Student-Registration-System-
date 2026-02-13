  let students = JSON.parse(localStorage.getItem("students")) || [];
        let editIndex = null;

        document.getElementById("studentForm").addEventListener("submit", function(e) {
            e.preventDefault();

            let name = document.getElementById("name").value;
            let studentId = document.getElementById("studentId").value;
            let email = document.getElementById("email").value;
            let contact = document.getElementById("contact").value;

            let student = { name, studentId, email, contact };

            if (editIndex === null) {
                students.push(student);
            } else {
                students[editIndex] = student;
                editIndex = null;
            }

            localStorage.setItem("students", JSON.stringify(students));

            displayStudents();
            this.reset();
        });

        function displayStudents() {
            let tableBody = document.querySelector("#studentTable tbody");
            tableBody.innerHTML = "";
              students.forEach((s, index) => {
                let row = `
                    <tr>
                        <td>${s.name}</td>
                        <td>${s.studentId}</td>
                        <td>${s.email}</td>
                        <td>${s.contact}</td>
                        <td>
                            <button class="btn-edit" onclick="editStudent(${index})">Edit</button>
                            <button class="btn-delete" onclick="deleteStudent(${index})">Delete</button>
                        </td>
                    </tr>`;
                tableBody.innerHTML += row;
            });
        }

        function editStudent(index) {
            let s = students[index];

            document.getElementById("name").value = s.name;
            document.getElementById("studentId").value = s.studentId;
            document.getElementById("email").value = s.email;
            document.getElementById("contact").value = s.contact;

            editIndex = index;
        }

        function deleteStudent(index) {
            if (confirm("Are you sure you want to delete this student?")) {
                students.splice(index, 1);
                localStorage.setItem("students", JSON.stringify(students));
                displayStudents();
            }
        }

        displayStudents();

