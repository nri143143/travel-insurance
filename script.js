const menu = document.getElementById("menu");
const overlay = document.getElementById("overlay");
const submenu = document.getElementById("submenu");

function openMenu() {
  menu.style.left = "0";
  overlay.style.display = "block";
}

function closeMenu() {
  menu.style.left = "-100%";
  overlay.style.display = "none";
}

overlay.addEventListener("click", closeMenu);

function toggleSubMenu() {
  submenu.style.display =
    submenu.style.display === "none" ? "block" : "none";
}
