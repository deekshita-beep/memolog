let bookTitleInput = document.getElementById("bookTitle");
let questionsContainer = document.getElementById("questionsContainer");

let questions = [
  {id:"q1", text:"What is your name?", type:"text", compulsory:true},
  {id:"q2", text:"How did we meet?", type:"text", compulsory:true},
  {id:"q3", text:"Your favorite color?", type:"text", compulsory:true},
  {id:"q4", text:"Where would you be in 10 years?", type:"text", compulsory:true},
  {id:"q5", text:"A hot gossip about me?", type:"text", compulsory:true},
  {id:"q6", text:"Dedicate a song for me 🎵", type:"text", compulsory:true}, // UPDATED
  {id:"q7", text:"A favorite memory of us?", type:"text", compulsory:true},
  {id:"q8", text:"What is your secret talent?", type:"text", compulsory:true}, // NEW
  {id:"q9", text:"If you could be any fictional character, who would it be?", type:"text", compulsory:true}, // NEW
  {id:"q10", text:"A nickname for me?", type:"text", compulsory:true}
];

// Renders the question inputs dynamically
function renderQuestions() {
  questionsContainer.innerHTML = "";
  questions.forEach((q) => {
    let div = document.createElement("div");
    div.style.display = "flex"; 
    div.style.alignItems = "center"; 
    div.style.marginBottom = "0.5em";

    let input = document.createElement("input");
    input.value = q.text;
    input.disabled = q.compulsory;
    input.oninput = (e) => { q.text = e.target.value; };
    div.appendChild(input);

    if (!q.compulsory) {
      let btn = document.createElement("button");
      btn.textContent = "❌"; 
      btn.onclick = () => { 
        questions = questions.filter(qq => qq.id !== q.id); 
        renderQuestions(); 
      };
      div.appendChild(btn);
    }

    questionsContainer.appendChild(div);
  });
}
renderQuestions();

// Add a new optional question
document.getElementById("addQuestionBtn").onclick = () => {
  let id = Date.now().toString();
  questions.push({id, text:"New Question", type:"text"});
  renderQuestions();
};

// Loading screen helper
function showLoading(callback) {
  const loading = document.getElementById("loadingScreen");
  if (loading) {
    loading.style.display = "flex";
  }
  setTimeout(() => {
    if (loading) loading.style.display = "none";
    callback();
  }, 1000);
}

// Preview Book button
document.getElementById("previewBtn").onclick = () => {
  showLoading(() => {
    localStorage.setItem("bookTitle", bookTitleInput.value);
    localStorage.setItem("questions", JSON.stringify(questions));
    window.location.href = "preview.html";
  });
};

// Generate Link / Dashboard button
document.getElementById("dashboardBtn").onclick = () => {
  showLoading(() => {
    localStorage.setItem("bookTitle", bookTitleInput.value);
    localStorage.setItem("questions", JSON.stringify(questions));

    // Optional: create a pseudo-shareable link for local testing
    const shareLink = window.location.origin + "/preview.html";
    localStorage.setItem("shareLink", shareLink);

    window.location.href = "dashboard.html";
  });
};