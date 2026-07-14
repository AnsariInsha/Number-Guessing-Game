const menu = document.getElementById("menu");
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("close-btn");

function openMenu(){

    sidebar.classList.add("active");
    overlay.classList.add("active");

}

function closeMenu(){

    sidebar.classList.remove("active");
    overlay.classList.remove("active");

}

menu.onclick = openMenu;

closeBtn.onclick = closeMenu;

overlay.onclick = closeMenu;