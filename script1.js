function joinAlert() {
    alert("Welcome to SwiftFit Gym! Let's get started 💪");
}

function validateForm() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill in all required fields");
        return false;
    }
    alert("Message sent successfully!");
    return true;
}

function toggleMode() {
    document.body.classList.toggle("dark");
}
