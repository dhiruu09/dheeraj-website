document.querySelector("#year").textContent = new Date().getFullYear();

const bio = document.querySelector(".intro .lead");
if (bio) bio.textContent = bio.textContent.replace("17-year-old", "18-year-old");

const details = document.querySelector(".intro dl");
if (details) details.firstElementChild.innerHTML = "<dt>Age</dt><dd>18 years old</dd>";

const about = document.querySelector("#about");
if (about) {
  about.innerHTML = `
    <p class="kicker">01 / About me</p>
    <div class="intro-grid">
      <h2>Digital marketing.<br><i>Built for growth.</i></h2>
      <div>
        <p class="lead">I’m Dhiraj Kumar Patel, a digital marketer with a strong interest in performance-driven marketing and digital growth. I’m currently pursuing my BBA while continuously developing practical skills in the digital marketing field.</p>
        <p>My core skills include Meta Ads, Google Ads, SEO, Content Marketing, Analytics, Canva, Google Tag Manager (GTM), and Google Analytics 4 (GA4). I also leverage AI tools to simplify workflows, automate repetitive tasks, improve productivity, and support data-driven decision-making.</p>
        <p>I’m particularly interested in audience targeting, creative testing, and pixel tracking, where strategy, experimentation, and data come together to improve marketing performance.</p>
        <p>Currently, I’m strengthening my skills through hands-on practice and self-driven projects, building a practical understanding of how digital campaigns are planned, executed, tracked, and optimized.</p>
        <p>I’m open to opportunities in digital marketing, performance marketing, internships, freelance projects, and client work, where I can apply my skills, learn from real-world challenges, and contribute to measurable business growth.</p>
        <p class="about-closing">Currently learning. Building. Testing. Improving.</p>
      </div>
    </div>`;
}

const work = document.querySelector("#work");
if (work) {
  const projects = [
    ["01", "Meta Ads Campaign", "A hands-on Meta Ads project focused on audience research, campaign structure, creative testing, and performance analysis.", "Meta Ads · Audience Targeting · Creative Testing · Pixel Tracking", "Practice Project"],
    ["02", "Google Ads Campaign", "A practical project focused on Google Ads campaign setup, keyword research, audience targeting, ad structure, and campaign optimization.", "Google Ads · Keyword Research · Campaign Setup · Optimization", "Practice Project"],
    ["03", "SEO Project", "A self-driven SEO project focused on keyword research, on-page optimization, content strategy, and improving search visibility.", "SEO · Keyword Research · On-Page SEO · Content Strategy", "Self-Driven Project"],
    ["04", "Analytics & Tracking", "A practical tracking project focused on setting up and understanding website analytics, events, conversions, and marketing data.", "Google Tag Manager · GA4 · Meta Pixel · Event Tracking", "Practice Project"],
    ["05", "Content Marketing", "A content marketing project focused on content planning, creative development, social media strategy, and engaging digital content.", "Content Marketing · Canva · Content Strategy · Social Media", "Self-Driven Project"],
    ["06", "AI Marketing Workflow", "A practical project exploring how AI tools can simplify marketing workflows, automate repetitive tasks, support research, and improve productivity.", "AI Tools · Workflow Automation · Content Assistance · Marketing Research", "Self-Driven Project"]
  ];
  work.innerHTML = `
    <div class="wrap section-top"><p class="kicker">02 / Selected work</p><h2>Projects built<br>for <i>real growth.</i></h2><p class="work-intro">A collection of hands-on projects and practical experiments focused on digital marketing, performance marketing, and data-driven growth.</p></div>
    <div class="wrap project-list">${projects.map(([number, title, description, skills, type]) => `<article class="project-card"><span class="project-number">${number}</span><div class="project-content"><h3>${title}</h3><p>${description}</p><p class="project-skills"><b>Skills</b> ${skills}</p></div><span class="project-type">${type}</span></article>`).join("")}</div>`;
}

