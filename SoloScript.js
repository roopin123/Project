function loginCheck(event) {
    event.preventDefault();

    const uid = document.getElementById("uid").value;
    const pass = document.getElementById("pass").value;

    fetch('Login.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: `uid=${encodeURIComponent(uid)}&pass=${encodeURIComponent(pass)}`
    })
    .then(response => response.text())
    .then(data => {
        console.log("Login result:", data); 

        if (data.trim() === "success") {
    localStorage.setItem("loggedInUser", uid);  // <-- ADD THIS
    document.getElementById("lin").style.display = "none";
    document.getElementById("mainPage").style.display = "block";
}

        } else {
            alert(data);
        }
    })
    .catch(error => console.error('Error:', error));
}
// Function to check login status on main page
function checkLogin() {
    let loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
        window.location.href = "Solo.html"; // Redirect if not logged in
    } else {
        document.getElementById("profileUsername").innerText = loggedInUser;
    }
}

// Function to handle logout
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "Solo.html"; // Redirect to login page
}

// Function to show a specific section in the main page
function showSection(sectionId) {
    let sections = document.querySelectorAll(".section");
    sections.forEach(section => section.style.display = "none");

    document.getElementById(sectionId).style.display = "block";
}

// Function to filter exercises by difficulty
function filterExercises() {
    let filterValue = document.getElementById("filterDifficulty").value;
    let exercises = document.querySelectorAll(".exercise-item");

    exercises.forEach(exercise => {
        if (filterValue === "all" || exercise.classList.contains(filterValue)) {
            exercise.style.display = "block";
        } else {
            exercise.style.display = "none";
        }
    });
}

// Function to mark an exercise as completed
function markComplete(button) {
    let exercise = button.parentElement;
    exercise.remove();

    let completedCount = parseInt(localStorage.getItem("completedExercises") || "0");
    completedCount++;
    localStorage.setItem("completedExercises", completedCount);
    document.getElementById("completedExercises").innerText = completedCount;
}

// Load completed exercises count on page load
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("completedExercises")) {
        document.getElementById("completedExercises").innerText = localStorage.getItem("completedExercises") || "0";
    }
});
