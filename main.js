const signupBtn = document.getElementById("signupBtn");
const message = document.getElementById("message");

signupBtn.addEventListener("click", () => {
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document
        .getElementById("confirmPassword")
        .value.trim();

    if (!name || !email || !password || !confirmPassword) {
        message.textContent = "❗ Please fill all fields";
        message.style.color = "red";
        return;
    }

    if (password.length < 6) {
        message.textContent = "❗ Password must be at least 6 characters";
        message.style.color = "red";
        return;
    }

    if (password !== confirmPassword) {
        message.textContent = "❗ Passwords do not match";
        message.style.color = "red";
        return;
    }

    message.textContent = "✅ Account created successfully (UI only)";
    message.style.color = "green";

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("password").value = "";
    document.getElementById("confirmPassword").value = "";
});
