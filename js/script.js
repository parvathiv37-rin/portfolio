/* =====================================================
   PARVATHI V PORTFOLIO - script.js
   PART 1 is the DATA you edit. PART 2 is the code that
   shows it on the page. You rarely need to touch PART 2.
   ===================================================== */

/* ---------- PART 1: YOUR DATA ---------- */

// Skills: ["name", level 0-100]. Delete any you have not learned.
const defaultSkills = {
  "Programming Languages": [["C", 40], ["Python", 35], ["Java", 25], ["JavaScript", 30]],
  "Web Development": [["HTML", 55], ["CSS", 45], ["JavaScript (web)", 30]],
  "CS Fundamentals": [["Data Structures and Algorithms", 20], ["Object-Oriented Programming", 25], ["Database Management Systems", 20], ["Computer Networks", 15], ["Operating Systems", 15]],
  "Tools and Platforms": [["Git and GitHub", 25], ["VS Code", 60], ["MySQL", 20], ["Linux basics", 15]]
};

// Achievements. "sample: true" shows a Sample tag. Remove it once the entry is real.
// "image" = path to your proof picture (e.g. "images/hackerrank.png"). "link" = proof URL.
const achievements = [
  { category: "Academic", title: "Semester result or academic award", desc: "Describe your result, topper rank or department recognition here.", date: "Academic Year 2026-27", image: "", link: "", sample: true },
  { category: "Programming", title: "HackerRank problems solved", desc: "Mention how many problems or badges you earned on HackerRank.", date: "2026", image: "", link: "https://www.hackerrank.com/", sample: true },
  { category: "Project", title: "Built my personal portfolio website", desc: "Designed and coded this site using HTML, CSS and JavaScript.", date: "Dec 2026", image: "", link: "", sample: false },
  { category: "Technical Event", title: "Hackathon, workshop or paper presentation", desc: "Write the event name, your role and what you learned.", date: "Month Year", image: "", link: "", sample: true },
  { category: "Learning", title: "Online course or NPTEL completion", desc: "Add the course name, platform and your score or grade.", date: "Month Year", image: "", link: "", sample: true },
  { category: "Leadership", title: "Volunteering or peer-learning session", desc: "Describe how you helped organise or teach at a college event.", date: "Month Year", image: "", link: "", sample: true }
];

const projects = [
  { icon: "🌐", title: "Personal Portfolio Website", desc: "A responsive site that presents my skills, projects and achievements.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { icon: "🧮", title: "Simple Calculator", desc: "A calculator that handles basic arithmetic in the browser.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
  { icon: "🗂️", title: "Student Record Management System", desc: "Add, search, update and delete student records from a menu.", tech: ["Python"], github: "#", demo: "#" },
  { icon: "✅", title: "To-Do List Application", desc: "Add, complete and delete daily tasks.", tech: ["JavaScript"], github: "#", demo: "#" },
  { icon: "📚", title: "Library Management System", desc: "Track books and members using a database.", tech: ["Python", "MySQL"], github: "#", demo: "#" },
  { icon: "🔢", title: "Number Guessing Game", desc: "Guess the secret number with higher/lower hints.", tech: ["Python"], github: "#", demo: "#" },
  { icon: "❌", title: "Tic-Tac-Toe Game", desc: "Two-player game with win and draw detection.", tech: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" }
];

// Certificates. Add "image" to show a real picture in the preview window.
const certificates = [
  { title: "Programming Fundamentals Certificate", org: "Issuing organisation", date: "Month Year", image: "", link: "" },
  { title: "Python Certification", org: "Issuing organisation", date: "Month Year", image: "", link: "" },
  { title: "Web Development Certificate", org: "Issuing organisation", date: "Month Year", image: "", link: "" },
  { title: "Database Certificate", org: "Issuing organisation", date: "Month Year", image: "", link: "" },
  { title: "Technical Workshop Certificate", org: "Issuing organisation", date: "Month Year", image: "", link: "" },
  { title: "Online Course Completion", org: "Issuing organisation", date: "Month Year", image: "", link: "" }
];

// Workshops and activities (timeline). Newest first.
const activities = [
  { date: "Month Year", title: "College workshop", desc: "Add the topic and what you learned." },
  { date: "Month Year", title: "Technical seminar", desc: "Add the speaker or topic." },
  { date: "Month Year", title: "Hackathon or coding bootcamp", desc: "Add your team, idea or result." },
  { date: "Month Year", title: "Department activity or tech fest", desc: "Add your role." },
  { date: "Month Year", title: "Volunteering or peer-learning session", desc: "Add what you helped with." }
].map(a => ({ ...a, sample: true }));

const typingWords = ["Learning to code", "Building projects", "Solving problems", "Exploring computer science"];

/* ---------- PART 2: THE CODE ---------- */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
// Make text safe before putting it in HTML
const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sampleTag = s => (s ? '<span class="sample">Sample</span>' : "");

// Small message at the bottom of the screen
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2600);
}

