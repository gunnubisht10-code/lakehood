// Mobile navigation toggle
function initMobileNav() {
  const mobileMenuButton = document.getElementById("mobile-menu-button")
  const mobileMenu = document.getElementById("mobile-menu")

  if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener("click", () => {
      const isOpen = mobileMenu.classList.contains("hidden")
      if (isOpen) {
        mobileMenu.classList.remove("hidden")
        mobileMenuButton.setAttribute("aria-expanded", "true")
      } else {
        mobileMenu.classList.add("hidden")
        mobileMenuButton.setAttribute("aria-expanded", "false")
      }
    })
  }
}

// Sticky call bar show/hide
function initStickyCallBar() {
  const stickyBar = document.getElementById("sticky-call-bar")
  if (!stickyBar) return

  let lastScrollY = window.scrollY

  window.addEventListener("scroll", () => {
    const currentScrollY = window.scrollY

    if (currentScrollY > 100) {
      if (currentScrollY < lastScrollY) {
        // Scrolling up
        stickyBar.classList.remove("translate-y-full")
      } else {
        // Scrolling down
        stickyBar.classList.add("translate-y-full")
      }
    } else {
      stickyBar.classList.add("translate-y-full")
    }

    lastScrollY = currentScrollY
  })
}

// UET tracking for Microsoft Advertising
function trackUETEvent(eventName, eventValue = null) {
  if (typeof window.uetq !== "undefined") {
    const eventData = { event_category: "plumbing_action", event_label: eventName }
    if (eventValue) eventData.event_value = eventValue
    window.uetq.push("event", eventName, eventData)
  }
}

// Form validation and handling
function initContactForm() {
  const form = document.getElementById("contact-form")
  if (!form) return

  form.addEventListener("submit", (e) => {
    e.preventDefault()

    // Basic validation
    const name = form.querySelector('input[name="name"]').value.trim()
    const phone = form.querySelector('input[name="phone"]').value.trim()
    const zip = form.querySelector('input[name="zip"]').value.trim()
    const issue = form.querySelector('textarea[name="issue"]').value.trim()

    let isValid = true
    let errorMessage = ""

    if (!name) {
      isValid = false
      errorMessage += "Name is required. "
    }

    if (!phone || !/^\+?[\d\s\-$$$$]{10,}$/.test(phone)) {
      isValid = false
      errorMessage += "Valid phone number is required. "
    }

    if (!zip || !/^\d{5}(-\d{4})?$/.test(zip)) {
      isValid = false
      errorMessage += "Valid ZIP code is required. "
    }

    if (!issue) {
      isValid = false
      errorMessage += "Issue description is required. "
    }

    const errorDiv = document.getElementById("form-error")
    const successDiv = document.getElementById("form-success")

    if (!isValid) {
      errorDiv.textContent = errorMessage
      errorDiv.classList.remove("hidden")
      successDiv.classList.add("hidden")
      return
    }

    // Hide error, show success
    errorDiv.classList.add("hidden")
    successDiv.classList.remove("hidden")

    // Track conversion
    trackUETEvent("form_submit", "contact_form")

    // Trigger IndexNow update
    indexNowPing()

    // Reset form
    form.reset()

    // Scroll to success message
    successDiv.scrollIntoView({ behavior: "smooth" })
  })
}

// IndexNow ping function
function indexNowPing() {
  const indexNowKey = "a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6" // Replace with actual key
  const urlList = [
    "https://plumbinglakewoodco.com/",
    "https://plumbinglakewoodco.com/contact.html",
    "https://plumbinglakewoodco.com/services-emergency-plumbing.html",
    "https://plumbinglakewoodco.com/services-drain-cleaning.html",
    "https://plumbinglakewoodco.com/services-water-heater-repair.html",
  ]

  const payload = {
    host: "plumbinglakewoodco.com",
    key: indexNowKey,
    keyLocation: `https://plumbinglakewoodco.com/${indexNowKey}.txt`,
    urlList: urlList,
  }

  fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    mode: "no-cors",
    body: JSON.stringify(payload),
  }).catch(() => {
    // Fail silently if blocked
  })
}

// Call tracking
function initCallTracking() {
  const callButtons = document.querySelectorAll('a[href^="tel:"]')
  callButtons.forEach((button) => {
    button.addEventListener("click", () => {
      trackUETEvent("phone_call", "call_now_clicked")
    })
  })
}

// Initialize all functions when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav()
  initStickyCallBar()
  initContactForm()
  initCallTracking()

  // Trigger initial IndexNow ping
  setTimeout(indexNowPing, 2000)
})
