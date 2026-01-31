
document.addEventListener("DOMContentLoaded", () => {

  const heroData = [
    {
      title: "Unraveling the Complexities of the Climate System — Understanding the Fundamentals",
      sub: "Atmosphere & Ocean | Fluid Mechanics | Heat Transfer",
      img: "images/Slides/1.webp",
    },
    {
      title: "Climate Change in South Asia — What, Why, and How? We Seek the Answers",
      sub: "Past and Future | Numerical Modeling | Data Analysis",
      img: "images/Slides/2.webp",
    },
    {
      title: "Developing Models & Methods for Climate Analysis and Solutions",
      sub: "Numerical Techniques | AI & ML | Statistical Methods",
      img: "images/Slides/3.webp",
    },
    {
      title: "Generating Customised Data for Climate-Adaptive Strategies and Solutions",
      sub: "Model Customisation | Optimisation Techniques | AI & ML Methods",
      img: "images/Slides/4.webp",
    },
    {
      title: "Towards Climate Information for Integrated Planning",
      sub: "Climate Data | Resilience | Sustainability",
      img: "images/Slides/5.webp",
    }
  ]
  

  // Preload all images
  function preloadImages() {
    heroData.forEach(item => {
      const img = new Image();
      img.src = item.img;
    });
  }

  preloadImages();

  document.addEventListener("sectionLoaded", function (e) {

    if (e.detail !== "hero") return;

    const titleEl = document.getElementById("heroTitle");
    const subEl = document.getElementById("heroSub");
    const imgEl = document.getElementById("heroImage");
    const dots = document.querySelectorAll(".hero-dot");

    if (!titleEl || !subEl || !imgEl || dots.length === 0) {
      console.error("Hero elements not found");
      return;
    }

    let currentIndex = 0;
    let heroInterval;
    let isTransitioning = false;

    // Add transition classes to title and subtitle
    titleEl.classList.add("opacity-100", "translate-y-0");
    subEl.classList.add("opacity-100", "translate-y-0");

    function updateHero(index) {
      if (isTransitioning) return;
      isTransitioning = true;

      // Phase 1: Fade out current content
      imgEl.style.opacity = '0.5';
      imgEl.style.transform = 'scale(1.05)';
      
      titleEl.classList.remove("opacity-100", "translate-y-0");
      titleEl.classList.add("opacity-0", "translate-y-4");
      
      subEl.classList.remove("opacity-100", "translate-y-0");
      subEl.classList.add("opacity-0", "translate-y-4");

      // Phase 2: Update content after fade out
      setTimeout(() => {
        titleEl.textContent = heroData[index].title;
        subEl.textContent = heroData[index].sub;
        
        // Preload new image
        const newImg = new Image();
        newImg.onload = () => {
          imgEl.src = heroData[index].img;
          
          // Phase 3: Fade in new content
          setTimeout(() => {
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1.02)';
            
            titleEl.classList.remove("opacity-0", "translate-y-4");
            titleEl.classList.add("opacity-100", "translate-y-0");
            
            subEl.classList.remove("opacity-0", "translate-y-4");
            subEl.classList.add("opacity-100", "translate-y-0");

            isTransitioning = false;
          }, 50);
        };
        
        newImg.onerror = () => {
          console.error(`Failed to load image: ${heroData[index].img}`);
          isTransitioning = false;
        };
        
        newImg.src = heroData[index].img;
      }, 650);

      // Update dots
      dots.forEach((d, i) => {
        d.classList.toggle("bg-blue-400", i === index);
        d.classList.toggle("bg-white/70", i !== index);
      });
    }

    function nextHero() {
      currentIndex = (currentIndex + 1) % heroData.length;
      updateHero(currentIndex);
    }

    function startAutoplay() {
      heroInterval = setInterval(nextHero, 5000);
    }

    function resetAutoplay() {
      clearInterval(heroInterval);
      startAutoplay();
    }

    // Dot click handlers
    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        if (isTransitioning) return;
        currentIndex = index;
        updateHero(currentIndex);
        resetAutoplay();
      });
    });

    // Set up image transition
    imgEl.style.transition = 'opacity 800ms ease-out, transform 800ms ease-out';
    imgEl.style.opacity = '1';
    imgEl.style.transform = 'scale(1.02)';
    
    startAutoplay();

    console.log("Hero autoplay running with smooth transitions ✅");

  });

});