// Buttons whose link is still "#" show a helpful hint instead of jumping
document.addEventListener("click", e => {
  const a = e.target.closest('a[href="#"]');
  if (a) { e.preventDefault(); toast("Add your real link in js/script.js"); }
});

/* --- Skills (saved in the browser so removals are remembered) --- */
let skills;
try { skills = JSON.parse(localStorage.getItem("skills")) || structuredClone(defaultSkills); }
catch (e) { skills = structuredClone(defaultSkills); }
const saveSkills = () => { try { localStorage.setItem("skills", JSON.stringify(skills)); } catch (e) {} };

function renderSkills() {
  $("#skillsGrid").innerHTML = Object.entries(skills).map(([group, list]) => `
    <div class="card skill-group"><h3>${esc(group)}</h3>
    ${list.map(([name, lvl], i) => `
      <div class="skill"><div class="skill-top"><span>${esc(name)}</span>
        <span>${lvl}%<button data-group="${esc(group)}" data-i="${i}" aria-label="Remove ${esc(name)}">✕</button></span></div>
        <div class="bar"><i style="width:${lvl}%"></i></div></div>`).join("") || "<p>No skills here yet.</p>"}
    </div>`).join("");
  $("#skillGroup").innerHTML = Object.keys(skills).map(g => `<option>${esc(g)}</option>`).join("");
}
$("#skillsGrid").addEventListener("click", e => {
  const b = e.target.closest("button[data-group]");
  if (!b) return;
  skills[b.dataset.group].splice(b.dataset.i, 1);
  saveSkills(); renderSkills();
});
$("#skillForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = $("#skillName").value.trim();
  if (!name) return;
  skills[$("#skillGroup").value].push([name, Number($("#skillLevel").value)]);
  $("#skillName").value = "";
  saveSkills(); renderSkills();
});

/* --- Achievements with category filter --- */
function renderAchievements(filter = "All") {
  const cats = ["All", ...new Set(achievements.map(a => a.category))];
  $("#achFilters").innerHTML = cats.map(c => `<button class="${c === filter ? "on" : ""}" data-cat="${c}">${c}</button>`).join("");
  $("#achGrid").innerHTML = achievements.filter(a => filter === "All" || a.category === filter).map(a => `
    <article class="card">
      <span class="badge">${esc(a.category)}</span>${sampleTag(a.sample)}
      <h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p>
      <span class="meta">📅 ${esc(a.date)}</span>
      <div class="proof">${a.image ? `<img src="${esc(a.image)}" alt="Proof for ${esc(a.title)}" style="max-width:100%">` : "Certificate or proof image goes here"}</div>
      ${a.link ? `<a class="btn ghost small" href="${esc(a.link)}" target="_blank" rel="noopener">View link</a>` : ""}
    </article>`).join("");
}
$("#achFilters").addEventListener("click", e => { if (e.target.dataset.cat) renderAchievements(e.target.dataset.cat); });

/* --- Projects --- */
$("#projectGrid").innerHTML = projects.map(p => `
  <article class="card"><div class="preview" role="img" aria-label="${esc(p.title)} preview placeholder">${p.icon}</div>
    <h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
    <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="card-links"><a class="btn ghost small" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>
    <a class="btn primary small" href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a></div>
  </article>`).join("");

/* --- Certificates + preview window --- */
$("#certGrid").innerHTML = certificates.map((c, i) => `
  <article class="card"><span class="badge">Sample</span>
    <h3>${esc(c.title)}</h3><p>${esc(c.org)}<br><span class="meta">📅 ${esc(c.date)}</span></p>
    <button class="btn primary small" data-cert="${i}">View Certificate</button></article>`).join("");
