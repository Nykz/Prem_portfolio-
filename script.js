// Premium Video Editor Portfolio - Dynamic Scripts

// Global State
let videoInventory = [];

// Local Backup Database - Used as fallback when running via file:// (CORS restrictions)
const backupVideoInventory = [
  // Motion Graphics (Prioritized)
  {
    category: "motion graphics",
    filename: "ep 6.mp4",
    title: "Pravika Explainer Episode 6",
    desc: "Kinetic animation, vector layouts, and typography flow.",
    path: "./edited reels/motion graphics/ep 6.mp4"
  },
  {
    category: "motion graphics",
    filename: "final project client.mp4",
    title: "Interactive Brand Identity",
    desc: "Glow effects, icon transitions, and seamless logo vectors.",
    path: "./edited reels/motion graphics/final project client.mp4"
  },
  {
    category: "motion graphics",
    filename: "phylaxis 2nd reel.mp4",
    title: "Phylaxis Brand Visualizer",
    desc: "Futuristic glow elements, digital charts, and grid layout.",
    path: "./edited reels/motion graphics/phylaxis 2nd reel.mp4"
  },
  {
    category: "motion graphics",
    filename: "phylaxis reel 4.mp4",
    title: "Phylaxis Product Intro",
    desc: "Abstract shapes, particle transitions, and synth soundscapes.",
    path: "./edited reels/motion graphics/phylaxis reel 4.mp4"
  },
  {
    category: "motion graphics",
    filename: "phylaxis reel 5 final.mp4",
    title: "Phylaxis Typography Sync",
    desc: "Fast typographic scaling aligned to beat-drops.",
    path: "./edited reels/motion graphics/phylaxis reel 5 final.mp4"
  },
  {
    category: "motion graphics",
    filename: "phylaxis reel 7.mp4",
    title: "Phylaxis Color Motion",
    desc: "Smooth vector curves and liquid transitions.",
    path: "./edited reels/motion graphics/Phylaxis reel 7.mp4"
  },
  {
    category: "motion graphics",
    filename: "reel 1 sample.mp4",
    title: "Corporate explainer template",
    desc: "Clean slides transitions, animated icons, and professional voiceover.",
    path: "./edited reels/motion graphics/reel 1 sample.mp4"
  },
  {
    category: "motion graphics",
    filename: "reel final final final .mp4",
    title: "Motion Graphics Showreel",
    desc: "A mashup of Prem's best vector animations and VFX cuts.",
    path: "./edited reels/motion graphics/reel final final final .mp4"
  },
  {
    category: "motion graphics",
    filename: "why pravika ep 7.mp4",
    title: "Why Pravika Episode 7",
    desc: "Explainer infographics and dynamic lower thirds animation.",
    path: "./edited reels/motion graphics/why pravika ep 7.mp4"
  },
  {
    category: "motion graphics",
    filename: "why pravika ep 8-.mp4",
    title: "Why Pravika Episode 8",
    desc: "Grid transitions and structural layout motion graphics.",
    path: "./edited reels/motion graphics/why pravika ep 8-.mp4"
  },
  {
    category: "motion graphics",
    filename: "why pravika ep 9.mp4",
    title: "Why Pravika Episode 9",
    desc: "Vector scenes transitions and smooth audio integrations.",
    path: "./edited reels/motion graphics/why pravika ep 9.mp4"
  },

  // Basic Scripted Reels
  {
    category: "basic scripted reels",
    filename: "Day 1-.mp4",
    title: "Product Launch Day 1",
    desc: "Retention-optimized product hooks and typography syncing.",
    path: "./edited reels/basic scripted reels/Day 1-.mp4"
  },
  {
    category: "basic scripted reels",
    filename: "day 2 final draft.mp4",
    title: "Content Scaling formula",
    desc: "Dynamic zoom cuts and graphic highlights for education.",
    path: "./edited reels/basic scripted reels/day 2 final draft.mp4"
  },
  {
    category: "basic scripted reels",
    filename: "day 3 final draft .mp4",
    title: "Engagement Strategy Day 3",
    desc: "Jump-cut scripting and subtitles timing alignment.",
    path: "./edited reels/basic scripted reels/day 3 final draft .mp4"
  },
  {
    category: "basic scripted reels",
    filename: "day 6.mp4",
    title: "Creator Growth Hook",
    desc: "Speed-ramp edits designed for organic feed pushing.",
    path: "./edited reels/basic scripted reels/day 6.mp4"
  },
  {
    category: "basic scripted reels",
    filename: "kraft reel 2.mp4",
    title: "Kraft Corporate Story",
    desc: "Clean professional pacing with branded motion lower-thirds.",
    path: "./edited reels/basic scripted reels/kraft reel 2.mp4"
  },

  // B-Roll Reels
  {
    category: "broll reels",
    filename: "bunta reel 3 (Hero Reel).mp4",
    title: "Bunta Cinematic Vibe",
    desc: "Custom color styling and high-energy sound sync.",
    path: "./edited reels/broll reels/bunta reel 3 (Hero Reel).mp4"
  },
  {
    category: "broll reels",
    filename: "eshan reel .mp4",
    title: "Eshan Urban Walkthrough",
    desc: "Seamless match cuts, speed-ramping and visual pacing.",
    path: "./edited reels/broll reels/eshan reel .mp4"
  },
  {
    category: "broll reels",
    filename: "poppy cooks bts.mp4",
    title: "Poppy Cooks Behind The Scenes",
    desc: "Fast culinary cuts and kitchen ambiance sound effects.",
    path: "./edited reels/broll reels/poppy cooks bts.mp4"
  },

  // Cinematic
  {
    category: "cinematic",
    filename: "Filson Reel v4 final.mp4",
    title: "Filson Brand Trailer",
    desc: "High-end cinematic grading, deep ambient audio, and story flow.",
    path: "./edited reels/cinematic/Filson Reel v4 final.mp4"
  },
  {
    category: "cinematic",
    filename: "share events V3.mp4",
    title: "Share Events Highlights",
    desc: "Multicam ceremony syncing, low-light color grading, and emotions flow.",
    path: "./edited reels/cinematic/share events V3.mp4"
  },

  // Instagram Trending Reels
  {
    category: "instagram trending reels",
    filename: "Amrita naturals edit_1.mp4",
    title: "Amrita Naturals Launch Hook",
    desc: "Trending aesthetic adjustments and upbeat visual rhythm.",
    path: "./edited reels/instagram trending reels/Amrita naturals edit_1.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "amrita new_1.mp4",
    title: "Amrita Herbal Focus",
    desc: "Split-screen layouts and color-popped organic highlights.",
    path: "./edited reels/instagram trending reels/amrita new_1.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "Birthday Reel 1 (Founder) final done.mp4",
    title: "Founder's Birthday Narrative",
    desc: "Overlay text effects, photo slide-ins, and celebratory audio mix.",
    path: "./edited reels/instagram trending reels/Birthday Reel 1 (Founder) final done.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "Food reel 1 final sure.mp4",
    title: "Indus Culinary Hook",
    desc: "Sizzling food transitions, macro zoom effects, and sound design.",
    path: "./edited reels/instagram trending reels/Food reel 1 final sure.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "Food reel 1 final.mp4",
    title: "Organic Food Explainer",
    desc: "Color-corrected dish displays and upbeat music timing.",
    path: "./edited reels/instagram trending reels/Food reel 1 final.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "Founder REEL 1 .mp4",
    title: "Founder Interview Hook",
    desc: "Dialogue pacing, zoom punches, and visual accent graphics.",
    path: "./edited reels/instagram trending reels/Founder REEL 1 .mp4"
  },
  {
    category: "instagram trending reels",
    filename: "indus flavour edited.mp4",
    title: "Indus Flavour Showcase",
    desc: "Mouth-watering sequence pacing and culinary atmosphere.",
    path: "./edited reels/instagram trending reels/indus flavour edited.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "moltbook sample.mp4",
    title: "Moltbook Dynamic Promo",
    desc: "Fast product cuts and visual effects designed to hook viewers.",
    path: "./edited reels/instagram trending reels/moltbook sample.mp4"
  },
  {
    category: "instagram trending reels",
    filename: "reel 3.mp4",
    title: "Social Media Growth Hack",
    desc: "Looping video edits and bold kinetic typography overlays.",
    path: "./edited reels/instagram trending reels/reel 3.mp4"
  },

  // Marketing Reels
  {
    category: "marketing reels",
    filename: "60-Second Reel Script (Hinglish .mp4",
    title: "60-Second Commercial Pitch",
    desc: "Dynamic subtitling, graphical callouts, and conversion flow.",
    path: "./edited reels/marketing reels/60-Second Reel Script (Hinglish .mp4"
  },
  {
    category: "marketing reels",
    filename: "C0012.mp4",
    title: "Sales Funnel Breakdown A",
    desc: "Clean audio voiceover sync and visual charts overlays.",
    path: "./edited reels/marketing reels/C0012.mp4"
  },
  {
    category: "marketing reels",
    filename: "C0015.mp4",
    title: "Creative Ads Campaign B",
    desc: "Fast pacing, pop-art illustrations, and energetic callouts.",
    path: "./edited reels/marketing reels/C0015.mp4"
  },
  {
    category: "marketing reels",
    filename: "C0021.mp4",
    title: "Product Launch Explainer C",
    desc: "Color-graded product views and aesthetic overlays.",
    path: "./edited reels/marketing reels/C0021.mp4"
  },
  {
    category: "marketing reels",
    filename: "How to own the room.mp4",
    title: "How To Own The Room Cut",
    desc: "Dialogue pacing, zoom punches, and visual accent graphics.",
    path: "./edited reels/marketing reels/How to own the room.mp4"
  },
  {
    category: "marketing reels",
    filename: "Interview to Offer 1.MOV.mp4",
    title: "Interview to Offer Formula",
    desc: "Clean educational edits with structured lower-thirds.",
    path: "./edited reels/marketing reels/Interview to Offer 1.MOV.mp4"
  },
  {
    category: "marketing reels",
    filename: "M of MISHA.MOV_1.mp4",
    title: "M of Misha Brand Edit",
    desc: "Aesthetic fashion model cuts with smooth glow styling.",
    path: "./edited reels/marketing reels/M of MISHA.MOV_1.mp4"
  },
  {
    category: "marketing reels",
    filename: "reel 10.mp4",
    title: "SaaS Launch Campaign",
    desc: "Feature showcases, cursor animation overlays, and sound design.",
    path: "./edited reels/marketing reels/reel 10.mp4"
  },
  {
    category: "marketing reels",
    filename: "sample reel 1 .mp4",
    title: "Dynamic Product Promo",
    desc: "Rhythmic edits synced to punchy beats, optimized for conversions.",
    path: "./edited reels/marketing reels/sample reel 1 .mp4"
  },

  // Voice Over Edits
  {
    category: "voice over edits",
    filename: "Birthday party.mp4",
    title: "Birthday Event VO Mix",
    desc: "Dynamic background music ducking, sound effects and VO clarity.",
    path: "./edited reels/voice over edits/Birthday party.mp4"
  },
  {
    category: "voice over edits",
    filename: "dj party urgent-.mp4",
    title: "DJ Event Promotional Cut",
    desc: "Heavy bass EQ, crowd noise sync, and rhythmic lighting cuts.",
    path: "./edited reels/voice over edits/dj party urgent-.mp4"
  },
  {
    category: "voice over edits",
    filename: "kitty party.mp4",
    title: "Social Gathering Event Clip",
    desc: "Warm dialogue leveling, light visual transitions and music flow.",
    path: "./edited reels/voice over edits/kitty party.mp4"
  },
  {
    category: "voice over edits",
    filename: "soffiyan night.mp4",
    title: "Soffiyan Night Event Highlights",
    desc: "Deep atmospheric audio, clean vocal clarity, and emotional pacing.",
    path: "./edited reels/voice over edits/soffiyan night.mp4"
  }
];

