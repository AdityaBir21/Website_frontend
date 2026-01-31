const carouselData = [
    { title: "To Solve North India's Air Crisis, Look Beyond Stubble and Fireworks", 
    description: "North India's air pollution crisis runs far deeper than stubble burning or fireworks, it stems from the Indo-Gangetic Plain's bowl-shaped geography, rapid industrialization, and stagnant winter air that traps pollutants across borders. With climate change and industrial shifts like the “China Plus One“ strategy poised to intensify the problem, the study calls for bold, science-led reforms: integrating climate data into industrial planning, incentivizing relocation from vulnerable zones, and transforming the region from an unsustainable industrial corridor into a sustainable food corridor.",
    link: "https://www.theindiaforum.in/environment/solve-north-indias-air-crisis-look-beyond-stubble-and-fireworks-0" ,
    citation: "Mishra, S. K., Upadhyaya, P., Arora, A., Vinod, A. J., Jayan, N., & Dwivedi, A. (2024). To Solve North India's Air Crisis, Look Beyond Stubble and Fireworks. The India Forum.",
    images: ["images/highlights_logo/7.png"] },

    { title: "An update to WRF surface layer parameterization", 
    description: "Inadequate representation of surface-atmosphere interaction processes is a major source of uncertainty in numerical weather prediction models. Here, an effort has been made to improve the WRF model version 4.2.2 by introducing a unique theoretical framework suggested by Kader and Yaglom (1990) under convective conditions. In addition, to enhance the potential applicability of the WRF modeling system, various commonly used similarity functions under convective conditions have also been installed.",
    link: "https://gmd.copernicus.org/articles/17/8093/2024/" ,
    citation: "Namdev, P., Sharan, M., Srivastava, P., & Mishra, S. K. (2024). An updated parameterization of the unstable atmospheric surface layer in the Weather Research and Forecasting (WRF) modeling system. Geoscientific Model Development, 17(22), 8093-8114.",
    images: ["images/highlights_logo/1.webp"] },

    { title: "A need for actionable climate projections across the Global South", 
    description: "This study highlights the inconsistencies in the climate projections for precipitation and temperature from six generations of IPCC assessments for much of the Global south, which results in many challenges for climate change adaptation. It also discusses about the emerging technologies such as km-scale modeling, region-specific model customization, machine-learning and deep-learning approaches, constrained climate projections using observations as well as strengthening international collaborations to address these challenges.",
    link: "https://www.nature.com/articles/s41558-023-01778-2" ,
    citation: "Mishra, S. K., Upadhyaya, P., Fasullo, J. T., Keshri, N. P., Salunke, P., Ghosh, A., ... & Kang, I. S. (2023). A need for actionable climate projections across the Global South. Nature Climate Change, 13(9), 883-886.",
    images: ["images/highlights_logo/2.webp"] },

    { title: "Impact of climate change on future malaria transmission in Odisha",
    description: "Numerous studies suggest that the climate change is likely to impact the distribution of various vector borne diseases such as malaria and dengue in higher altitudes and higher latitudes regions across the globe. This study evaluates the effects of climate change on future malaria transmission using the VECTRI model by forcing temperature and rainfall from a global climate model (CCSM4) over the state Odisha, India for the baseline period (1975-2005) and for the projection periods 2020s, 2050s, and 2080s under RCP8.5 emission scenario.",
    link: "https://www.nature.com/articles/s41598-022-13166-5" ,
    citation: "Parihar, R. S., Bal, P. K., Saini, A., Mishra, S. K., & Thapliyal, A. (2022). Potential future malaria transmission in Odisha due to climate change. Scientific Reports, 12(1), 9048.",
    images: ["images/highlights_logo/3.webp"] },

    { title: "AI/ML models show promising results in predicting the All India Summer Monsoon Rainfall (AISMR) for 2023",
    description: "It is well-known that the Artificial Intelligence and Machine Learning (AI/ML) models can complement the existing physical models. In this study, the AI/ML models are employed to predict the All India Summer Monsoon Rainfall (AISMR) for 2023. The data driven models are trained with historical AISMR data, Niño3.4 index data and categorical IOD data, which show promising results.",
    link: "https://www.nature.com/articles/s41598-023-44284-3" ,
    citation: "Narang, U., Juneja, K., Upadhyaya, P., Salunke, P., Chakraborty, T., Behera, S. K., ... & Suresh, A. D. (2024). Artificial intelligence predicts normal summer monsoon rainfall for India in 2023. Scientific Reports, 14(1), 1495.",
    images: ["images/highlights_logo/4.webp"] },

    { title: "Future projections of temperature and precipitation for Antarctica", 
    description: "Antarctica significantly affects over half of the global population living in coastal areas, making future climate projections crucial. However, due to significant variability among climate models, the accuracy of these projections is questionable. This study evaluated 87 global climate models from three major consortia (CMIP5, CMIP6, and NEX-GDDP) to assess their reliability.",
    link: "https://iopscience.iop.org/article/10.1088/1748-9326/ac43e2" ,
    citation: "Tewari, K., Mishra, S. K., Salunke, P., & Dewan, A. (2022). Future projections of temperature and precipitation for Antarctica. Environmental Research Letters, 17(1), 014029.",
    images: ["images/highlights_logo/5.webp"] }
];

