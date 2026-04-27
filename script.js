function scrollToMenu() {
  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function filterMenu(cat) {
  let items = document.querySelectorAll(".card");
  items.forEach(item => {
    if (cat === "all" || item.classList.contains(cat)) {
      item.style.display = "inline-block";
    } else {
      item.style.display = "none";
    }
  });
}

function bookTable(e) {
  e.preventDefault();
  document.getElementById("msg").innerText =
    "Reservation confirmed! We will contact you soon.";
}