// Document Elements
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initMobileMenu();
  loadFeaturedReel();
  loadVideoShowcase();
  initTestimonials();
  initFaqs();
  initContactForm();
});

// 1. Sticky Navbar Glow
function initNavbar() {
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });
}

// 2. Mobile Menu Toggle
function initMobileMenu() {
  const navToggle = document.querySelector(".mobile-nav-toggle");
  const overlay = document.querySelector(".mobile-nav-overlay");
  const body = document.body;
  const links = document.querySelectorAll(".mobile-nav-link");

  function toggleMenu() {
    navToggle.classList.toggle("active");
    overlay.classList.toggle("active");
    body.classList.toggle("no-scroll");
  }

  navToggle.addEventListener("click", toggleMenu);
  
  links.forEach(link => {
    link.addEventListener("click", () => {
      if (overlay.classList.contains("active")) {
        toggleMenu();
      }
    });
  });
}

// 3. Dynamic Video Fetch & Rendering with local file:// CORS fallback
function loadVideoShowcase() {
  fetch("data/videos.json?t=" + Date.now())
    .then(res => {
      if (!res.ok) throw new Error("JSON response failed");
      return res.json();
    })
    .then(data => {
      videoInventory = data;
      initShowcase();
    })
    .catch(err => {
      console.warn("Dynamic load blocked (CORS/Offline). Falling back to backup list: ", err);
      // Fallback: load hardcoded inventory so it works seamlessly offline via file:// protocol
      videoInventory = backupVideoInventory;
      initShowcase();
    });
}

