/* ==========================================================================
   Yadukrishnan S - BCA 1st-Year Student Portfolio
   Script: js/script.js
   Description: Beginner-friendly Vanilla JavaScript for navigation, animations,
                theme switching, editable skills, filtering, modals, and form validation.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // Safe localStorage helpers (prevents errors on restricted file:// contexts)
  // ------------------------------------------------------------------------
  function saveToStorage(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Ignore storage errors in private or restricted browser modes
    }
  }

  function readFromStorage(key) {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  // ------------------------------------------------------------------------
  // 1. Mobile Hamburger Navigation
  // ------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById("hamburger-btn");
  const navLinksMenu = document.getElementById("nav-links");
  const navLinkItems = document.querySelectorAll(".nav-link");

  function setMenuState(isOpen) {
    if (!hamburgerBtn || !navLinksMenu) return;
    navLinksMenu.classList.toggle("open", isOpen);
    hamburgerBtn.classList.toggle("is-open", isOpen);
    hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
    hamburgerBtn.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener("click", () => {
      const isCurrentlyOpen = navLinksMenu.classList.contains("open");
      setMenuState(!isCurrentlyOpen);
    });
  }

  // Close mobile menu when a link is clicked
  navLinkItems.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  // ------------------------------------------------------------------------
  // 2. Active Navigation Highlighting on Scroll
  // ------------------------------------------------------------------------
  const sections = document.querySelectorAll("main section[id]");

  function updateActiveNavLink() {
    const scrollPosition = window.scrollY + 120;
    let currentSectionId = "home";

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.id;
      }
    });

    // If user is in #education (right after #activities), keep #activities or nearest nav item
    navLinkItems.forEach((link) => {
      const targetId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", targetId === currentSectionId);
    });
  }

  window.addEventListener("scroll", updateActiveNavLink);
  updateActiveNavLink();

  // ------------------------------------------------------------------------
  // 3. Back-to-Top Button
  // ------------------------------------------------------------------------
  const backToTopBtn = document.getElementById("back-to-top");

  function toggleBackToTopButton() {
    if (!backToTopBtn) return;
    backToTopBtn.classList.toggle("visible", window.scrollY > 400);
  }

  window.addEventListener("scroll", toggleBackToTopButton);
  toggleBackToTopButton();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ------------------------------------------------------------------------
  // 4. Dark / Light Mode Toggle
  // ------------------------------------------------------------------------
  const themeToggleBtn = document.getElementById("theme-toggle");
  const rootElement = document.documentElement;
  const THEME_KEY = "bca_portfolio_theme";

  const savedTheme = readFromStorage(THEME_KEY);
  if (savedTheme === "light" || savedTheme === "dark") {
    rootElement.setAttribute("data-theme", savedTheme);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener("click", () => {
      const currentTheme = rootElement.getAttribute("data-theme") || "dark";
      const nextTheme = currentTheme === "dark" ? "light" : "dark";
      rootElement.setAttribute("data-theme", nextTheme);
      saveToStorage(THEME_KEY, nextTheme);
    });
  }

  // ------------------------------------------------------------------------
  // 5. Typing Animation in Hero Section
  // ------------------------------------------------------------------------
  const typingElement = document.getElementById("typing-text");
  const phrases = [
    "BCA 1st-Year Student",
    "Curious Computer Science Learner",
    "Beginner Web & Python Builder",
    "Problem-Solving Enthusiast",
  ];

  let phraseIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function runTypingEffect() {
    if (!typingElement) return;

    // Respect reduced-motion preference
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      typingElement.textContent = phrases[0];
      return;
    }

    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
      charIndex += 1;
      typingElement.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(runTypingEffect, 1700);
        return;
      }
      setTimeout(runTypingEffect, 75);
    } else {
      charIndex -= 1;
      typingElement.textContent = currentPhrase.slice(0, charIndex);

      if (charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(runTypingEffect, 350);
        return;
      }
      setTimeout(runTypingEffect, 42);
    }
  }

  runTypingEffect();

  // ------------------------------------------------------------------------
  // 6. Scroll-Based Reveal Animations (IntersectionObserver)
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    // Fallback for older browsers
    revealElements.forEach((element) => element.classList.add("visible"));
  }

  // ------------------------------------------------------------------------
  // 7. Editable Technical Skills Manager (Beginner-Friendly Customization)
  // ------------------------------------------------------------------------
  const SKILLS_KEY = "bca_portfolio_custom_skills_v1";
  const toggleEditSkillsBtn = document.getElementById("toggle-edit-skills-btn");
  const resetSkillsBtn = document.getElementById("reset-skills-btn");
  const addSkillForm = document.getElementById("add-skill-form");
  const newSkillNameInput = document.getElementById("new-skill-name");
  const newSkillCategorySelect = document.getElementById("new-skill-category");
  const newSkillLevelSelect = document.getElementById("new-skill-level");
  const skillFormFeedback = document.getElementById("skill-form-feedback");

  let isSkillEditMode = false;

  // Capture initial HTML skills as defaults so "Reset Defaults" always works
  const defaultSkillsState = {};
  document.querySelectorAll("[data-skill-list]").forEach((listEl) => {
    const category = listEl.getAttribute("data-skill-list");
    defaultSkillsState[category] = Array.from(listEl.querySelectorAll(".skill-item")).map(
      (item) => ({
        id: item.getAttribute("data-skill-id") || `skill-${Date.now()}`,
        name: item.querySelector(".skill-name").textContent.trim(),
        stage: item.querySelector(".skill-stage").textContent.trim(),
        width: item.querySelector(".skill-progress").style.width || "30%",
      })
    );
  });

  function loadSkillsState() {
    const raw = readFromStorage(SKILLS_KEY);
    if (!raw) return JSON.parse(JSON.stringify(defaultSkillsState));
    try {
      return JSON.parse(raw);
    } catch (error) {
      return JSON.parse(JSON.stringify(defaultSkillsState));
    }
  }

  let currentSkillsState = loadSkillsState();

  function getProgressWidthForStage(stage) {
    if (stage === "Practicing") return "60%";
    if (stage === "Beginner") return "40%";
    if (stage === "Learning") return "25%";
    return "10%";
  }

  function renderSkills() {
    document.querySelectorAll("[data-skill-list]").forEach((listEl) => {
      const category = listEl.getAttribute("data-skill-list");
      const items = currentSkillsState[category] || [];
      listEl.innerHTML = "";

      if (items.length === 0) {
        const emptyNote = document.createElement("li");
        emptyNote.className = "skill-empty-note";
        emptyNote.textContent = "No skills listed here yet. Add one above when ready.";
        listEl.appendChild(emptyNote);
        return;
      }

      items.forEach((skill) => {
        const li = document.createElement("li");
        li.className = "skill-item";
        li.setAttribute("data-skill-id", skill.id);

        const meta = document.createElement("div");
        meta.className = "skill-meta";

        const nameSpan = document.createElement("span");
        nameSpan.className = "skill-name";
        nameSpan.textContent = skill.name;

        const rightGroup = document.createElement("div");
        const stageSpan = document.createElement("span");
        stageSpan.className = "skill-stage";
        stageSpan.textContent = skill.stage;
        rightGroup.appendChild(stageSpan);

        if (isSkillEditMode) {
          const removeBtn = document.createElement("button");
          removeBtn.type = "button";
          removeBtn.className = "skill-remove-btn";
          removeBtn.textContent = "Remove";
          removeBtn.setAttribute("aria-label", `Remove ${skill.name}`);
          removeBtn.addEventListener("click", () => {
            currentSkillsState[category] = currentSkillsState[category].filter(
              (entry) => entry.id !== skill.id
            );
            saveToStorage(SKILLS_KEY, JSON.stringify(currentSkillsState));
            renderSkills();
          });
          rightGroup.appendChild(removeBtn);
        }

        meta.appendChild(nameSpan);
        meta.appendChild(rightGroup);

        const bar = document.createElement("div");
        bar.className = "skill-bar";
        bar.setAttribute("aria-hidden", "true");

        const progress = document.createElement("div");
        progress.className = "skill-progress";
        progress.style.width = skill.width;

        bar.appendChild(progress);
        li.appendChild(meta);
        li.appendChild(bar);
        listEl.appendChild(li);
      });
    });
  }

  if (toggleEditSkillsBtn) {
    toggleEditSkillsBtn.addEventListener("click", () => {
      isSkillEditMode = !isSkillEditMode;
      toggleEditSkillsBtn.textContent = isSkillEditMode ? "Done Editing" : "Customize Skills";
      if (addSkillForm) {
        addSkillForm.classList.toggle("hidden", !isSkillEditMode);
      }
      renderSkills();
    });
  }

  if (resetSkillsBtn) {
    resetSkillsBtn.addEventListener("click", () => {
      currentSkillsState = JSON.parse(JSON.stringify(defaultSkillsState));
      saveToStorage(SKILLS_KEY, JSON.stringify(currentSkillsState));
      if (skillFormFeedback) {
        skillFormFeedback.textContent = "Skills restored to the default BCA starter list.";
      }
      renderSkills();
    });
  }

  if (addSkillForm) {
    addSkillForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = newSkillNameInput.value.trim();
      const category = newSkillCategorySelect.value;
      const stage = newSkillLevelSelect.value;

      if (name.length < 1) {
        skillFormFeedback.textContent = "Please enter a skill name before adding.";
        return;
      }

      if (!currentSkillsState[category]) {
        currentSkillsState[category] = [];
      }

      currentSkillsState[category].push({
        id: `custom-${Date.now()}`,
        name,
        stage,
        width: getProgressWidthForStage(stage),
      });

      saveToStorage(SKILLS_KEY, JSON.stringify(currentSkillsState));
      newSkillNameInput.value = "";
      skillFormFeedback.textContent = `Added "${name}" (${stage}).`;
      renderSkills();
    });
  }

  // Initial render (applies any saved customizations)
  renderSkills();

  // ------------------------------------------------------------------------
  // 8. Category Filtering (Achievements & Projects)
  // ------------------------------------------------------------------------
  function setupFilterGroup(buttonSelector, itemSelector, dataAttrButton, dataAttrItem) {
    const filterButtons = document.querySelectorAll(buttonSelector);
    const filterItems = document.querySelectorAll(itemSelector);

    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const selected = button.getAttribute(dataAttrButton);

        filterButtons.forEach((btn) => {
          btn.classList.remove("active");
          btn.setAttribute("aria-selected", "false");
        });
        button.classList.add("active");
        button.setAttribute("aria-selected", "true");

        filterItems.forEach((item) => {
          const itemCategory = item.getAttribute(dataAttrItem);
          const shouldShow = selected === "all" || itemCategory === selected;
          item.classList.toggle("hidden", !shouldShow);
        });
      });
    });
  }

  setupFilterGroup(
    "[data-achievement-filter]",
    ".achievement-card",
    "data-achievement-filter",
    "data-achievement-category"
  );

  setupFilterGroup(
    "[data-project-filter]",
    ".project-card",
    "data-project-filter",
    "data-project-category"
  );

  // ------------------------------------------------------------------------
  // 9. Shared Preview Modal (Certificates, Proofs, Demos, Resume)
  // ------------------------------------------------------------------------
  const modalBackdrop = document.getElementById("preview-modal");
  const modalType = document.getElementById("modal-type");
  const modalTitle = document.getElementById("modal-title");
  const modalMeta = document.getElementById("modal-meta");
  const modalDesc = document.getElementById("modal-desc");
  const modalCloseBtn = document.getElementById("modal-close-btn");
  const modalOkBtn = document.getElementById("modal-ok-btn");
  const downloadResumeBtn = document.getElementById("download-resume-btn");

  let lastFocusedElement = null;

  function openPreviewModal({ type, title, meta, desc }) {
    if (!modalBackdrop) return;
    lastFocusedElement = document.activeElement;
    modalType.textContent = type || "Preview";
    modalTitle.textContent = title || "Details";
    modalMeta.textContent = meta || "";
    modalDesc.textContent = desc || "";

    modalBackdrop.classList.remove("hidden");
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closePreviewModal() {
    if (!modalBackdrop || modalBackdrop.classList.contains("hidden")) return;
    modalBackdrop.classList.add("hidden");
    document.body.style.overflow = "";
    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".preview-modal-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const type = button.getAttribute("data-modal-type");
      const title = button.getAttribute("data-modal-title");
      const org = button.getAttribute("data-modal-org");
      const date = button.getAttribute("data-modal-date");
      const desc = button.getAttribute("data-modal-desc");

      openPreviewModal({
        type,
        title,
        meta: [org, date].filter(Boolean).join(" • "),
        desc,
      });
    });
  });

  if (downloadResumeBtn) {
    downloadResumeBtn.addEventListener("click", () => {
      openPreviewModal({
        type: "Resume Placeholder",
        title: "Yadukrishnan S — BCA 1st-Year Resume",
        meta: "Jain University • Bachelor of Computer Applications",
        desc: "To enable one-click PDF downloads, save your resume file as 'assets/Yadukrishnan_S_Resume.pdf' inside this project folder and update this button in index.html / js/script.js to link directly to it.",
      });
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closePreviewModal);
  if (modalOkBtn) modalOkBtn.addEventListener("click", closePreviewModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (event) => {
      if (event.target === modalBackdrop) {
        closePreviewModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closePreviewModal();
      setMenuState(false);
    }
  });

  // ------------------------------------------------------------------------
  // 10. Contact Form Validation (Honest Client-Side Validation Only)
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");

  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");
  const errorSubject = document.getElementById("error-subject");
  const errorMessage = document.getElementById("error-message");
  const formStatus = document.getElementById("contact-form-status");

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) return;
    errorEl.textContent = message;
    inputEl.classList.toggle("input-error", Boolean(message));
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (formStatus) {
        formStatus.className = "form-status";
        formStatus.textContent = "";
      }

      const nameVal = nameInput.value.trim();
      const emailVal = emailInput.value.trim();
      const subjectVal = subjectInput.value.trim();
      const messageVal = messageInput.value.trim();

      let isFormValid = true;

      if (nameVal.length < 2) {
        setFieldError(nameInput, errorName, "Please enter at least 2 characters for your name.");
        isFormValid = false;
      } else {
        setFieldError(nameInput, errorName, "");
      }

      if (!isValidEmail(emailVal)) {
        setFieldError(emailInput, errorEmail, "Please enter a valid email address.");
        isFormValid = false;
      } else {
        setFieldError(emailInput, errorEmail, "");
      }

      if (subjectVal.length < 3) {
        setFieldError(subjectInput, errorSubject, "Please enter a subject (at least 3 characters).");
        isFormValid = false;
      } else {
        setFieldError(subjectInput, errorSubject, "");
      }

      if (messageVal.length < 10) {
        setFieldError(messageInput, errorMessage, "Please write a message of at least 10 characters.");
        isFormValid = false;
      } else {
        setFieldError(messageInput, errorMessage, "");
      }

      if (!isFormValid) return;

      // Build an optional mailto link without pretending a backend server sent the email
      const mailtoSubject = encodeURIComponent(`[Portfolio Contact] ${subjectVal}`);
      const mailtoBody = encodeURIComponent(
        `Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`
      );
      const mailtoUrl = `mailto:yadukrishnan.bca@example.com?subject=${mailtoSubject}&body=${mailtoBody}`;

      formStatus.className = "form-status success";
      formStatus.innerHTML = "";

      const summaryText = document.createElement("p");
      summaryText.textContent =
        "Form validated successfully! Because this is a static frontend site with no backend server, no email was sent automatically.";

      const mailLink = document.createElement("a");
      mailLink.href = mailtoUrl;
      mailLink.className = "mailto-link";
      mailLink.textContent = "Open message in your Email App ->";

      formStatus.appendChild(summaryText);
      formStatus.appendChild(mailLink);
    });
  }
});
