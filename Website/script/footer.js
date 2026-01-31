// footer

const contact_us_footer = [
  {
    title: "CONTACT US",
    content: `DST Centre of Excellence for Climate Information, Block VI, IIT Delhi`,
    phone: "+91-11-2659-6053/1390",
    email: "skm@iitd.ac.in",
    // twitter: "https://x.com/",
    // facebook: "https://www.facebook.com/",
    // linkedin: "#",
    // youtube: "#",
  
  },
];

const footer = document.querySelector(".footer");

const contactHTML = contact_us_footer
  .map(
    (contact) => `
    <div>
      <h2 class="text-2xl sm:text-xl md:text-2xl
           font-bold text-[#05244F]
           mb-4 sm:mb-5">
        ${contact.title}
      </h2>

      <p class="text-sm sm:text-base md:text-lg
           text-[#05244F]
           leading-relaxed
           mb-4 sm:mb-5">
        ${contact.content}
      </p>

      <p class="text-sm sm:text-base md:text-lg
           text-[#05244F]">
        <strong>Phone:</strong> ${contact.phone}<br/>
        <strong>Email:</strong> 
        <a href="mailto:${contact.email}" class="text-[#05244F] hover:underline">
          ${contact.email}
        </a>
      </p>

      <div class="flex gap-4 mt-4 text-[#05244F]">
        ${contact.twitter ? `<a href="${contact.twitter}"><i class="fa-brands fa-x-twitter"></i></a>` : ""}
        ${contact.facebook ? `<a href="${contact.facebook}"><i class="fa-brands fa-facebook-f"></i></a>` : ""}
        ${contact.linkedin ? `<a href="${contact.linkedin}"><i class="fa-brands fa-linkedin-in"></i></a>` : ""}
        ${contact.youtube ? `<a href="${contact.youtube}"><i class="fa-brands fa-youtube"></i></a>` : ""}
      </div>
    </div>
    `
  )
  .join("");


 footer.innerHTML += `
  <div
    class="w-full bg-[#C9ECF5] grid grid-cols-1 md:grid-cols-3 
            px-6 md:px-24 pt-16 pb-8 gap-12 border-t border-gray-200">
          ${contactHTML}
    
        <!-- Google Map Section -->
        <div class="md:col-span-2 ">
           <div class="w-full h-[280px] md:h-[320px] rounded-xl overflow-hidden shadow-sm  pointer-events-auto">
              <iframe  
                 class="w-full h-full pointer-events-auto touch-auto"
                 src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14019.049674019243!2d77.190669!3d28.54686!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1df42fe25b85%3A0xdb9bc41b24e9f864!2sDST%20CoE%20for%20Climate%20Information!5e0!3m2!1sen!2sin!4v1738538847139!5m2!1sen!2sin" style="border:0;" allowfullscreen=""  loading="lazy" referrerpolicy="no-referrer-when-downgrade">
              </iframe>
           </div>
         </div>
  </div>      

  <!-- BOTTOM BAR -->
      <div class="w-full border-t text-sm">
        <div 
           class=" flex flex-col md:flex-row justify-between items-center gap-4">
             <p class="text-[#05244F] font-medium text-center md:text-left pl-2">
                   © 2026 DST Centre of Excellence for Climate Information, IIT Delhi | All&nbsp;Rights&nbsp;Reserved
             </p>
      
            <a href="https://shaileshkachhi.netlify.app"
                 target="_blank" 
                 class="text-[#05244F] font-medium flex items-center gap-2 hover:text-[#1f4fd8] pr-1">
                 <i class="fa-solid fa-code"></i>
                   Developed by
            </a>
         </div>
      </div>
    </div>

  
  <button id="scroll-to-top" class="scroll-to-top rounded-full fixed bottom-2 sm:bottom-4 lg:bottom-6 right-2 
         bg-[#05244f] text-white
         p-2.5 rounded-full
         cursor-pointer
         hidden
         z-[1000]
         hover:bg-[#555]
         transition-all duration-300">↑</button>
`; 

// Scroll-to-Top Functionality
const scrollToTopButton = document.getElementById("scroll-to-top");

window.addEventListener("scroll", () => {
  if (window.pageYOffset > 100) {
    scrollToTopButton.style.display = "block";
  } else {
    scrollToTopButton.style.display = "none";
  }
});

scrollToTopButton.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
