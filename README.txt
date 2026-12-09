================================================================================
PERSONAL PORTFOLIO WEBSITE - YADUKRISHNAN S (BCA 1ST-YEAR STUDENT)
================================================================================

1. OVERVIEW
--------------------------------------------------------------------------------
A modern, responsive personal portfolio website built for Yadukrishnan S, a
1st-year Bachelor of Computer Applications (BCA) student at Jain University.

Built strictly with beginner-friendly, dependency-free web technologies:
  - HTML5 (semantic structure)
  - CSS3 (Deep Navy + Warm Orange theme, Light/Dark mode, animations)
  - Vanilla JavaScript (interactivity, filtering, modals, form validation)

No external frameworks or JavaScript libraries are required.


2. FOLDER STRUCTURE
--------------------------------------------------------------------------------
bca-portfolio/
├── index.html          Main webpage containing all portfolio sections
├── README.txt          Project documentation and customization guide
├── assets/
│   └── profile.jpg     Profile photo displayed in the Hero section
├── css/
│   └── style.css       Stylesheet (color variables, layout, responsive rules)
└── js/
    └── script.js       Vanilla JS (menu, typing effect, filters, skills, modal)


3. HOW TO RUN THE WEBSITE
--------------------------------------------------------------------------------
Option A - Open Directly in Browser:
  1. Navigate to the bca-portfolio folder.
  2. Double-click index.html (or right-click -> Open with -> your browser).
  Note: All sections work offline without any build step or server.

Option B - Run with a Local Development Server (Optional):
  - Using Python:
      cd bca-portfolio
      python -m http.server 8000
    Then open http://localhost:8000 in your browser.
  - Or use the "Live Server" extension in VS Code.


4. SECTIONS & FEATURES
--------------------------------------------------------------------------------
  - Navigation Bar   : Responsive navbar with mobile hamburger menu, active
                       section highlighting, smooth scroll, and Dark/Light
                       theme toggle.
  - Hero Section     : Introduction, typing animation, profile photo, Resume
                       placeholder modal, Projects CTA, and GitHub/LinkedIn.
  - About Me         : BCA journey, learning goals, and career aspirations.
  - Technical Skills : Editable skill tracker with "Customize Skills" mode to
                       remove unlearned technologies, add new skills, or reset
                       to defaults (persisted in localStorage).
  - Achievements     : Featured section across 6 categories (Academic,
                       Programming, Project, Technical Events, Learning,
                       Leadership & Community) with category filters and proof
                       preview modals. Marked with Sample Placeholder labels.
  - Projects         : 7 beginner-friendly BCA projects with technology filter
                       tabs, GitHub links, and Live Demo preview modals.
  - Certifications   : 6 certificate placeholders with preview modals.
  - Activities       : Timeline of college workshops, hackathons, tech fests,
                       volunteering, and peer-learning sessions.
  - Education        : Timeline covering BCA (First Year, Jain University) and
                       Higher Secondary Education (Class 12 / 10+2).
  - Contact          : Contact info and client-side form validation (validates
                       fields without faking a backend send, and generates an
                       optional mailto: link).


5. HOW TO CUSTOMIZE
--------------------------------------------------------------------------------
  a) Personal Links, Email & Education (index.html):
     - Replace placeholder URLs:
         * https://github.com/your-github-username
         * https://linkedin.com/in/your-linkedin-username
         * yadukrishnan.bca@example.com
     - Update the Class 12 school name, completion year, stream, and grade in
       the #education section.

  b) Resume PDF Download (index.html & js/script.js):
     - Save your resume PDF inside the assets/ folder (for example,
       assets/Yadukrishnan_S_Resume.pdf) and update the #download-resume-btn
       element in index.html to an <a href="assets/..." download> link.

  c) Profile Image (assets/profile.jpg):
     - Replace assets/profile.jpg with another image if desired (keep the same
       filename, or update the <img src="..."> path in index.html).

  d) Technical Skills:
     - Quick edit in browser: Click "Customize Skills" in the Skills section.
     - Permanent edit: Modify <li class="skill-item"> entries in index.html.

  e) Achievements, Projects & Certifications (index.html):
     - Search for "Sample Placeholder" or "Placeholder" in index.html.
     - Update card headings, descriptions, dates, data-modal-* attributes, and
       preview image paths as you complete real projects and earn certificates.

  f) Theme Colors (css/style.css):
     - Edit CSS custom properties inside :root at the top of css/style.css:
         --bg-primary: #0b132b;
         --bg-secondary: #1c2541;
         --accent-primary: #ff7a30;
         --accent-secondary: #f4a261;
================================================================================
