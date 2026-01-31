function attachNavbarEvents() {
  const menuBtn = document.getElementById("menu-btn");
  const closeBtn = document.getElementById("close-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (!menuBtn || !closeBtn || !mobileMenu) return false;

  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.remove("translate-x-full");
    mobileMenu.classList.add("translate-x-0");
    document.body.style.overflow = "hidden";
  });

  closeBtn.addEventListener("click", () => {
    mobileMenu.classList.add("translate-x-full");
    mobileMenu.classList.remove("translate-x-0");
    document.body.style.overflow = "";
  });

  document.querySelectorAll("#mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("translate-x-full");
      mobileMenu.classList.remove("translate-x-0");
      document.body.style.overflow = "";
    });
  });

  console.log("Navbar attached ✅");
  return true;
}

/* 1️⃣ Try immediately (in case navbar already exists) */
if (!attachNavbarEvents()) {

  /* 2️⃣ Wait for include event */
  document.addEventListener("sectionLoaded", function (e) {
    if (e.detail === "navbar") {
      attachNavbarEvents();
    }
  });

}
