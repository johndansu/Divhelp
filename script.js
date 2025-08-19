
function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.toggle("active");
}

function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  const headerHeight = 80;
  const elementPosition = element.offsetTop - headerHeight;

  window.scrollTo({
    top: elementPosition,
    behavior: "smooth",
  });

  // Close mobile menu if open
  const navLinks = document.getElementById("navLinks");
  navLinks.classList.remove("active");
}

function submitForm() {
  alert("Thank you for your inquiry. We will respond within 24 hours.");
}

// Gallery Functions
function showGalleryCategory(category, clickedTab) {
  // Hide all categories
  const categories = document.querySelectorAll(".gallery-category");
  categories.forEach((cat) => cat.classList.remove("active"));

  // Show selected category
  document.getElementById(category).classList.add("active");

  // Update active tab
  const tabs = document.querySelectorAll(".gallery-tab");
  tabs.forEach((tab) => tab.classList.remove("active"));
  if (clickedTab) {
    clickedTab.classList.add("active");
  }
}

// Modal Functions
function openModal(modalType) {
  document.getElementById(modalType + "Modal").style.display = "block";
  document.body.style.overflow = "hidden";
}

function closeModal(modalType) {
  document.getElementById(modalType + "Modal").style.display = "none";
  document.body.style.overflow = "auto";
}

function switchModal(closeType, openType) {
  closeModal(closeType);
  setTimeout(() => openModal(openType), 200);
}

function handleSignIn() {
  const email = document.getElementById("signinEmail").value;
  const password = document.getElementById("signinPassword").value;

  if (email && password) {
    alert("Successfully signed in. Redirecting to portal...");
    closeModal("signin");
    // Clear form
    document.getElementById("signinEmail").value = "";
    document.getElementById("signinPassword").value = "";
  } else {
    alert("Please enter both email and password.");
  }
}

function handleSignUp() {
  const applicantType = document.getElementById("applicantType").value;
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const phone = document.getElementById("signupPhone").value;
  const gradeLevel = document.getElementById("gradeLevel").value;

  if (!applicantType || !name || !email || !phone || !gradeLevel) {
    alert("Please complete all required fields.");
    return;
  }

  alert(
    `Thank you, ${name}. Your application has been submitted. Our admissions team will contact you within 2 business days.`
  );
  closeModal("signup");
  // Clear form
  document.getElementById("applicantType").value = "";
  document.getElementById("signupName").value = "";
  document.getElementById("signupEmail").value = "";
  document.getElementById("signupPhone").value = "";
  document.getElementById("gradeLevel").value = "";
}

// Close modal when clicking outside
window.onclick = function (event) {
  const signinModal = document.getElementById("signinModal");
  const signupModal = document.getElementById("signupModal");
  const postModal = document.getElementById("postModal");

  if (event.target === signinModal) {
    closeModal("signin");
  }
  if (event.target === signupModal) {
    closeModal("signup");
  }
  if (event.target === postModal) {
    closeModal("post");
  }
};

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
    header.style.background = "rgba(255, 255, 255, 0.98)";
  } else {
    header.style.boxShadow = "none";
    header.style.background = "rgba(255, 255, 255, 0.95)";
  }

  const backToTop = document.getElementById("backToTop");
  if (backToTop) {
    if (window.scrollY > 400) {
      backToTop.classList.add("show");
    } else {
      backToTop.classList.remove("show");
    }
  }
});

// Gallery Post Modal
function openPostModal(title, subtitle, bodyText, imageLabel) {
  const titleEl = document.getElementById("postTitle");
  const subtitleEl = document.getElementById("postSubtitle");
  const bodyEl = document.getElementById("postBody");
  const imageEl = document.getElementById("postImage");

  titleEl.textContent = title || "Gallery";
  subtitleEl.textContent = subtitle || "";
  bodyEl.textContent = bodyText || "";
  if (imageEl) {
    imageEl.textContent = imageLabel || "";
  }

  openModal("post");
}

// Attach click handlers to gallery items
(function attachGalleryItemHandlers() {
  const items = document.querySelectorAll(".gallery-item");
  items.forEach((item) => {
    item.addEventListener("click", function () {
      const title = item.querySelector(".gallery-content h3")?.textContent?.trim();
      const subtitle = item.querySelector(".gallery-image")?.textContent?.trim();
      const body = item.querySelector(".gallery-content p")?.textContent?.trim();
      const imageLabel = item.querySelector(".gallery-image")?.textContent?.trim();
      openPostModal(title, subtitle, body, imageLabel);
    });
  });
})();