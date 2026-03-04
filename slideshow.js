let totalSlides = 23; // adjust per day

let match = window.location.pathname.match(/day(\d+)\/(\d+)\.html$/);
let currentDay = match ? parseInt(match[1]) : 1;
let currentPage = match ? parseInt(match[2]) : 1;


// SAVE PROGRESS
localStorage.setItem("day" + currentDay + "_progress", currentPage);


// RETURN TO INDEX BUTTON
function addReturnButton() {
    let btn = document.createElement("button");
    btn.innerText = "← Return to Dashboard";
    btn.style.position = "fixed";
    btn.style.top = "20px";
    btn.style.left = "20px";
    btn.style.padding = "10px 15px";
    btn.style.background = "#1a2b5e";
    btn.style.color = "white";
    btn.style.border = "none";
    btn.style.borderRadius = "8px";
    btn.style.cursor = "pointer";
    btn.style.zIndex = "9999";

    btn.onclick = () => window.location.href = "../index.html";

    document.body.appendChild(btn);
}

addReturnButton();


// KEYBOARD NAVIGATION
document.addEventListener("keydown", function (e) {

    if (e.key === "ArrowRight") {
        if (currentPage < totalSlides) {
            window.location.href = (currentPage + 1) + ".html";
        }
    }

    if (e.key === "ArrowLeft") {
        if (currentPage > 1) {
            window.location.href = (currentPage - 1) + ".html";
        }
    }
});


// MOUSE CLICK NAVIGATION
document.addEventListener("click", function (e) {

    // Ignore if clicking return button
    if (e.target.tagName === "BUTTON") return;

    let screenWidth = window.innerWidth;

    if (e.clientX > screenWidth / 2) {
        if (currentPage < totalSlides) {
            window.location.href = (currentPage + 1) + ".html";
        }
    } else {
        if (currentPage > 1) {
            window.location.href = (currentPage - 1) + ".html";
        }
    }
});
