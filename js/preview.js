const bookTitlePreview = document.getElementById("bookTitlePreview");
const responseForm = document.getElementById("responseForm");

// Load book info from localStorage
const questions = JSON.parse(localStorage.getItem("questions") || "[]");
const bookTitle = localStorage.getItem("bookTitle") || "My Friendship Book 💖";

bookTitlePreview.textContent = bookTitle;

// Render questions
questions.forEach(q => {
  const div = document.createElement("div");
  div.style.marginBottom = "1em";

  const label = document.createElement("label");
  label.textContent = q.text;
  label.style.fontWeight = "bold";
  div.appendChild(label);

  // Since all remaining questions are type "text", we simplify the rendering
  const input = document.createElement("input");
  input.type = "text";
  input.className = "w-full border border-gray-300 p-2 rounded-lg";
  div.appendChild(input);

  responseForm.appendChild(div);
});

// Back to editing
document.getElementById("backEditBtn").onclick = () => {
  window.location.href = "create.html";
};

// Submit responses
document.getElementById("submitBtn").onclick = () => {
  const answers = {};
  const inputs = responseForm.querySelectorAll("input");
  inputs.forEach((input, idx) => {
    answers[questions[idx].id] = input.value || "";
  });

  let storedResponses = JSON.parse(localStorage.getItem("responses") || "[]");
  storedResponses.push(answers);
  localStorage.setItem("responses", JSON.stringify(storedResponses));

  // Redirect to dashboard
  window.location.href = "dashboard.html";
};