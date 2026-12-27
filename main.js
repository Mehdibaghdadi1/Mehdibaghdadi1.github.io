(function () {
  "use strict";

  var FR = {
    "skip": "Aller au contenu",
    "nav.about": "À propos", "nav.experience": "Expérience", "nav.projects": "Projets",
    "nav.skills": "Compétences", "nav.education": "Formation", "nav.contact": "Contact",
    "hero.status": "Disponible de mai à août 2027 · Mobilité internationale",
    "hero.hi": "Bonjour, je suis",
    "hero.lead": "Élève ingénieur en informatique à <strong>IMT Atlantique</strong> et développeur full-stack en alternance chez <strong>Covéa</strong>, l'un des principaux groupes d'assurance français. Je développe des applications web en Java &amp; Angular, et j'aide aujourd'hui les développeurs à gagner en efficacité grâce à l'IA générative.",
    "cta.cv": "Télécharger mon CV", "cta.contact": "Me contacter", "cta.cvShort": "CV (PDF)",
    "stat.xp": "an+ d'expérience en entreprise",
    "stat.prize": "Prix Atlanpole — Hacking Health 2026",
    "stat.toefl": "Anglais · TOEFL iBT 97",
    "stat.lang": "langues parlées",
    "about.title": "À propos",
    "about.p1": "Je suis élève ingénieur en informatique en alternance : je partage mon temps entre <strong>IMT Atlantique</strong>, grande école d'ingénieurs, et <strong>Covéa</strong>, où je développe depuis plus d'un an des applications internes pour l'assurance.",
    "about.p2": "J'aime transformer un besoin métier en logiciel fiable, de l'écran Angular jusqu'à la base de données. Aujourd'hui, je travaille sur <strong>l'IA au service du développement</strong> : déployer des assistants de code IA auprès des développeurs et automatiser les tests et la migration d'applications.",
    "about.p3": "En dehors du travail, j'adore les hackathons (mon équipe a remporté le <strong>Prix Atlanpole au Hacking Health Nantes 2026</strong>), le football et les concerts.",
    "about.lookTitle": "Ce que je recherche",
    "about.l1": "Un <strong>stage de 4 mois à l'étranger</strong>, de mai à août 2027",
    "about.l2": "Génie logiciel, full-stack, IA, data ou systèmes",
    "about.l3": "Une équipe où livrer de vraies fonctionnalités et apprendre vite",
    "about.l4": "Mobile à l'international, environnement anglophone bienvenu",
    "exp.title": "Expérience",
    "exp.d1": "Nov. 2026 — Aujourd'hui", "exp.d2": "Sept. 2025 — Oct. 2026",
    "exp.r1": "IA pour le développement logiciel — Apprenti ingénieur",
    "exp.r1b1": "Intégration d'assistants de code à base d'IA générative dans les IDE des développeurs pour les accompagner au quotidien.",
    "exp.r1b2": "Automatisation des tests logiciels et de la migration d'applications avec des outils d'IA, pour réduire l'effort manuel des développeurs.",
    "exp.r1b3": "Contribution à la structuration de la roadmap et du backlog du programme IA pour le développement et de la plateforme interne d'agents IA.",
    "exp.r2": "Développeur full-stack / Technicien systèmes d'information — Alternant",
    "exp.r2b1": "Développement d'applications web internes pour l'assurance, notamment des outils pour les intermédiaires et la gestion des contrats.",
    "exp.r2b2": "Réalisation de fonctionnalités front-end et back-end en Angular (TypeScript), Java et Hibernate sur PostgreSQL.",
    "exp.r2b3": "Participation au développement et à la mise en production d'une application métier interne, au sein d'une équipe Agile (Scrum).",
    "proj.title": "Projets &amp; distinctions",
    "proj.badge": "Prix Atlanpole",
    "proj.f.eyebrow": "Hackathon e-santé · 2026",
    "proj.f.title": "Dépistage bucco-dentaire assisté par IA pour les publics vulnérables",
    "proj.f.desc": "Co-développement, au sein d'une équipe pluridisciplinaire, d'une solution de dépistage dentaire pour les personnes à risque, notamment les personnes autistes. Notre projet a reçu le Prix Atlanpole au Hacking Health Nantes 2026.",
    "proj.p1.title": "Plateforme objets trouvés + covoiturage",
    "proj.p1.desc": "Conception d'une plateforme réunissant un service d'objets trouvés et du covoiturage pour la communauté de l'école.",
    "proj.p2.title": "Automatisation d'e-mails assistée par IA",
    "proj.p2.desc": "Contribution à un projet d'automatisation des e-mails assistée par IA pour l'équipe de direction de l'école.",
    "skills.title": "Compétences",
    "skills.prog": "Programmation", "skills.web": "Web &amp; Full-Stack", "skills.back": "Back-end &amp; bases de données",
    "skills.ai": "IA &amp; automatisation", "skills.mobile": "Mobile", "skills.tools": "Outils &amp; méthodes",
    "skills.legend": "= niveau avancé",
    "edu.title": "Formation",
    "edu.d1": "Sept. 2025 — 2028 (prévu)", "edu.d2": "Sept. 2023 — Juin 2025",
    "edu.t1": "Diplôme d'ingénieur en informatique — niveau Master",
    "edu.p1": "Deuxième année du cycle ingénieur (Bac+4), en alternance.",
    "edu.c1": "Cours : algorithmique, développement web, mathématiques discrètes, algèbre, probabilités &amp; statistiques.",
    "edu.t2": "Classes préparatoires aux grandes écoles (CPGE MPI*)",
    "edu.p2": "Programme sélectif de deux ans en mathématiques, physique et informatique (120 ECTS), préparant aux concours des grandes écoles d'ingénieurs.",
    "lang.title": "Langues", "lang.fr": "Français", "lang.en": "Anglais", "lang.ar": "Arabe", "lang.es": "Espagnol",
    "lang.native": "Langue maternelle", "lang.fluent": "Courant", "lang.beginner": "Débutant",
    "int.title": "Centres d'intérêt", "int.foot": "Football — pratique et tactique",
    "int.music": "Musique live et concerts", "int.hack": "Hackathons",
    "contact.title": "Travaillons ensemble",
    "contact.lead": "Vous cherchez un stagiaire motivé pour l'été 2027 ? Je serais ravi d'échanger sur votre équipe et vos projets.",
    "contact.mail": "M'écrire",
    "footer": "Fait main en HTML, CSS &amp; JavaScript"
  };

  var ROLES = {
    en: ["Software Engineering Intern", "Full-Stack Developer", "Java & Angular Developer", "AI for Software Development"],
    fr: ["Stagiaire ingénieur logiciel", "Développeur full-stack", "Développeur Java & Angular", "IA pour le développement"]
  };

  var root = document.documentElement;
  var nodes = document.querySelectorAll("[data-i18n]");
  var EN = {};
  nodes.forEach(function (n) { EN[n.getAttribute("data-i18n")] = n.innerHTML; });

  var lang = localStorage.getItem("lang") ||
    ((navigator.language || "").toLowerCase().indexOf("fr") === 0 ? "fr" : "en");
  var langBtn = document.getElementById("langBtn");

  function applyLang(l) {
    lang = l;
    var dict = l === "fr" ? FR : EN;
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      if (dict[k] !== undefined) n.innerHTML = dict[k];
    });
    root.setAttribute("lang", l);
    langBtn.textContent = l === "fr" ? "EN" : "FR";
    langBtn.setAttribute("aria-label", l === "fr" ? "Switch to English" : "Passer en français");
    localStorage.setItem("lang", l);
    roleIdx = 0; charIdx = 0; deleting = false;
  }
  langBtn.addEventListener("click", function () { applyLang(lang === "fr" ? "en" : "fr"); });

  // Typing effect
  var typed = document.getElementById("typed");
  var roleIdx = 0, charIdx = 0, deleting = false;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function tick() {
    var list = ROLES[lang];
    var word = list[roleIdx % list.length];
    if (reduce) { typed.textContent = list[0]; return; }
    if (!deleting) {
      charIdx++;
      typed.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) { deleting = true; return setTimeout(tick, 1800); }
    } else {
      charIdx--;
      typed.textContent = word.slice(0, charIdx);
      if (charIdx === 0) { deleting = false; roleIdx++; }
    }
    setTimeout(tick, deleting ? 35 : 70);
  }

  // Theme
  document.getElementById("themeBtn").addEventListener("click", function () {
    var t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
  });

  // Mobile menu
  var menuBtn = document.getElementById("menuBtn");
  var navLinks = document.getElementById("navLinks");
  menuBtn.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });
  navLinks.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // Sticky nav border
  var nav = document.querySelector(".nav");
  window.addEventListener("scroll", function () { nav.classList.toggle("scrolled", window.scrollY > 10); }, { passive: true });

  // Reveal on scroll
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("visible"); });
  }

  // Active nav link
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-links a"));
  var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id); });
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { if (s) so.observe(s); });
  }

  // Email assembled at runtime to limit spam bots
  var user = "elmahdibaghdadi", domain = "gmail.com";
  document.getElementById("mailBtn").addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "mailto:" + user + "@" + domain + "?subject=" + encodeURIComponent("Internship opportunity — 2027");
  });

  document.getElementById("year").textContent = new Date().getFullYear();

  if (lang !== "en") applyLang(lang); else langBtn.setAttribute("aria-label", "Passer en français");
  tick();
})();
