// const includes = document.querySelectorAll("[data-include]");
// let loadedCount = 0;

// includes.forEach(function (el) {

//   const file = el.dataset.include;

//   fetch("sections/" + file + ".html")
//     .then(res => res.text())
//     .then(html => {
//       el.innerHTML = html;

//       // section ready
//       document.dispatchEvent(
//         new CustomEvent("sectionLoaded", { detail: file })
//       );

//       // count loaded sections
//       loadedCount++;

//       //  when ALL sections loaded → show page
//       if (loadedCount === includes.length) {
//         const page = document.getElementById("page-content");
//         page.classList.remove("invisible");
//         page.classList.add("visible");
//       }
//     });
// });

const includes = document.querySelectorAll("[data-include]");
const page = document.getElementById("page-content");
let loadedCount = 0;

/* ✅ FIX 1: if page has NO includes */
if (includes.length === 0) {
  page?.classList.remove("opacity-1");
}

includes.forEach(function (el) {

  const file = el.dataset.include;

  fetch("sections/" + file + ".html")
    .then(res => res.text())
    .then(html => {
      el.innerHTML = html;

      // section ready
      document.dispatchEvent(
        new CustomEvent("sectionLoaded", { detail: file })
      );
    })
    .catch(err => {
      console.error("Include failed:", file);
    })
    .finally(() => {

      // count loaded sections
      loadedCount++;

      // ✅ FIX 2: show page when done
      if (loadedCount === includes.length) {
        page?.classList.remove("opacity-0");
      }
    });
});






 
window.addEventListener("load", () => {
  const hash = window.location.hash;
  if (!hash) return;

  const heavySections = ["#leadership", "#advisors"];

  if (heavySections.includes(hash)) {
    window.scrollTo(0, 0);
  }

  const isMobile = window.innerWidth < 768;

  setTimeout(() => {
    const target = document.querySelector(hash);
    if (!target) return;

    if (!isMobile) {
      target.scrollIntoView({ behavior: "smooth" });
      return;
    }

    setTimeout(() => {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 300);

  }, 350);
});

 