console.log("feedback.js loaded ✅");

// 🔐 USER-ONLY GUARD (RUNS IMMEDIATELY)
const role = localStorage.getItem("role");
const token = localStorage.getItem("token");

if (!token) {
  window.location.replace("login.html");
  throw new Error("No token");
}


if (role === "admin") {
  // Admins should NOT be on feedback page
  window.location.replace("admin-dashboard.html");
  throw new Error("Admin redirected");
}

// ✅ FEEDBACK SUBMIT FUNCTION
async function submitFeedback(event) {
  event.preventDefault(); // 🔥 THIS STOPS PAGE REFRESH

  const feedback = document.getElementById("feedback").value;
  const category = document.getElementById("category").value;
  const msg = document.getElementById("msg");

  msg.textContent = "";

  if (!feedback || !category) {
    msg.textContent = "Please fill all fields";
    msg.className = "message error";
    return;
  }

 const res = await fetch("http://localhost:5000/api/feedback", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: "Bearer " + token
  },
  body: JSON.stringify({ feedback, category })
});

if (!res.ok) {
  const text = await res.text(); // 👈 DON'T parse JSON
  msg.textContent = "Session expired. Please login again.";
  msg.className = "message error";
  console.error("Backend error:", text);
  return;
}

const data = await res.json();



  if (res.ok) {
    msg.textContent = data.message;
    msg.className = "message success";
    document.getElementById("feedback").value = "";
    document.getElementById("category").value = "";

    loadMyFeedbacks(); // refresh history
  } else {
    msg.textContent = data.message || "Error";
    msg.className = "message error";
  }
}

// 📜 LOAD MY FEEDBACK HISTORY
async function loadMyFeedbacks() {
  const list = document.getElementById("myFeedbacks");

  // safety check
  if (!list) return;

  try {
    const res = await fetch(
      "http://localhost:5000/api/feedback/my-feedbacks",
      {
        headers: {
          Authorization: "Bearer " + token
        }
      }
    );

    const data = await res.json();
    list.innerHTML = "";

    if (data.length === 0) {
      list.innerHTML = "<li>No feedback submitted yet.</li>";
      return;
    }

    data.forEach(f => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${f.category}</strong><br>
        ${f.feedback}<br>
        <b>Status:</b> ${f.status}<br>
        <b>Admin Comment:</b> ${f.adminComment || "—"}
      `;
      list.appendChild(li);
    });

  } catch (err) {
    console.error("Failed to load feedbacks", err);
  }
}
// 🔗 CONNECT FORM SUBMIT TO FUNCTION
const form = document.getElementById("feedbackForm");
if (form) {
  form.addEventListener("submit", submitFeedback);
}

// load feedback history on page load
loadMyFeedbacks();

