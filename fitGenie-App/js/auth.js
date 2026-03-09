// Global Constants
const BACKEND_API_BASE = "http://localhost:9090/api";
const GOOGLE_CLIENT_ID = "YOUR_GOOGLE_CLIENT_ID"; // User to replace this with real key

// Initialize Google Identity Services
window.onload = function () {
    const btnContainer = document.getElementById("googleBtnContainer");
    const mockBtn = document.getElementById("mockGoogleBtn");

    if (btnContainer && GOOGLE_CLIENT_ID !== "YOUR_GOOGLE_CLIENT_ID") {
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: handleCredentialResponse
        });
        google.accounts.id.renderButton(
            btnContainer,
            { theme: "outline", size: "large", text: "continue_with" }
        );
        // Hide fallback since real one rendered
        if (mockBtn) mockBtn.style.display = "none";
    }
};

// Handle Real Google JWT Credential Response
window.handleCredentialResponse = async function (response) {
    // Decode JWT token
    const base64Url = response.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
    }).join(''));

    const responsePayload = JSON.parse(jsonPayload);

    const googleUser = {
        name: responsePayload.name,
        email: responsePayload.email,
        photoUrl: responsePayload.picture
    };

    await loginToBackend(googleUser);
};

// Main Backend Connectivity Function
async function loginToBackend(userData) {
    try {
        const res = await fetch(`${BACKEND_API_BASE}/users/google-login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        if (res.ok) {
            const dbUser = await res.json();
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("fitGenieUser", JSON.stringify({
                id: dbUser.id,
                displayName: dbUser.name,
                email: dbUser.email,
                photoURL: dbUser.photoUrl || userData.photoUrl
            }));
            window.location.href = "dashboard.html";
        } else {
            alert("Failed to authenticate with backend database.");
        }
    } catch (err) {
        console.error("Backend login error:", err);
        alert("Could not connect to backend server at " + BACKEND_API_BASE + "\nMake sure your Spring Boot server is running!");
    }
}

// Classic Login via Spring Boot Backend
window.loginUser = async function () {
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
        alert("Please enter email and password.");
        return;
    }

    try {
        const res = await fetch(`${BACKEND_API_BASE}/users/login`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const statusText = await res.text();

        if (res.ok && statusText === "Login success") {
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("fitGenieUser", JSON.stringify({
                displayName: "FitGenie User",
                email: email
            }));
            window.location.href = "dashboard.html";
        } else {
            alert(statusText); // e.g., "User not found" or "Invalid password"
        }
    } catch (err) {
        console.error("Login Error:", err);
        alert("Could not connect to backend server at " + BACKEND_API_BASE);
    }
};

// Classic Registration via Spring Boot Backend
window.registerUser = async function () {
    // In our UI, register has a "Full Name" input before the email, but no ID.
    // Let's grab inputs by type if possible, or assume it's basic.
    const inputs = document.querySelectorAll('.form-container input');
    let name = "New User";
    let email = "";
    let password = "";

    if (inputs.length >= 3) {
        name = inputs[0].value;
        email = inputs[1].value;
        password = inputs[2].value;
    } else {
        email = document.getElementById("email")?.value;
        password = document.getElementById("password")?.value;
    }

    if (!email || !password || !name) {
        alert("Please fill in all registration fields.");
        return;
    }

    try {
        const res = await fetch(`${BACKEND_API_BASE}/users/register`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, email, password, gender: "Not Specified", age: 0 })
        });

        const statusText = await res.text();

        if (res.ok && statusText === "User registered successfully") {
            // Auto login after successful registration
            localStorage.setItem("loggedIn", "true");
            localStorage.setItem("fitGenieUser", JSON.stringify({
                displayName: name,
                email: email
            }));
            window.location.href = "dashboard.html";
        } else {
            alert(statusText); // e.g., "Email already exists"
        }
    } catch (err) {
        console.error("Registration Error:", err);
        alert("Could not connect to backend server at " + BACKEND_API_BASE);
    }
};

// Global Logout Function
window.logoutUser = function (event) {
    if (event) event.preventDefault();
    localStorage.removeItem("loggedIn");
    localStorage.removeItem("fitGenieUser");
    window.location.href = "login.html";
};

// Simple Mock Auth State Listener (Checks local storage instead of Firebase)
function checkAuthState() {
    const isLoggedIn = localStorage.getItem("loggedIn") === "true";
    const currentPath = window.location.pathname;

    if (isLoggedIn) {
        // Redirect away from login/register if already logged in
        if (currentPath.includes("login.html") || currentPath.includes("register.html")) {
            window.location.href = "dashboard.html";
        }
    } else {
        // Clear just in case
        localStorage.removeItem("loggedIn");
        localStorage.removeItem("fitGenieUser");
    }
}

// Run auth check on load
document.addEventListener('DOMContentLoaded', checkAuthState);