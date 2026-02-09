const role = localStorage.getItem("role");
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "login.html";
}

if (role !== "admin") {
  alert("Admins only 🚫");
  window.location.href = "login.html";
}

const filter = document.getElementById("filter");


async function loadFeedback() {
  try {
    const res = await fetch("http://localhost:5000/api/admin/feedbacks", {
      headers: {
        "Authorization": `Bearer ${token}`
      }
    });

    if (!res.ok) {
      throw new Error("Unauthorized");
    }

    const data = await res.json();

    document.getElementById("total").innerText = "Total: " + data.length;

    let app = 0, sug = 0, com = 0;
    const list = document.getElementById("feedbackList");
    list.innerHTML = "";

    data.forEach(f => {
      if (f.category === "Appreciation") app++;
      if (f.category === "Suggestion") sug++;
      if (f.category === "Complaint") com++;

      if (filter.value === "All" || filter.value === f.category) {
        const li = document.createElement("li");

li.innerHTML = `
  <strong>${f.category}</strong><br>
  ${f.feedback}<br><br>

  <label>Status:</label>
  <select data-id="${f._id}" class="statusSelect">
    <option ${f.status === "Pending" ? "selected" : ""}>Pending</option>
    <option ${f.status === "In Progress" ? "selected" : ""}>In Progress</option>
    <option ${f.status === "Resolved" ? "selected" : ""}>Resolved</option>
  </select>

  <br><br>

  <textarea 
    placeholder="Admin comment..."
    class="adminComment"
    data-id="${f._id}"
  >${f.adminComment || ""}</textarea>

  <br><br>

  <button class="updateBtn" data-id="${f._id}">Update</button>
`;

list.appendChild(li);

      }
    });

    document.getElementById("app").innerText = app;
    document.getElementById("sug").innerText = sug;
    document.getElementById("com").innerText = com;

  } catch (err) {
    alert("Session expired or unauthorized 🚫");
    localStorage.clear();
    window.location.href = "login.html";
  }
}

filter.addEventListener("change", loadFeedback);
loadFeedback();

document.addEventListener("click", async (e) => {
  if (!e.target.classList.contains("updateBtn")) return;

  const id = e.target.dataset.id;

  const status = document.querySelector(
    `.statusSelect[data-id="${id}"]`
  ).value;

  const adminComment = document.querySelector(
    `.adminComment[data-id="${id}"]`
  ).value;

  try {
    const res = await fetch(
      `http://localhost:5000/api/admin/feedback/${id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ status, adminComment })
      }
    );

    if (!res.ok) throw new Error("Update failed");

 // Visual confirmation on button
// Lock UI permanently after update
e.target.innerText = "Updated ✅";
e.target.disabled = true;
e.target.style.background = "#16a34a";
e.target.style.cursor = "default";

// Disable related inputs
document
  .querySelector(`.statusSelect[data-id="${id}"]`)
  .setAttribute("disabled", true);

document
  .querySelector(`.adminComment[data-id="${id}"]`)
  .setAttribute("disabled", true);

  } catch (err) {
    alert("Error updating feedback ❌");
  }
});

