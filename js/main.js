// Main JavaScript file for Plumbing Lakewood website
document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuToggle = document.querySelector(".mobile-menu-toggle")
  const navMenu = document.querySelector(".nav-menu")
  const navOverlay = document.querySelector(".nav-overlay")
  const navClose = document.querySelector(".nav-close")
  const navLinks = document.querySelectorAll(".nav-link")

  // Mobile menu toggle functionality
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener("click", () => {
      mobileMenuToggle.classList.toggle("active")
      navMenu.classList.toggle("active")
      navOverlay.classList.toggle("active")
      document.body.style.overflow = navMenu.classList.contains("active") ? "hidden" : ""
    })

    // Close menu when clicking overlay
    if (navOverlay) {
      navOverlay.addEventListener("click", () => {
        closeMobileMenu()
      })
    }

    // Close menu when clicking close button
    if (navClose) {
      navClose.addEventListener("click", () => {
        closeMobileMenu()
      })
    }

    // Close menu when clicking nav links
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu()
      })
    })

    // Close menu function
    function closeMobileMenu() {
      mobileMenuToggle.classList.remove("active")
      navMenu.classList.remove("active")
      navOverlay.classList.remove("active")
      document.body.style.overflow = ""
    }

    // Close menu on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && navMenu.classList.contains("active")) {
        closeMobileMenu()
      }
    })

    // Close menu on window resize
    window.addEventListener("resize", () => {
      if (window.innerWidth > 768 && navMenu.classList.contains("active")) {
        closeMobileMenu()
      }
    })
  }

  // Track phone clicks for Microsoft UET
  const phoneLinks = document.querySelectorAll('a[href^="tel:"]')
  phoneLinks.forEach((link) => {
    link.addEventListener("click", function () {
      // Microsoft UET conversion tracking
      if (typeof window.uetq !== "undefined") {
        window.uetq.push("event", "phone_call", {
          event_category: "engagement",
          event_label: "phone_click",
          value: this.href,
        })
      }
    })
  })

  // IndexNow submission for Bing
  function submitToIndexNow() {
    const indexNowKey = "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6"
    const urls = [
      "https://plumbinglakewoodco.com/",
      "https://plumbinglakewoodco.com/services.html",
      "https://plumbinglakewoodco.com/about.html",
      "https://plumbinglakewoodco.com/contact.html",
    ]

    urls.forEach((url) => {
      fetch("https://api.indexnow.org/indexnow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          host: "plumbinglakewoodco.com",
          key: indexNowKey,
          keyLocation: `https://plumbinglakewoodco.com/${indexNowKey}.txt`,
          urlList: [url],
        }),
      }).catch((error) => {
        console.log("IndexNow submission error:", error)
      })
    })
  }

  // Submit to IndexNow on page load (throttled)
  if (Math.random() < 0.1) {
    // Only 10% of page loads to avoid spam
    setTimeout(submitToIndexNow, 2000)
  }

  // Smooth scrolling for anchor links
  const anchorLinks = document.querySelectorAll('a[href^="#"]')
  anchorLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault()
      const target = document.querySelector(this.getAttribute("href"))
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })

  // Add loading states for external links
  const externalLinks = document.querySelectorAll('a[target="_blank"]')
  externalLinks.forEach((link) => {
    link.addEventListener("click", function () {
      this.style.opacity = "0.7"
      setTimeout(() => {
        this.style.opacity = "1"
      }, 1000)
    })
  })

  // Simple form validation (if forms are added later)
  const forms = document.querySelectorAll("form")
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      const requiredFields = form.querySelectorAll("[required]")
      let isValid = true

      requiredFields.forEach((field) => {
        if (!field.value.trim()) {
          isValid = false
          field.classList.add("border-red-500")
        } else {
          field.classList.remove("border-red-500")
        }
      })

      if (!isValid) {
        e.preventDefault()
        alert("Please fill in all required fields.")
      } else {
        // Track form submission
        if (typeof window.uetq !== "undefined") {
          window.uetq.push("event", "form_submit", {
            event_category: "engagement",
            event_label: "contact_form",
          })
        }
      }
    })
  })

  // Lazy loading for images (basic implementation)
  const images = document.querySelectorAll("img[data-src]")
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.removeAttribute("data-src")
        observer.unobserve(img)
      }
    })
  })

  images.forEach((img) => imageObserver.observe(img))

  // Add click tracking for service links
  const serviceLinks = document.querySelectorAll('a[href*="services.html"]')
  serviceLinks.forEach((link) => {
    link.addEventListener("click", function () {
      if (typeof window.uetq !== "undefined") {
        window.uetq.push("event", "service_click", {
          event_category: "navigation",
          event_label: this.textContent.trim(),
        })
      }
    })
  })

  // Performance optimization: Preload critical pages
  const criticalPages = ["/services.html", "/contact.html"]
  criticalPages.forEach((page) => {
    const link = document.createElement("link")
    link.rel = "prefetch"
    link.href = page
    document.head.appendChild(link)
  })

  console.log("Plumbing Lakewood website loaded successfully")
})

// Service Worker registration for better performance (optional)
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((registration) => {
        console.log("ServiceWorker registration successful")
      })
      .catch((err) => {
        console.log("ServiceWorker registration failed")
      })
  })
}
