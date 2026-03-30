const API = "https://ai-feedback-app-5ch0.onrender.com";

async function submitFeedback() {
  const name = document.getElementById("name").value;
  const message = document.getElementById("message").value;

  if (!name || !message) {
    alert("Please fill all fields");
    return;
  }

  await fetch(API + "/feedback", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, message })
  });

  document.getElementById("name").value = "";
  document.getElementById("message").value = "";

  loadFeedbacks();
}

async function loadFeedbacks() {
  const res = await fetch(API + "/feedbacks");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.reverse().forEach(f => {
    const li = document.createElement("li");
    li.className = "p-2 bg-gray-100 rounded shadow";
    li.innerText = `${f.name}: ${f.message}`;
    list.appendChild(li);
  });
}

loadFeedbacks();
