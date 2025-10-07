function showLoading(callback){
  const loading = document.getElementById("loadingScreen");
  document.body.classList.add("loading");
  loading.style.display = "flex";
  setTimeout(()=>{loading.style.display="none";document.body.classList.remove("loading");callback();},1200);
}

document.getElementById("createBtn").onclick = ()=>{
  showLoading(()=>{window.location.href="create.html";});
};