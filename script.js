/* =================================
   LESLEY OKORO PORTFOLIO
   Main JavaScript
================================= */

// SHARED FOOTER

const footer = document.getElementById("site-footer");

if (footer) {
  footer.innerHTML = `
    <div class="site-footer">
      <p>© 2026 LESLEY OKORO</p>
      <p class="footer-note">
        Designed and built by Lesley Okoro.
      </p>
      <a href="#top">BACK TO TOP ↑</a>
    </div>
  `;
}


// PROJECT INFORMATION

const projects = {
  field: {
    number: "PROJECT 01",
    title: "Field & Feast",
    category: "FOOD & LIFESTYLE · BRAND PRESENTATION · WEB DESIGN",
    description: "A farm-to-table web concept focusing on seasonal sourcing, menu layouts, and editorial typography.",
    cover: "images/field-and-feast/preview.jpg",
    caption: "Field & Feast · Homepage",
    background: "A conceptual farm-to-table food brand designed for customers who value seasonal ingredients, quality sourcing, and thoughtfully prepared food.",
    objective: "Create a polished website concept for a farm-to-table food brand that communicates quality, seasonal ingredients, and an elevated dining experience. The page needed to introduce the brand, explain its offerings, and give visitors a visual sense of the food and products.",
    synopsis: "Field & Feast is presented as an editorial layout featuring a warm color palette of midnight blue, olive green, warm gold, and linen. The typography is set in serif headings paired with clean structural grids to emphasize an organic, ingredient-first aesthetic.",
    process: "The page layout was structured with a primary header, a brand introduction, an offerings grid, and a photo gallery section. Content layout relies on CSS Grid and Flexbox for precise alignment across breakpoints. Color variables were established for consistent token management throughout the stylesheet.",
    results: "The completed website presents the brand through a cohesive visual identity and clearly organized content. Visitors can explore the brand introduction, review its offerings, and browse a curated image gallery. The responsive layout maintains consistent spacing and typography across desktop and mobile viewports.",
    colors: ["#142B3B", "#6F7952", "#C5A15C", "#F2E9D8"],
    colorNames: ["Midnight blue", "Olive green", "Warm gold", "Linen"],
    font: "Playfair Display",
    link: "https://lnokoro.github.io/fieldandfeast/",
    gallery: [
      "images/field-and-feast/screenshot-1.jpg",
      "images/field-and-feast/screenshot-2.jpg",
      "images/field-and-feast/screenshot-3.jpg"
    ]
  },

  fitness: {
    number: "PROJECT 02",
    title: "Fabulous Fitness Coaching",
    category: "WELLNESS · SERVICE WEBSITE · INTERACTIVE FEATURES",
    description: "A coaching platform structured around clear service tiers, pricing grids, and client result showcases.",
    cover: "images/fabulous-fitness/preview.jpg",
    caption: "Fabulous Fitness · Homepage",
    background: "Fabulous Fitness Coaching is a conceptual personal training and online coaching brand designed for individuals looking to improve their strength, fitness, and overall confidence.",
    objective: "Build a website concept for a personal training and online coaching business. The site needed to introduce the coach, explain services, present pricing options, showcase client-result content, and make it easy for prospective clients to get in touch.",
    synopsis: "The website uses a service-focused landing page structure, featuring a structured hero section, coach introduction, modular service blocks, transparent pricing tables, and responsive card components styled with a dark charcoal and neutral tone system.",
    process: "Content was partitioned into modular sections built with semantic HTML and custom CSS. JavaScript handles interactive elements including smooth scrolling, dynamic card loading, and state management for visitor greeting elements.",
    results: "The completed website creates a clear introduction to the coaching brand. Visitors can explore the coach's background, compare service options, review client results, and navigate to the contact form. Interactive features enhance usability without cluttering the layout.",
    colors: ["#202020", "#F4F0E8", "#D9A0A5", "#777777"],
    colorNames: ["Dark charcoal", "Warm neutral", "Soft pink", "Grey"],
    font: "Website typography",
    link: "https://lnokoro.github.io/fitness-trainer-site/",
    gallery: [
      "images/fabulous-fitness/screenshot-1.jpg",
      "images/fabulous-fitness/screenshot-2.jpg",
      "images/fabulous-fitness/screenshot-3.jpg"
    ]
  },

  civic: {
    number: "PROJECT 03",
    title: "Civic Lens",
    category: "EDITORIAL · INFORMATION DESIGN · WEB DESIGN",
    description: "An information-dense publication layout designed for clear typography, article hierarchy, and structured data presentation.",
    cover: "images/civic-lens/preview.jpg",
    caption: "Civic Lens · Homepage",
    background: "Civic Lens is a conceptual independent digital news publication designed for readers interested in current events, public affairs, and social issues.",
    objective: "Create a digital publication concept for an independent news organization. The page needed to communicate its mission, surface breaking news and featured stories, provide navigation across sections, and offer a subscription and contact interaction.",
    synopsis: "Civic Lens applies an editorial newsroom hierarchy utilizing deep blue, red, off-white, and charcoal tones. Content blocks are organized using multi-column grid layouts to optimize readability across dense news streams.",
    process: "The layout was developed using CSS variables, reusable card modules, and CSS Grid. Responsive behavior handles multi-column reflows for screen sizes ranging from compact mobile viewports to widescreen displays.",
    results: "The finished website establishes a recognizable editorial identity and organizes news content into clearly defined sections. Visitors can explore featured and breaking stories, navigate between content areas, and access additional media through embedded video elements.",
    colors: ["#172E4A", "#B83B43", "#F4F1E9", "#292929"],
    colorNames: ["Deep blue", "Red", "Off-white", "Charcoal"],
    font: "Merriweather / Source Sans 3",
    link: "https://lnokoro.github.io/civic-lens/",
    gallery: [
      "images/civic-lens/screenshot-1.jpg",
      "images/civic-lens/screenshot-2.jpg",
      "images/civic-lens/screenshot-3.jpg"
    ]
  }
};