const contact = document.querySelector("#contact");
if (contact) {
  contact.innerHTML = `
    <div class="wrap contact-wrap">
      <div class="contact-heading"><p class="kicker">05 / Contact me</p><h2>Let’s work<br><i>together.</i></h2></div>
      <div class="contact-grid">
        <div class="contact-copy">
          <p class="contact-lead">Have a project in mind, looking for a digital marketing professional, or interested in discussing an opportunity? I’d be happy to connect.</p>
          <p>Whether you’re looking for support with digital marketing, performance marketing, paid advertising, SEO, analytics, or marketing strategy, feel free to reach out.</p>
          <h3>Open to opportunities</h3>
          <p>I’m currently open to freelance projects, internships, job opportunities, collaborations, and client work where I can apply my skills, gain real-world experience, and contribute to business growth.</p>
          <div class="contact-details"><a href="mailto:dhirajkp2008@gmail.com"><span>Email</span>dhirajkp2008@gmail.com</a><a href="tel:+918528615591"><span>Phone</span>+91 8528615591</a></div>
        </div>
        <form class="contact-form" id="contact-form">
          <h3>Send me a message</h3>
          <label>Name<input name="name" type="text" placeholder="Enter your name" required></label>
          <label>Email<input name="email" type="email" placeholder="Enter your email address" required></label>
          <label>Subject<input name="subject" type="text" placeholder="What would you like to discuss?" required></label>
          <label>Message<textarea name="message" rows="5" placeholder="Tell me a little about your project or opportunity." required></textarea></label>
          <button type="submit">Send message <span>↗</span></button>
          <p class="response-time">Response time: I’ll get back to you as soon as possible.</p>
        </form>
      </div>
    </div>`;

  document.querySelector("#contact-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = data.get("subject");
    const body = `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`;
    window.location.href = `mailto:dhirajkp2008@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

// Premium editorial presentation for the existing About Me content.
if (about) {
  about.innerHTML = `
    <div class="about-editorial">
      <div class="about-visual">
        <p class="about-label">About Me / 01</p>
        <h2>Digital<br><i>Marketer.</i></h2>
        <p class="about-side-note">Performance-led thinking,<br>built for digital growth.</p>
        <span class="about-orbit about-orbit-one" aria-hidden="true"></span><span class="about-orbit about-orbit-two" aria-hidden="true"></span>
      </div>
      <div class="about-content">
        <div class="about-copy-card about-intro-card"><p>I’m Dhiraj Kumar Patel, a digital marketer with a strong interest in performance-driven marketing and digital growth. I’m currently pursuing my BBA while continuously developing practical skills in the digital marketing field.</p></div>
        <div class="about-copy-card"><p>My core skills include Meta Ads, Google Ads, SEO, Content Marketing, Analytics, Canva, Google Tag Manager (GTM), and Google Analytics 4 (GA4). I also leverage AI tools to simplify workflows, automate repetitive tasks, improve productivity, and support data-driven decision-making.</p></div>
        <div class="about-split-row"><div class="about-copy-card"><p>I’m particularly interested in audience targeting, creative testing, and pixel tracking, where strategy, experimentation, and data come together to improve marketing performance.</p></div><div class="focus-areas"><p class="about-mini-title">Focus areas</p><ul><li>Audience Targeting</li><li>Creative Testing</li><li>Pixel Tracking</li></ul></div></div>
        <div class="about-copy-card"><p>Currently, I’m strengthening my skills through hands-on practice and self-driven projects, building a practical understanding of how digital campaigns are planned, executed, tracked, and optimized.</p></div>
        <div class="about-copy-card"><p>I’m open to opportunities in digital marketing, performance marketing, internships, freelance projects, and client work, where I can apply my skills, learn from real-world challenges, and contribute to measurable business growth.</p></div>
        <div class="skills-area"><p class="about-mini-title">Core skills</p><div class="skill-tags"><span>Meta Ads</span><span>Google Ads</span><span>SEO</span><span>Content Marketing</span><span>Analytics</span><span>Canva</span><span>GTM</span><span>GA4</span><span>AI &amp; Automation</span></div></div>
        <div class="learning-callout"><span>Currently learning</span><strong>Currently Learning <b>•</b> Building <b>•</b> Testing <b>•</b> Improving</strong></div>
        <p class="about-cta-line">Open to internships, freelance projects, collaborations &amp; digital marketing opportunities.</p>
      </div>
    </div>`;

  const revealAbout = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); } });
  }, { threshold: 0.12 });
  revealAbout.observe(about);
}

// Full-bleed hero using the supplied portfolio image exactly as provided.
const hero = document.querySelector(".hero");
if (hero) {
  hero.innerHTML = `
    <div class="hero-stage">
      <img class="hero-image" src="assets/portfolio-hero.jpeg" alt="Dhiraj Kumar Patel digital marketing portfolio" width="1600" height="900" fetchpriority="high" decoding="async">
      <div class="hero-shade" aria-hidden="true"></div>
      <div class="hero-grid" aria-hidden="true"></div>
      <span class="hero-line hero-line-top" aria-hidden="true"></span><span class="hero-line hero-line-bottom" aria-hidden="true"></span>
      <div class="hero-content">
        <p class="hero-eyebrow">Digital Marketer <span>•</span> Performance Marketing Enthusiast</p>
        <h1>Dhiraj Kumar<br>Patel</h1>
        <p class="hero-support">I help businesses grow online through data-driven strategies, creative testing, and performance-focused marketing.</p>
        <div class="hero-actions"><a href="#work" class="hero-primary">View My Work <span>→</span></a><a href="#contact" class="hero-secondary">Let’s Connect <span>→</span></a></div>
      </div>
      <aside class="hero-focus"><p>Focus areas</p><span>Audience Targeting</span><span>Creative Testing</span><span>Pixel Tracking</span></aside>
      <a href="#about" class="hero-scroll" aria-label="Scroll to About section"><span>Scroll down</span><b>↓</b></a>
    </div>`;

  const image = hero.querySelector(".hero-image");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reducedMotion && image) {
    window.addEventListener("scroll", () => {
      const shift = Math.min(window.scrollY * 0.035, 28);
      image.style.setProperty("--hero-scroll", `${shift}px`);
    }, { passive: true });
    hero.addEventListener("pointermove", (event) => {
      if (window.innerWidth < 900) return;
      const box = hero.getBoundingClientRect();
      const x = ((event.clientX - box.left) / box.width - .5) * 7;
      const y = ((event.clientY - box.top) / box.height - .5) * 5;
      image.style.setProperty("--hero-x", `${x}px`);
      image.style.setProperty("--hero-y", `${y}px`);
    });
    hero.addEventListener("pointerleave", () => { image.style.setProperty("--hero-x", "0px"); image.style.setProperty("--hero-y", "0px"); });
  }
}

// Corrected About composition: compact, aligned, and independent of hero media.
if (about) {
  about.classList.remove("is-visible");
  about.innerHTML = `
    <div class="about-fixed-layout">
      <aside class="about-fixed-visual">
        <p class="about-fixed-label">Digital Marketing / 01</p>
        <div class="about-type-wrap"><span class="about-circle-line" aria-hidden="true"></span><h2>Digital<br><i>Marketer.</i></h2></div>
        <p class="about-fixed-note">Performance-led thinking, built for digital growth.</p>
      </aside>
      <div class="about-fixed-content">
        <section class="about-fixed-block about-fixed-intro"><p class="about-fixed-title">About</p><p>I’m Dhiraj Kumar Patel, a digital marketer with a strong interest in performance-driven marketing and digital growth. I’m currently pursuing my BBA while continuously developing practical skills in the digital marketing field.</p></section>
        <section class="about-fixed-block"><p class="about-fixed-title">Expertise</p><p>My core skills include Meta Ads, Google Ads, SEO, Content Marketing, Analytics, Canva, Google Tag Manager (GTM), and Google Analytics 4 (GA4). I also leverage AI tools to simplify workflows, automate repetitive tasks, improve productivity, and support data-driven decision-making.</p></section>
        <section class="about-fixed-block about-fixed-focus"><p class="about-fixed-title">Focus areas</p><div><span><b>01</b> Audience Targeting</span><span><b>02</b> Creative Testing</span><span><b>03</b> Pixel Tracking</span></div><p class="about-fixed-detail">I’m particularly interested in audience targeting, creative testing, and pixel tracking, where strategy, experimentation, and data come together to improve marketing performance.</p></section>
        <section class="about-fixed-block about-fixed-practice"><p>Currently, I’m strengthening my skills through hands-on practice and self-driven projects, building a practical understanding of how digital campaigns are planned, executed, tracked, and optimized.</p></section>
        <section class="about-fixed-learning"><span>Currently learning</span><strong>Currently Learning <b>·</b> Building <b>·</b> Testing <b>·</b> Improving</strong></section>
        <section class="about-fixed-block about-fixed-skills"><p class="about-fixed-title">Core skills</p><div class="about-fixed-tags"><span>Meta Ads</span><span>Google Ads</span><span>SEO</span><span>Content Marketing</span><span>Analytics</span><span>Canva</span><span>GTM</span><span>GA4</span><span>AI &amp; Automation</span></div></section>
        <section class="about-fixed-block about-fixed-opportunities"><p class="about-fixed-title">Opportunities</p><p>I’m open to opportunities in digital marketing, performance marketing, internships, freelance projects, and client work, where I can apply my skills, learn from real-world challenges, and contribute to measurable business growth.</p><p class="about-fixed-cta">Open to internships, freelance projects, collaborations &amp; digital marketing opportunities.</p></section>
      </div>
    </div>`;
  const fixedAboutObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("about-revealed"); observer.unobserve(entry.target); } });
  }, { threshold: .08 });
  fixedAboutObserver.observe(about);
}

// Credentials: preserve the original certificate images while adding presentation and lightbox behavior.
const credentials = document.querySelector("#credentials");
if (credentials) {
  const credentialsHeading = credentials.querySelector("h2");
  if (credentialsHeading) credentialsHeading.innerHTML = "<span>Always learning.</span><span>Always <i>leveling up.</i></span>";
  credentials.insertAdjacentHTML("afterbegin", "<div class=\"credentials-decoration credentials-decoration-one\" aria-hidden=\"true\"></div><div class=\"credentials-decoration credentials-decoration-two\" aria-hidden=\"true\"></div><p class=\"credentials-status\"><b></b> Verified credentials</p>");

  const certificates = [...credentials.querySelectorAll(".certificate")];
  certificates.forEach((certificate, index) => {
    certificate.classList.add("credential-card", `credential-card-${index + 1}`);
    certificate.insertAdjacentHTML("beforeend", `<span class=\"credential-view\">View credential <b>→</b></span><span class=\"credential-number\">0${index + 1}</span>`);
    certificate.addEventListener("click", (event) => {
      event.preventDefault();
      const image = certificate.querySelector("img");
      if (!image) return;
      const lightbox = document.querySelector(".credential-lightbox");
      lightbox.querySelector("img").src = image.src;
      lightbox.querySelector("img").alt = image.alt;
      lightbox.classList.add("is-open");
      document.body.classList.add("credential-modal-open");
      lightbox.querySelector("button").focus();
    });
  });

  document.body.insertAdjacentHTML("beforeend", "<div class=\"credential-lightbox\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Certificate preview\"><button type=\"button\" aria-label=\"Close certificate preview\">×</button><img src=\"\" alt=\"\"></div>");
  const lightbox = document.querySelector(".credential-lightbox");
  const closeCredentialLightbox = () => { lightbox.classList.remove("is-open"); document.body.classList.remove("credential-modal-open"); };
  lightbox.querySelector("button").addEventListener("click", closeCredentialLightbox);
  lightbox.addEventListener("click", (event) => { if (event.target === lightbox) closeCredentialLightbox(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && lightbox.classList.contains("is-open")) closeCredentialLightbox(); });

  const credentialObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("credentials-revealed"); observer.unobserve(entry.target); } });
  }, { threshold: .12 });
  credentialObserver.observe(credentials);
}
