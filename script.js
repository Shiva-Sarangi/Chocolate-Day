 // Go to Gift Page
const giftBtn = document.getElementById("giftBtn");
if (giftBtn) {
  giftBtn.addEventListener("click", () => {
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "special.html";
    }, 400);
  });
}

// Back to Main Page
const backBtn = document.getElementById("backBtn");
if (backBtn) {
  backBtn.addEventListener("click", () => {
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 400);
  });
}