//  CASE STUDY PAGE

const projectKey = document.body.dataset.project;
const project = projects[projectKey];
const projectContent = document.getElementById("project-content");

if (project && projectContent) {

  projectContent.innerHTML = `
    <section class="case-hero">
      <div class="section-wrap">
        <div>
          <p class="eyebrow">${project.number}</p>
          <h1>${project.title}</h1>
          <p class="case-meta">${project.category}</p>
        </div>

        <p class="case-description">
          ${project.description}
        </p>
      </div>
    </section>

    <section class="section-wrap case-cover">
      <img src="${project.cover}" alt="${project.caption}">
      <p class="case-caption">${project.caption}</p>
    </section>

    <section class="section-wrap case-section">
      <div>
        <p class="eyebrow">BACKGROUND & CONTEXT</p>
        <h2>The idea behind the project.</h2>
      </div>
      <div>
        <p>${project.background}</p>
        <p><strong>Objective</strong></p>
        <p>${project.objective}</p>
      </div>
    </section>

    <section class="section-wrap case-section">
      <div>
        <p class="eyebrow">VISUAL DIRECTION</p>
        <h2>The look and feel.</h2>
      </div>
      <div>
        <p>${project.synopsis}</p>

        <div class="palette">
          ${project.colors.map((color, i) =>
            `<span style="background:${color}" title="${project.colorNames[i]}"></span>`
          ).join("")}
        </div>

        <p class="case-caption">
          ${project.colorNames.join(" · ")}
        </p>

        <p><strong>Typography:</strong> ${project.font}</p>
      </div>
    </section>

    <section class="section-wrap case-section">
      <div>
        <p class="eyebrow">THE PROCESS</p>
        <h2>How it came together.</h2>
      </div>
      <div>
        <p>${project.process}</p>
      </div>
    </section>

    <section class="section-wrap">
      <p class="eyebrow">PROJECT VISUALS</p>
      <h2>The interface, <em>in detail.</em></h2>

      <div class="case-gallery" style="margin-top:35px">
        ${project.gallery.map((image, i) => `
          <img
            src="${image}"
            alt="${project.title} website screenshot ${i + 1}"
            loading="lazy"
          >
        `).join("")}
      </div>
    </section>

    <section class="section-wrap case-section">
      <div>
        <p class="eyebrow">LOOKING BACK</p>
        <h2>The result.</h2>
      </div>
      <div>
        <p>${project.results}</p>
        <a class="live-link" href="${project.link}"
          target="_blank" rel="noopener">
          Visit live project ↗
        </a>
      </div>
    </section>

    <section class="case-outro">
      <div class="section-wrap">
        <p class="eyebrow">MORE TO EXPLORE</p>
        <h2>Thanks for <em>looking.</em></h2>
        <a class="text-link" href="work.html">
          Back to all projects ↗
        </a>
      </div>
    </section>
  `;
}


// CONTACT FORM

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;

    const body = `
Name: ${name}
Email: ${email}

${message}
    `;

    const mailto = `mailto:lesleynokoro@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  });
}