document.addEventListener("DOMContentLoaded", () => {
  const menuBtn = document.getElementById("menu-btn");
  const sideMenu = document.getElementById("sideMenu");
  const closeBtn = document.getElementById("close-btn");

  menuBtn.addEventListener("click", () => {
    sideMenu.style.width = "250px";
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.style.width = "0";
  });
});
