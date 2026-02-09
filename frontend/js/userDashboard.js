const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

if (!token || role !== "user") {
  window.location.href = "login.html";
}

// 🔓 LOGOUT
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// 📤 SUBMIT FEEDBACK
async function submitFeedback() {
  const feedback = document.getElementById("feedback").value;
  const category = document.getElementById("category").value;
  const msg = document.getElementById("msg");

  msg.textContent = "";

  if (!feedback || !category) {
    msg.textContent = "All fields required";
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

  const data = await res.json();

  if (res.ok) {
    msg.textContent = data.message;
    msg.className = "message success";
    document.getElementById("feedback").value = "";
    document.getElementById("category").value = "";
    loadMyFeedbacks();
  } else {
    msg.textContent = data.message;
    msg.className = "message error";
  }
}

// 📜 LOAD FEEDBACK HISTORY
async function loadMyFeedbacks() {
  const list = document.getElementById("myFeedbacks");
  list.innerHTML = "";

  const res = await fetch(
    "http://localhost:5000/api/feedback/my-feedbacks",
    {
      headers: {
        Authorization: "Bearer " + token
      }
    }
  );

  const data = await res.json();
  
let pending = 0, resolved = 0;
document.getElementById("total").innerText = data.length;


  if (data.length === 0) {
    list.innerHTML = "<li>No feedback yet</li>";
    return;
  }

   data.forEach(f => {
    if (f.status === "Pending") pending++;
    if (f.status === "Resolved") resolved++;
   const li = document.createElement("li");
   const statusColor =
  f.status === "Resolved" ? "green" :
  f.status === "In Progress" ? "orange" : "gray";

li.innerHTML = `
  <h4>${f.category}</h4>
  <p>${f.feedback}</p>

  <p>
    <b>Status:</b>
    <span style="color:${statusColor}; font-weight:600">
      ${f.status}
    </span>
  </p>

  ${
    f.adminComment
      ? `<p style="background:#f0fdf4; padding:8px; border-radius:8px">
           <b>Admin Reply:</b><br>${f.adminComment}
         </p>`
      : `<p style="color:#9ca3af"><i>No admin response yet</i></p>`
  }
`;

list.appendChild(li);
   
  });

  document.getElementById("pending").innerText = pending;
  document.getElementById("resolved").innerText = resolved;

}

// 🔄 LOAD ON PAGE OPEN
loadMyFeedbacks();