// 3.5. Dynamic Featured Reel Fetch & Rendering
function loadFeaturedReel() {
  const videoEl = document.getElementById("hero-bg-video");
  const titleEl = document.getElementById("featured-title");
  const metaEl = document.getElementById("featured-meta");
  
  if (!videoEl || !titleEl || !metaEl) return;

  fetch("data/featured.json?t=" + Date.now())
    .then(res => {
      if (!res.ok) throw new Error("Featured JSON failed");
      return res.json();
    })
    .then(data => {
      if (data.path) {
        const encodedPath = encodeURI(data.path);
        let source = videoEl.querySelector("source");
        if (source) {
          source.src = encodedPath;
        } else {
          videoEl.src = encodedPath;
        }
        titleEl.textContent = data.title;
        metaEl.textContent = data.meta;
        videoEl.load();
        videoEl.play().catch(() => {});
      }
    })
    .catch(err => {
      console.warn("Dynamic featured load blocked. Defaulting to HTML static values: ", err);
    });
}

// 4. Showcase Section Layout & Sliders
function initShowcase() {
  const track = document.getElementById("showcase-track");
  const tabs = document.querySelectorAll(".tab-btn");
  const prevBtn = document.querySelector(".carousel-nav-btn.prev");
  const nextBtn = document.querySelector(".carousel-nav-btn.next");
  const modal = document.getElementById("video-modal");
  const modalVideo = document.getElementById("modal-video-player");
  const modalClose = document.querySelector(".modal-close");
  const modalTitle = document.querySelector(".modal-title");
  const modalCategory = document.querySelector(".modal-category");
  const modalLoader = document.querySelector(".modal-loader");

  let currentCategory = "all";

  // Render cards based on category
  function renderShowcase(category) {
    track.innerHTML = "";
    const filtered = category === "all" 
      ? videoInventory 
      : videoInventory.filter(item => item.category === category);

    if (filtered.length === 0) {
      track.innerHTML = `
        <div style="width:100%; text-align:center; padding: 4rem 2rem; color: var(--text-muted);">
          No videos added in this category yet. Customize in the Admin Panel.
        </div>
      `;
      prevBtn.style.display = "none";
      nextBtn.style.display = "none";
      return;
    }

    filtered.forEach((item) => {
      const card = document.createElement("div");
      card.className = "showcase-card glass-card";
      
      // Determine if cinematic for card sizing class
      if (item.category === "cinematic") {
        card.classList.add("landscape");
      }

      const encodedPath = encodeURI(item.path);

      card.innerHTML = `
        <div class="card-inner">
          <div class="video-preview-wrap">
            <video class="preview-video" loop muted playsinline preload="metadata">
              <source src="${encodedPath}#t=0.001" type="video/mp4">
            </video>
            <div class="preview-overlay">
              <div class="play-icon-wrap">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
              </div>
            </div>
          </div>
          <div class="card-details">
            <span class="card-category">${getPrettyCategoryName(item.category)}</span>
            <h3 class="card-title">${item.title}</h3>
            <p class="card-desc">${item.desc}</p>
          </div>
        </div>
      `;

      // Hover to preview video logic
      const video = card.querySelector(".preview-video");
      
      card.addEventListener("mouseenter", () => {
        video.preload = "auto";
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(error => {
            // Auto-play was prevented (safe catch)
          });
        }
      });

      card.addEventListener("mouseleave", () => {
        video.pause();
        video.currentTime = 0;
      });

      // Click to open video in Lightbox modal
      card.addEventListener("click", () => {
        openVideoModal(item);
      });

      track.appendChild(card);
    });

    // Reset scroll to start
    track.scrollLeft = 0;
    updateNavButtons();
  }

  // Helper to map category slugs to human names
  function getPrettyCategoryName(slug) {
    const mapping = {
      "basic scripted reels": "Scripted Reel",
      "broll reels": "B-Roll Cut",
      "cinematic": "Cinematic Film",
      "instagram trending reels": "Trending Reel",
      "marketing reels": "Marketing Reel",
      "motion graphics": "Motion Graphics",
      "voice over edits": "Voiceover Sync"
    };
    return mapping[slug] || slug;
  }

  // Modal Open Handler
  function openVideoModal(item) {
    modalVideo.pause();
    modalLoader.style.display = "block";
    modalVideo.src = encodeURI(item.path);
    modalTitle.textContent = item.title;
    modalCategory.textContent = getPrettyCategoryName(item.category);
    
    modal.classList.add("active");
    document.body.classList.add("no-scroll");

    // Once metadata is loaded, adjust layout dimensions dynamically
    modalVideo.addEventListener("loadedmetadata", onMetadataLoaded);
    modalVideo.load();
    modalVideo.play().then(() => {
      modalLoader.style.display = "none";
    }).catch(() => {
      modalLoader.style.display = "none";
    });
  }

  function onMetadataLoaded() {
    const width = modalVideo.videoWidth;
    const height = modalVideo.videoHeight;
    const wrapper = document.querySelector(".modal-video-wrapper");
    
    if (height > width) {
      wrapper.classList.add("vertical-aspect");
    } else {
      wrapper.classList.remove("vertical-aspect");
    }
  }

  // Modal Close Handler
  function closeVideoModal() {
    modal.classList.remove("active");
    document.body.classList.remove("no-scroll");
    modalVideo.pause();
    modalVideo.src = "";
    modalVideo.removeEventListener("loadedmetadata", onMetadataLoaded);
  }

  modalClose.addEventListener("click", closeVideoModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeVideoModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeVideoModal();
    }
  });

  // Tab Filtering Listeners
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      currentCategory = tab.getAttribute("data-category");
      renderShowcase(currentCategory);
    });
  });

  // Carousel Arrow Scrolling
  function getScrollAmount() {
    const firstCard = track.querySelector(".showcase-card");
    if (firstCard) {
      return firstCard.offsetWidth + 24; // Card width + gap
    }
    return track.offsetWidth * 0.8;
  }

  nextBtn.addEventListener("click", () => {
    track.scrollBy({
      left: getScrollAmount(),
      behavior: "smooth"
    });
  });

  prevBtn.addEventListener("click", () => {
    track.scrollBy({
      left: -getScrollAmount(),
      behavior: "smooth"
    });
  });

  // Hide/Show navigation arrows depending on scroll boundary
  function updateNavButtons() {
    // Small timeout to allow render completion
    setTimeout(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      if (maxScroll <= 5) {
        prevBtn.style.display = "none";
        nextBtn.style.display = "none";
      } else {
        // Show arrows on desktop only (hidden on mobile via CSS anyway)
        prevBtn.style.display = "flex";
        nextBtn.style.display = "flex";
        
        // Mute arrows if boundary is hit
        if (track.scrollLeft <= 5) {
          prevBtn.classList.add("disabled");
        } else {
          prevBtn.classList.remove("disabled");
        }

        if (track.scrollLeft >= maxScroll - 5) {
          nextBtn.classList.add("disabled");
        } else {
          nextBtn.classList.remove("disabled");
        }
      }
    }, 100);
  }

  track.addEventListener("scroll", updateNavButtons);
  window.addEventListener("resize", updateNavButtons);

  // Initial Render
  renderShowcase(currentCategory);
}

