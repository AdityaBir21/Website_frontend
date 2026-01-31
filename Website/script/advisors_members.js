document.addEventListener("DOMContentLoaded", function () {

  fetch("script/member.json")
    .then(res => res.json())
    .then(members => {

      const section = document.getElementById("advisors");
       const headingContainer = section.querySelector(".advisors-heading");
      const contentContainer = section.querySelector(".advisors-content");

      // Title
      const heading = document.createElement("div");
heading.className = " lg:text-left";

heading.innerHTML = `
  <div class="inline-block">
    <h1
      class="text-2xl sm:text-3xl md:text-4xl
             font-bold text-[#05244F]
             tracking-wide">
     ADVISORS
    </h1>

    <div class="mt-2 h-[2px] bg-gray-300 w-full"></div>
  </div>
`;

headingContainer.appendChild(heading);

      // Grid
      const grid = document.createElement("div");
      grid.className =
        "max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-12";

      members.forEach(member => {

        const box = document.createElement("div");
        box.className =
          "group text-center transition-all duration-300";

        const img = document.createElement("img");
        img.src = member.image;
        img.alt = member.name;
        img.className =
          "w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 lg:w-32 lg:h-32 " +
          "mx-auto rounded-full object-cover " +
         "ring-4 ring-[#E4F9FF] md:ring-[#E4F9FF] " +
          "md:group-hover:ring-[#C9ECF5] " +
          "md:group-hover:scale-105 " +
          "transition-all duration-300";

        const name = document.createElement("h2");
        name.textContent = member.name;
        name.className =
          "mt-4 text-sm sm:text-base md:text-lg font-semibold text-[#05244F] " +
          " transition-colors";

        const role = document.createElement("p");
        role.textContent = member.position;
        role.className =
          "text-xs sm:text-sm text-gray-900 mt-1";

        const link = document.createElement("a");
        link.href = member.profileLink;
        link.target = "_blank";
        link.textContent = "View Profile →";
        link.className =
          "inline-block mt-2 text-xs sm:text-sm font-medium text-blue-600 " +
          "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 " +
          "transition-all duration-300";

        box.append(img, name, role, link);
        grid.appendChild(box);
      });

      contentContainer.appendChild(grid);
    })
    .catch(err => console.error(err));
});
