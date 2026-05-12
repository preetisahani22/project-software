document.addEventListener('DOMContentLoaded', () => {
    const studentId = sessionStorage.getItem('currentStudentId');
    const student = getStudentById(studentId);

    if (student) {
        // Display Profile Info
        document.getElementById('studentName').innerText = `${student.firstName} ${student.lastName}`;
        document.getElementById('studentIDDisplay').innerText = `ID: ${student.id}`;
        document.getElementById('profileImgDisplay').src = student.profileImage;

        // Display Attendance
        const attnBody = document.getElementById('attnBody');
        Object.entries(student.attendance).forEach(([date, status]) => {
            attnBody.innerHTML += `<tr><td>${date}</td><td>${status}</td></tr>`;
        });

        // Load Test
        loadTest(student);
    }
});

function loadTest(student) {
    const status = document.getElementById('testStatus');
    const area = document.getElementById('quizArea');
    const container = document.getElementById('questionContainer');

    if (!student.assignedTest) {
        status.innerText = "No test assigned by faculty.";
    } else if (student.assignedTest.completed) {
        status.classList.add('d-none');
        document.getElementById('resultArea').classList.remove('d-none');
        document.getElementById('scoreVal').innerText = student.assignedTest.score;
    } else {
        status.classList.add('d-none');
        area.classList.remove('d-none');
        student.assignedTest.questions.forEach((q, i) => {
            container.innerHTML += `
                <div class="mb-3 p-2 border rounded bg-light">
                    <p class="mb-1 fw-bold">${i + 1}. ${q.question}</p>
                    <input type="text" class="form-control form-control-sm ans-input" placeholder="Your Answer">
                </div>`;
        });
    }
}

[span_4](start_span)// Auto-Evaluation Logic[span_4](end_span)
function submitQuiz() {
    const studentId = sessionStorage.getItem('currentStudentId');
    const student = getStudentById(studentId);
    const userAnswers = Array.from(document.querySelectorAll('.ans-input')).map(input => input.value.trim().toLowerCase());
    const correctAnswers = student.assignedTest.questions.map(q => q.correct.trim().toLowerCase());

    let marks = 0;
    for (let i = 0; i < correctAnswers.length; i++) {
        if (userAnswers[i] === correctAnswers[i]) {
            marks++; [span_5](start_span)// Add 1 mark for each correct answer[span_5](end_span)
        }
    }

    updateStudentData(studentId, { 
        assignedTest: { ...student.assignedTest, completed: true, score: marks } 
    });

    location.reload(); // Refresh to show results
}