// 5. Testimonials Slider
function initTestimonials() {
  const track = document.getElementById("testimonial-track");
  const slides = track.querySelectorAll(".testimonial-slide");
  const dotsContainer = document.getElementById("testimonial-dots");
  
  if (!track || slides.length <= 1) return;

  let activeIndex = 0;
  let intervalId = null;

  // Create dot indicators
  slides.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.className = `dot-btn ${idx === 0 ? 'active' : ''}`;
    dot.ariaLabel = `Go to slide ${idx + 1}`;
    dot.addEventListener("click", () => {
      goToSlide(idx);
      resetAutoCycle();
    });
    dotsContainer.appendChild(dot);
  });

  const dots = dotsContainer.querySelectorAll(".dot-btn");

  function goToSlide(index) {
    slides[activeIndex].classList.remove("active");
    dots[activeIndex].classList.remove("active");
    
    activeIndex = index;
    
    slides[activeIndex].classList.add("active");
    dots[activeIndex].classList.add("active");
  }

  function nextSlide() {
    let nextIdx = activeIndex + 1;
    if (nextIdx >= slides.length) {
      nextIdx = 0;
    }
    goToSlide(nextIdx);
  }

  function startAutoCycle() {
    intervalId = setInterval(nextSlide, 6000); // Shift every 6 seconds
  }

  function resetAutoCycle() {
    clearInterval(intervalId);
    startAutoCycle();
  }

  startAutoCycle();
}