// Preload all images on page load for instant switching
  const imageCache = {};
  
  function preloadImages() {
    carouselData.forEach((item, index) => {
      const img = new Image();
      img.onload = () => {
        imageCache[index] = true;
      };
      img.src = item.images;
    });
    console.log("✅ Preloading research highlight images...");
  }

  // Start preloading immediately
  preloadImages();

  // Wait for section to load or initialize immediately
  const initHighlights = () => {
    const titleEl = document.getElementById("highlightTitle");
    const descEl = document.getElementById("highlightDesc");
    const citationEl = document.getElementById("highlightCitation");
    const linkEl = document.getElementById("readMore");
    const imgEl = document.getElementById("highlightImage");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const cardContainer = document.querySelector("#highlights .rounded-3xl"); // The main card box

    if (!titleEl || !descEl || !citationEl || !linkEl || !imgEl || !prevBtn || !nextBtn || !cardContainer) {
      console.error("Research highlights elements not found");
      return;
    }

    let currentIndex = 0;
    let isTransitioning = false;
    let autoplayInterval;
    let isHovered = false;

    // Add transition styles to all elements
    titleEl.classList.add("opacity-100", "translate-y-0");
    descEl.classList.add("opacity-100", "translate-y-0");
    citationEl.classList.add("opacity-100", "translate-y-0");
    linkEl.classList.add("opacity-100", "translate-y-0");

    function updateHighlight(index) {
      if (isTransitioning || index < 0 || index >= carouselData.length) return;
      isTransitioning = true;

      const data = carouselData[index];

      // Phase 1: Fade out all elements (500ms)
      imgEl.style.opacity = '0';
      imgEl.style.transform = 'scale(0.95)';
      
      titleEl.classList.remove("opacity-100", "translate-y-0");
      titleEl.classList.add("opacity-0", "translate-y-3");
      
      descEl.classList.remove("opacity-100", "translate-y-0");
      descEl.classList.add("opacity-0", "translate-y-3");
      
      citationEl.classList.remove("opacity-100", "translate-y-0");
      citationEl.classList.add("opacity-0", "translate-y-3");
      
      linkEl.classList.remove("opacity-100", "translate-y-0");
      linkEl.classList.add("opacity-0", "translate-y-3");

      // Phase 2: Update content (at 550ms)
      setTimeout(() => {
        titleEl.textContent = data.title;
        descEl.textContent = data.description;
        citationEl.textContent = data.citation;
        linkEl.href = data.link;
        
        // Update image - use preloaded version if available
        if (imageCache[index]) {
          imgEl.src = data.images;
          
          // Phase 3: Fade in (immediately since image is cached)
          setTimeout(() => {
            imgEl.style.opacity = '1';
            imgEl.style.transform = 'scale(1)';
            
            titleEl.classList.remove("opacity-0", "translate-y-3");
            titleEl.classList.add("opacity-100", "translate-y-0");
            
            descEl.classList.remove("opacity-0", "translate-y-3");
            descEl.classList.add("opacity-100", "translate-y-0");
            
            citationEl.classList.remove("opacity-0", "translate-y-3");
            citationEl.classList.add("opacity-100", "translate-y-0");
            
            linkEl.classList.remove("opacity-0", "translate-y-3");
            linkEl.classList.add("opacity-100", "translate-y-0");

            isTransitioning = false;
          }, 50);
        } else {
          // If not cached, load it now
          const newImg = new Image();
          newImg.onload = () => {
            imgEl.src = data.images;
            imageCache[index] = true;
            
            setTimeout(() => {
              imgEl.style.opacity = '1';
              imgEl.style.transform = 'scale(1)';
              
              titleEl.classList.remove("opacity-0", "translate-y-3");
              titleEl.classList.add("opacity-100", "translate-y-0");
              
              descEl.classList.remove("opacity-0", "translate-y-3");
              descEl.classList.add("opacity-100", "translate-y-0");
              
              citationEl.classList.remove("opacity-0", "translate-y-3");
              citationEl.classList.add("opacity-100", "translate-y-0");
              
              linkEl.classList.remove("opacity-0", "translate-y-3");
              linkEl.classList.add("opacity-100", "translate-y-0");

              isTransitioning = false;
            }, 50);
          };
          
          newImg.onerror = () => {
            console.error(`Failed to load image: ${data.images}`);
            isTransitioning = false;
          };
          
          newImg.src = data.images;
        }
      }, 550);
    }

    // Autoplay function
    function nextSlide() {
      if (!isTransitioning) {
        currentIndex = (currentIndex + 1) % carouselData.length;
        updateHighlight(currentIndex);
      }
    }

    // Start autoplay
    function startAutoplay() {
      if (autoplayInterval) clearInterval(autoplayInterval);
      autoplayInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
    }

    // Stop autoplay
    function stopAutoplay() {
      if (autoplayInterval) {
        clearInterval(autoplayInterval);
        autoplayInterval = null;
      }
    }

    // Reset autoplay (used after manual navigation)
    function resetAutoplay() {
      stopAutoplay();
      if (!isHovered) {
        startAutoplay();
      }
    }

    // Navigation handlers
    prevBtn.addEventListener("click", () => {
      if (!isTransitioning) {
        currentIndex = (currentIndex - 1 + carouselData.length) % carouselData.length;
        updateHighlight(currentIndex);
        resetAutoplay();
      }
    });

    nextBtn.addEventListener("click", () => {
      if (!isTransitioning) {
        currentIndex = (currentIndex + 1) % carouselData.length;
        updateHighlight(currentIndex);
        resetAutoplay();
      }
    });

    // Hover handlers on the card container
    cardContainer.addEventListener("mouseenter", () => {
      isHovered = true;
      stopAutoplay();
    });

    cardContainer.addEventListener("mouseleave", () => {
      isHovered = false;
      startAutoplay();
    });

    // Keyboard navigation
    document.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        prevBtn.click();
      } else if (e.key === "ArrowRight") {
        nextBtn.click();
      }
    });

    // Set up image transition
    imgEl.style.transition = 'opacity 600ms ease-out, transform 600ms ease-out';
    imgEl.style.opacity = '1';
    imgEl.style.transform = 'scale(1)';

    // Update button states
    function updateButtonStates() {
      if (carouselData.length <= 1) {
        prevBtn.style.display = 'none';
        nextBtn.style.display = 'none';
      }
    }

    updateButtonStates();

    // Start autoplay on initialization
    startAutoplay();

    console.log("✅ Research highlights initialized with autoplay and hover-to-pause");
  };

  // Initialize on section load or immediately if already loaded
  if (document.querySelector("#highlights")) {
    initHighlights();
  } else {
    document.addEventListener("sectionLoaded", function (e) {
      if (e.detail === "highlights") {
        initHighlights();
      }
    });
  }