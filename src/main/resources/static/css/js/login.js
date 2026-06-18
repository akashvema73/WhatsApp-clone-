async function login() {

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const errorMessage = document.getElementById("error-message");

    errorMessage.innerText = "";

    if (!email || !password) {
        errorMessage.innerText = "Please fill all fields";
        return;
    }

    try {

        const response = await fetch("/api/auth/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                email: email,
                password: password
            })
        });

        const data = await response.json();

        if (!response.ok) {
            errorMessage.innerText =
                data.message || "Invalid email or password";
            return;
        }

        // JWT token save karo (agar backend token return karta hai)
        if (data.token) {
            localStorage.setItem("token", data.token);
        }

        // User email save karo
        localStorage.setItem("userEmail", email);

        window.location.href = "/chat";

    } catch (error) {

        console.error(error);

        errorMessage.innerText =
            "Server error. Please try again.";
    }
}