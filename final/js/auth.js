// memologg.zip/js/auth.js

// Simple function to check if the user is logged in
function checkAuth() {
  const username = localStorage.getItem("username");
  const path = window.location.pathname;

  // 1. If trying to access protected pages without login, redirect to login.html
  // Protected pages: index.html, create.html, dashboard.html
  if ((path.endsWith("index.html") || path.endsWith("create.html") || path.endsWith("dashboard.html")) && !username) {
    window.location.replace("login.html");
  } 
  // 2. If trying to access login.html while already logged in, redirect to index.html
  else if (path.endsWith("login.html") && username) {
    window.location.replace("index.html");
  }
}

// Call the function on every page load (where we include this script)
checkAuth();