// 6. FAQ Accordion Toggle
function initFaqs() {
  const items = document.querySelectorAll(".faq-item");
  
  items.forEach(item => {
    const trigger = item.querySelector(".faq-trigger");
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.contains("active");
      
      // Close all open FAQs
      items.forEach(i => {
        i.classList.remove("active");
        i.querySelector(".faq-icon").textContent = "+";
      });
      
      if (!isOpen) {
        item.classList.add("active");
        item.querySelector(".faq-icon").textContent = "−";
      }
    });
  });
}

// 7. Contact Form AJAX Submission
function initContactForm() {
  const form = document.getElementById("portfolio-contact-form");
  const statusMessage = document.getElementById("form-message");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Perform simple validation check
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      showStatus("Please fill out all required fields.", "error");
      return;
    }

    // Dynamic submit effect
    const submitBtn = form.querySelector("button[type='submit']");
    const originalText = submitBtn.textContent;
    submitBtn.textContent = "Submitting Inquiry...";
    submitBtn.disabled = true;

    // Send PHP AJAX Request
    fetch("submit_message.php", {
      method: "POST",
      body: new FormData(form)
    })
    .then(res => res.json())
    .then(res => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      
      if (res.success) {
        form.reset();
        showStatus("✓ " + res.message, "success");
      } else {
        showStatus("✗ " + res.message, "error");
      }
    })
    .catch(() => {
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
      showStatus("✗ Failed to connect to server. Ensure PHP is running or deploy to Hostinger.", "error");
    });
  });

  function showStatus(text, type) {
    statusMessage.textContent = text;
    statusMessage.className = `form-status-message ${type}`;
    statusMessage.classList.add("visible");

    // Fade out after 6 seconds
    setTimeout(() => {
      statusMessage.classList.remove("visible");
    }, 6000);
  }
}
