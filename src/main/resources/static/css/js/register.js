async function registerUser() {

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const message = document.getElementById("message");

    message.innerText = "";

    if (!name || !email || !password || !confirmPassword) {
        message.innerText = "Please fill all fields";
        return;
    }

    if (password !== confirmPassword) {
        message.innerText = "Passwords do not match";
        return;
    }

    try {
        const response = await fetch("/api/auth/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            message.innerText = data.message || "Registration failed";
            return;
        }

        message.innerText = data.message || "Registration successful";
        window.location.href = "/login";
    } catch (error) {
        console.error(error);
        message.innerText = "Server error. Please try again.";
    }
}
