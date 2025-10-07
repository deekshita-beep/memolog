let bookTitleDashboard = document.getElementById("bookTitleDashboard");
let responsesContainer = document.getElementById("responsesContainer");
let shareLink = document.getElementById("shareLink");

let bookTitleD = localStorage.getItem("bookTitle") || "My Friendship Book 💖";
let questionsD = JSON.parse(localStorage.getItem("questions") || "[]");
let responses = JSON.parse(localStorage.getItem("responses") || "[]");

bookTitleDashboard.textContent = bookTitleD;
shareLink.textContent = window.location.href.replace("dashboard.html","preview.html");

// Function to delete a response by index
function deleteResponse(index) {
  if (confirm("Are you sure you want to delete this memory? 😭")) {
    responses.splice(index, 1);
    localStorage.setItem("responses", JSON.stringify(responses));
    renderResponses(); // Re-render the list
  }
}
window.deleteResponse = deleteResponse; // Make it globally accessible for the onclick

// Render responses function
function renderResponses() {
  responsesContainer.innerHTML = "";
  responses = JSON.parse(localStorage.getItem("responses") || "[]"); // Reload responses

  responses.forEach((res, index) => {
    let card = document.createElement("div");
    card.className = "response-card";

    questionsD.forEach(q=>{
      let p = document.createElement("p");
      p.innerHTML = `<strong>${q.text}:</strong> ${res[q.id] || "—"}`;
      card.appendChild(p);
    });
    
    // Add Delete Button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete 🗑️";
    deleteBtn.style.background = "#FFC0CB"; // A softer pink for deletion
    deleteBtn.style.marginTop = "10px";
    deleteBtn.onclick = () => deleteResponse(index);
    card.appendChild(deleteBtn);

    responsesContainer.appendChild(card);
  });
}

// Initial render
renderResponses();