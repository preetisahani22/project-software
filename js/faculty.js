document.addEventListener('DOMContentLoaded', () => {
    populateDropdowns();
    setupTestFields();
    
    const form = document.getElementById('addStudentForm');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const fileInput = document.getElementById('profileImg');
            let img = "assets/profile-images/default.jpg";
            if (fileInput.files[0]) img = await convertImageToBase64(fileInput.files[0]);

            const newStudent = {
                id: "STU" + Date.now().toString().slice(-4),
                firstName: document.getElementById('fName').value,
                lastName: document.getElementById('lName').value,
                dob: document.getElementById('dob').value,
                education: document.getElementById('education').value,
                parentNumber: document.getElementById('parentNo').value,
                profileImage: img,
                attendance: {},
                remarks: [],
                assignedTest: null
            };

            const students = getStudents();
            students.push(newStudent);
            saveAllStudents(students);
            alert("Student Added! ID: " + newStudent.id);
            form.reset();
            populateDropdowns();
        });
    }
});

function populateDropdowns() {
    const students = getStudents();
    const selects = ['attnStudentSelect', 'testStudentSelect'];
    selects.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.innerHTML = "";
            students.forEach(s => {
                el.innerHTML += `<option value="${s.id}">${s.firstName} (${s.id})</option>`;
            });
        }
    });
}

function setupTestFields() {
    const container = document.getElementById('mcqContainer');
    if (!container) return;
    for (let i = 1; i <= 15; i++) {
        container.innerHTML += `
            <div class="card mb-2 p-2 border-warning">
                <input type="text" class="form-control mb-1 q-text" placeholder="Question ${i}">
                <input type="text" class="form-control form-control-sm opt" placeholder="Correct Answer">
            </div>`;
    }
}

function assignTestToStudents() {
    const selected = Array.from(document.getElementById('testStudentSelect').selectedOptions).map(o => o.value);
    const questions = Array.from(document.querySelectorAll('.q-text')).map((q, i) => ({
        question: q.value,
        correct: document.querySelectorAll('.opt')[i].value
    }));

    selected.forEach(id => {
        updateStudentData(id, { assignedTest: { questions, completed: false, score: 0 } });
    });
    alert("Test Assigned!");
}

function markAttendance(status) {
    const id = document.getElementById('attnStudentSelect').value;
    const date = document.getElementById('attnDate').value;
    if (!id || !date) return alert("Select student and date");
    const student = getStudentById(id);
    student.attendance[date] = status;
    updateStudentData(id, { attendance: student.attendance });
    alert("Attendance Marked!");
}