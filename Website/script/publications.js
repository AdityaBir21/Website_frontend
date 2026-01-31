const publications = [

  {
    year: "2026",
    title: "Advancing Climate Services in South Asia: The SARCI Framework for Actionable Climate Information and Regional Capacity Building.",
    authors: "Bhuyan,  D. P.,  P. Upadhyaya,  R. Pathak,  P. Namdev,  P. Salunke,  A. Anand,  A. D. Suresh,  A. Arora,  S. K. Baraik,  S. Jain,  R. S. Parihar,  A. Dwivedi,  S. Sahany,  M. Sharan,  S. K. Dash,  J. T. Fasullo,  S. K. Behera,  J. Tribbia,  S. K. Mishra",
    journal: "Bulletin of the American Meteorological Society. (Accepted)",
    link: ""
  },
  {
    year: "2025",
    title: "To Solve North India&rsquo;s Air Crisis, Look Beyond Stubble and Fireworks.",
    authors: "Mishra, S. K., P. Upadhyaya, A. Arora, A. J. Vinod, N. Jayan, A. Dwivedi",
    journal: "The India Forum",
    link: "https://www.theindiaforum.in/environment/solve-north-indias-air-crisis-look-beyond-stubble-and-fireworks-0"
  },
  {
    year: "2025",
    title: "Formulation of a dynamic convective adjustment time-scale in the CESM1.2 and its influence on the Indian summer monsoon simulations.",
    authors: "Pathak, R., S. Sahany, S. K. Mishra, J. Wang",
    journal: " Scientific Reports",
    link: "https://www.nature.com/articles/s41598-025-15073-x"
  },
  {
    year: "2025",
    title: "Exploring the Nexus of Climate Change and Vector-Borne Disease Transmission.",
    authors: "Baraik, S. K., R. S. Parihar, S. Sparrow, P. Salunke",
    journal: "iScience",
    link: ""
  },
  {
    year: "2025",
    title: "Implementation of various non-linear similarity functions for stable atmospheric surface layer in the WRF modeling system: An evaluation for three contrasting nights in CASES-99 dataset.",
    authors: "Namdev, P., M. Sharan, S. K. Mishra ",
    journal: "Atmospheric Research",
    link: "https://www.sciencedirect.com/science/article/pii/S0169809524006070"
  },
  {
    year: "2025",
    title: "Optimizing WRF-Hydro Calibration in the Himalayan Basin: Precipitation Influence and Parameter Sensitivity Analysis.",
    authors: "Dixit, A.,  S Sahany, S. K. Mishra, F Lehner",
    journal: "Journal of Hydrometeorology",
    link: "https://journals.ametsoc.org/view/journals/hydr/26/3/JHM-D-24-0096.1.xml"
  },
  {
    year: "2024",
    title: "Implications of CMIP6 Models‐Based Climate Biases and Runoff Sensitivity on Runoff Projection Uncertainties Over Central India.",
    authors: "Tyagi, S., S. Sahany, D. Saraswat, S. K. Mishra, A. Dubey, D. Niyogi",
    journal: "International Journal of Climatology",
    link: "https://www.researchgate.net/publication/385280310_Implications_of_CMIP6_Models-Based_Climate_Biases_and_Runoff_Sensitivity_on_Runoff_Projection_Uncertainties_Over_Central_India"
  },
  {
    year: "2024",
    title: "Attributing the recent weakening of the South Asian subtropical westerlies.",
    authors: "Upadhyaya, P., S. K. Mishra, J. T. Fasullo, In-Sik Kang",
    journal: " npj Climate and Atmospheric Science",
    link: "https://doi.org/10.1038/s41612-024-00777-0"
  },
  {
    year: "2024",
    title: "An Updated Parameterization of the Unstable Atmospheric Surface Layer in WRF Modeling System.",
    authors: "Namdev, P., M. Sharan, P. Srivastava, and S. K. Mishra",
    journal: " Geoscientific Model Development",
    link: "https://doi.org/10.5194/gmd-2024-3"
  },
  {
    year: "2024",
    title: "On the Extent of Applicability of Various Non-Linear Similarity Functions for Computation of Surface Fluxes Under Stable Conditions in Numerical Models.",
    authors: "Namdev, P., M. Sharan, and S. K. Mishra",
    journal: "Boundary Layer Meteorology",
    link: "https://doi.org/10.1007/s10546-024-00869-7"
  },
  {
    year: "2024",
    title: "Assessing Regional-Scale Heterogeneity in Blue-Green Water Availability under the 1.5° C Global Warming Scenario.",
    authors: "Tyagi, S., S. Sahany, D. Saraswat, S. K. Mishra, A. Dubey, and D. Niyogi ",
    journal: "Journal of Applied Meteorology and Climatology",
    link: "https://journals.ametsoc.org/view/journals/apme/63/4/JAMC-D-23-0083.1.xml"
  },
  
 
];


const container = document.getElementById("publicationsContainer");

publications.forEach((pub) => {
  const wrapper = document.createElement("div");
  wrapper.className = "relative pl-16 mb-12";

  wrapper.innerHTML = `
    

    <!-- Year circle -->
    <div
      class="absolute left-0 top-2
             w-12 h-12 rounded-full bg-[#A6180D]
             text-[#C9ECF5] text-sm font-semibold
             flex items-center justify-center z-10">
      ${pub.year}
    </div>

    <!-- Card -->
    <div
      class="bg-[#E4F9FF] rounded-2xl p-6 md:p-8
             shadow-md hover:shadow-lg transition
             border border-transparent hover:border-[#05244F]">

      <h2 class="text-base md:text-lg font-semibold leading-snug text-[#05244F]">
        ${pub.title}
      </h2>

      
      <p class="mt-2 flex items-start gap-2 text-[#05244F] text-sm leading-relaxed mb-2">
       <svg class="w-4 h-4 shrink-0 mt-[4px] text-gray-700" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
        ${pub.authors}
      </p>

      <p class="flex items-start gap-2 text-[#05244F] text-sm leading-relaxed mb-4">
        <svg class="w-4 h-4 shrink-0 mt-[3px] text-gray-700" fill="none" stroke="currentColor"
          viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" />
        </svg>
        ${pub.journal}
      </p>

      ${
        pub.link
          ? `<a href="${pub.link}" target="_blank"
               class="inline-flex items-center gap-2 
                text-[#05244F] text-sm font-medium
                px-4 py-2 rounded-lg
                hover:bg-[#b21c14]
                hover:text-[#E4F9FF]
                transition">
               View Publication →
             </a>`
          : `<span
         class="inline-flex items-center gap-2 
                 text-[#05244F] text-sm font-medium
                px-4 py-2 rounded-lg
                hover:bg-[#b21c14]
                hover:text-[#E4F9FF]
                transition">
         View Publication
       </span>`
      }
    </div>
  `;

  container.appendChild(wrapper);
});
