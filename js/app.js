// Login Algorithm 
function handleLogin() {
    const userId = document.getElementById('userId').value.trim();
    const urlParams = new URLSearchParams(window.location.search);
    const role = urlParams.get('role');

    if (role === 'faculty') {
        // Faculty login logic (using 'admin' as default) 
        if (userId === 'admin') {
            sessionStorage.setItem('role', 'faculty');
            window.location.href = 'faculty.html';
        } else {
            alert("Invalid Faculty ID");
        }
    } else {
        // Student login logic 
        const student = getStudentById(userId);
        if (student) {
            sessionStorage.setItem('role', 'student');
            sessionStorage.setItem('currentStudentId', userId);
            window.location.href = 'student.html';
        } else {
            alert("Student ID not found");
        }
    }
}

// Utility to convert image file to Base64 for storage 
function convertImageToBase64(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = error => reject(error);
        reader.readAsDataURL(file);
    });
}

function logout() {
    sessionStorage.clear();
    window.location.href = 'index.html';
}