$("#certGrid").addEventListener("click", e => {
  const b = e.target.closest("[data-cert]");
  if (!b) return;
  const c = certificates[b.dataset.cert];
  $("#modalBody").innerHTML = `<h3>${esc(c.title)}</h3><p>${esc(c.org)} | ${esc(c.date)}</p>` +
    (c.image ? `<img src="${esc(c.image)}" alt="${esc(c.title)} certificate">` : '<div class="proof">Add your certificate image path in js/script.js</div>') +
    (c.link ? `<p><a href="${esc(c.link)}" target="_blank" rel="noopener">Verify online</a></p>` : "");
  $("#modal").classList.add("open");
});
const closeModal = () => $("#modal").classList.remove("open");
$("#modalClose").onclick = closeModal;
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

/* --- Activities timeline --- */
$("#activityTimeline").innerHTML = activities.map(a => `
  <div class="tl-item"><span class="date">${esc(a.date)}</span>${sampleTag(a.sample)}
  <h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p></div>`).join("");

/* --- Navigation: hamburger, active link, back-to-top --- */
$("#menuBtn").onclick = () => {
  const open = $("#navMenu").classList.toggle("open");
  $("#menuBtn").setAttribute("aria-expanded", open);
};
$$("#navMenu a").forEach(a => a.addEventListener("click", () => $("#navMenu").classList.remove("open")));
$("#topBtn").onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

window.addEventListener("scroll", () => {
  $("#topBtn").classList.toggle("show", window.scrollY > 500);
  let current = "home";
  $$("main section").forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  $$("#navMenu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
});

/* --- Dark / light mode --- */
function setTheme(mode) {
  document.documentElement.dataset.theme = mode;
  $("#themeBtn").textContent = mode === "dark" ? "🌙" : "🌸";
  try { localStorage.setItem("theme", mode); } catch (e) {}
}
let saved = "light";
try { saved = localStorage.getItem("theme") || "light"; } catch (e) {}
setTheme(saved);
$("#themeBtn").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

/* --- Scroll reveal --- */
const observer = new IntersectionObserver(items => items.forEach(i => {
  if (i.isIntersecting) { i.target.classList.add("show"); observer.unobserve(i.target); }
}), { threshold: 0.05 });
$$(".reveal").forEach(el => observer.observe(el));

/* --- Typing animation --- */
let w = 0, ch = 0, deleting = false;
function type() {
  const word = typingWords[w];
  ch += deleting ? -1 : 1;
  $("#typed").textContent = word.slice(0, ch);
  let delay = deleting ? 50 : 100;
  if (!deleting && ch === word.length) { deleting = true; delay = 1400; }
  else if (deleting && ch === 0) { deleting = false; w = (w + 1) % typingWords.length; delay = 400; }
  setTimeout(type, delay);
}

/* --- Contact form validation (no server: opens your email app) --- */
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const fields = [
    ["#cName", v => v.length >= 2, "Enter your name (at least 2 letters)."],
    ["#cEmail", v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Enter a valid email, like name@example.com."],
    ["#cSubject", v => v.length >= 3, "Enter a subject."],
    ["#cMsg", v => v.length >= 10, "Write a message of at least 10 characters."]
  ];
  let ok = true;
  fields.forEach(([sel, test, msg]) => {
    const input = $(sel), value = input.value.trim(), good = test(value);
    input.closest("label").nextElementSibling.textContent = good ? "" : msg;
    if (!good) ok = false;
  });
  if (!ok) { $("#formStatus").textContent = ""; return; }
  const body = `${$("#cMsg").value.trim()}\n\nFrom: ${$("#cName").value.trim()} (${$("#cEmail").value.trim()})`;
  $("#formStatus").textContent = "Opening your email app. This site has no server, so nothing is sent automatically.";
  // EDIT: use your real email address below
  location.href = `mailto:your.email@example.com?subject=${encodeURIComponent($("#cSubject").value.trim())}&body=${encodeURIComponent(body)}`;
});

/* --- Start everything --- */
renderSkills();
renderAchievements();
$("#year").textContent = new Date().getFullYear();
type();
