const DB_KEY = 'lms_student_data';

[span_5](start_span)// Retrieves all student data from LocalStorage[span_5](end_span)
function getStudents() {
    const data = localStorage.getItem(DB_KEY);
    return data ? JSON.parse(data) : [];
}

[span_6](start_span)// Saves the entire array back to LocalStorage[span_6](end_span)
function saveAllStudents(studentsArray) {
    localStorage.setItem(DB_KEY, JSON.stringify(studentsArray));
}

[span_7](start_span)// Helper to find a specific student by ID[span_7](end_span)
function getStudentById(id) {
    const students = getStudents();
    return students.find(s => s.id === id) || null;
}

[span_8](start_span)// Updates a specific student's record[span_8](end_span)
function updateStudentData(studentId, updatedFields) {
    let students = getStudents();
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
        students[index] = { ...students[index], ...updatedFields };
        saveAllStudents(students);
        return true;
    }
    return false;
}