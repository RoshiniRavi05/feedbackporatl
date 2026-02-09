console.log("login.js loaded ✅");

async function login(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const res = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    console.log("LOGIN RESPONSE:", data); // 🔴 VERY IMPORTANT

    if (!res.ok) {
      alert(data.message || "Login failed");
      return;
    }

    // ✅ STORE AUTH DATA
    localStorage.setItem("token", data.token);
    localStorage.setItem("role", data.role);

    // ✅ REDIRECT BASED ON ROLE
    if (data.role === "admin") {
      window.location.href = "admin-dashboard.html";
    } else {
      window.location.href = "user-dashboard.html";
    }

  } catch (err) {
    console.error("Login error:", err);
    alert("Server error");
  }
}
