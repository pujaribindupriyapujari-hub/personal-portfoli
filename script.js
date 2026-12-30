
function sendMessage() {

    // Get input values

    let name = document.getElementById("name").value.trim();

    let email = document.getElementById("email").value.trim();

    let message = document.getElementById("message").value.trim();

    // Check empty fields

    if (name === "" || email === "" || message === "") {

        alert("Please fill all the fields");

        return;
    }

    // Validate email

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address");

        return;
    }

    // Display success message

    document.getElementById("result").innerHTML =
        "Thank you " + name + "! Your message has been received.";

    // Clear form

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("message").value = "";

}
