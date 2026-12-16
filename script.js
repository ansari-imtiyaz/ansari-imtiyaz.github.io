/* =====================================================================
   EDIT YOUR CONTENT HERE – the page builds itself from these lists.
   Images go in:  images/projects/   and   images/certificates/
   ===================================================================== */

const GITHUB = "https://github.com/ansari-imtiyaz";

/* ---------- PROJECTS ----------
   github: replace with the repo link of each project
   images: file names inside images/projects/                        */
const projects = [
  {
    title: "Real-Time Traffic Monitoring",
    tags: ["Data Streaming", "Python", "Visualisation"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/real-time-traffic-monitoring",
    images: ["traffic-1.png", "traffic-2.png"]
  },
  {
    title: "Fleet Revenue and Capacity Controlling",
    tags: ["Analytics", "Controlling", "Dashboard"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/fleet-revenue-capacity-controlling",
    images: ["fleet-1.png"]
  },
  {
    title: "Market Attention & Bitcoin Price Modelling",
    tags: ["Time Series", "Modelling", "Python"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/bitcoin-price-modelling",
    images: ["bitcoin-1.png"]
  },
  {
    title: "Human Centric AI",
    tags: ["AI", "Machine Learning"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/human-centric-ai",
    images: ["hcai-1.png"]
  },
  {
    title: "Life Cycle of Inventory Management",
    tags: ["Inventory", "SQL", "Analysis"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/inventory-life-cycle",
    images: ["inventory-1.png"]
  },
  {
    title: "Hormuz Trade Analytics",
    tags: ["Trade Data", "Analytics", "Visualisation"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/hormuz-trade-analytics",
    images: ["hormuz-1.png"]
  },
  {
    title: "Churn Prediction",
    tags: ["Machine Learning", "Classification", "Scikit-Learn"],
    description: "Describe the goal, your approach, the tools you used and the result.",
    github: GITHUB + "/churn-prediction",
    images: ["churn-1.png"]
  }
];

/* ---------- SKILLS ----------
   icon = slug from https://simpleicons.org  (logo loads automatically)
   Want your own picture? Put it in images/skills/ and use  img: "name.png" */
const skills = {
  "Programming & Analysis": [
    { name: "Python", icon: "python" }, { name: "R", icon: "r" },
    { name: "SQL", icon: "postgresql" }, { name: "Julia", icon: "julia" },
    { name: "NumPy", icon: "numpy" }, { name: "Pandas", icon: "pandas" },
    { name: "SciPy", icon: "scipy" }, { name: "Matplotlib", icon: "plotly" },
    { name: "Seaborn", icon: "python" }, { name: "Scikit-Learn", icon: "scikitlearn" },
    { name: "Statsmodels", icon: "python" }
  ],
  "Machine & Deep Learning": [
    { name: "TensorFlow", icon: "tensorflow" }, { name: "PyTorch", icon: "pytorch" },
    { name: "Predictive Analytics", icon: "databricks" }, { name: "Optimization", icon: "wolframmathematica" }
  ],
  "Databases & Cloud": [
    { name: "PostgreSQL", icon: "postgresql" }, { name: "NoSQL", icon: "mongodb" },
    { name: "AWS", icon: "amazonwebservices" }, { name: "Docker", icon: "docker" }
  ],
  "Tools & BI": [
    { name: "Git", icon: "git" }, { name: "GitHub", icon: "github" },
    { name: "Jupyter", icon: "jupyter" }, { name: "VS Code", icon: "visualstudiocode" },
    { name: "Power BI", icon: "powerbi" }, { name: "Tableau", icon: "tableau" },
    { name: "Excel", icon: "microsoftexcel" }, { name: "Word", icon: "microsoftword" },
    { name: "PowerPoint", icon: "microsoftpowerpoint" }
  ],
  "Soft Skills": [
    { name: "Communication", icon: "googlemeet" }, { name: "Teamwork", icon: "microsoftteams" },
    { name: "Problem Solving", icon: "leetcode" }, { name: "Time Management", icon: "todoist" }
  ]
};

/* ---------- CERTIFICATES ----------
   link: URL of the certificate
   image: file name inside images/certificates/                      */
const certificates = {
  "Data Analysis": [
    { title: "IBM Data Analyst Professional Certificate", issuer: "IBM", description: "Describe what you learned: data cleaning, analysis, visualisation, SQL, Python.", link: "", image: "ibm-data-analyst.png" },
    { title: "Microsoft Power BI Analyst Professional Certificate", issuer: "Microsoft", description: "Describe what you learned.", link: "", image: "power-bi-analyst.png" },
    { title: "Data Analysis and Visualization Foundations", issuer: "", description: "Describe what you learned.", link: "", image: "da-viz-foundations.png" },
    { title: "Data Visualization with Tableau", issuer: "", description: "Describe what you learned.", link: "", image: "tableau.png" },
    { title: "Advanced Tableau", issuer: "", description: "Describe what you learned.", link: "", image: "advanced-tableau.png" },
    { title: "Google Advanced Data Analyst", issuer: "Google", description: "Describe what you learned.", link: "", image: "google-advanced-da.png" },
    { title: "IBM Business Analyst", issuer: "IBM", description: "Describe what you learned.", link: "", image: "ibm-business-analyst.png" },
    { title: "Qlik Sense for Business Intelligence", issuer: "Qlik", description: "Describe what you learned.", link: "", image: "qlik-sense.png" }
  ],
  "Data Science": [
    { title: "IBM Generative AI Engineering", issuer: "IBM", description: "Describe what you learned.", link: "", image: "ibm-genai-engineering.png" },
    { title: "IBM Relational Database Administrator with GenAI", issuer: "IBM", description: "Describe what you learned.", link: "", image: "ibm-rdba.png" }
  ]
};

/* =====================================================================
   Code below builds the page – you normally don't need to touch it
   ===================================================================== */

const $ = (s, r = document) => r.querySelector(s);
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; };

/* Image; if the file is missing, a placeholder box shows where to put it */
function img(src, cls, alt) {
  const i = new Image();
  i.src = src; i.alt = alt || ""; i.loading = "lazy";
  if (cls) i.className = cls;
  i.onerror = () => {
    const ph = el("div", "img-ph " + (cls || ""), "🖼️ Image placeholder<br><small>" + src + "</small>");
    i.replaceWith(ph);
  };
  return i;
}

function accordionItem(title, buildBody) {
  const item = el("div", "item");
  const head = el("button", "item-head", `<span>${title}</span><span class="arrow">▾</span>`);
  const body = el("div", "item-body");
  buildBody(body);
  head.onclick = () => item.classList.toggle("open");
  item.append(head, body);
  return item;
}

/* Projects */
const projectList = $("#projectList");
projects.forEach(p => {
  projectList.append(accordionItem(p.title, body => {
    body.append(el("div", "tags", p.tags.map(t => `<span class="tag">${t}</span>`).join("")));
    body.append(el("p", "", p.description));
    const g = el("div", "gallery");
    p.images.forEach(f => g.append(img("images/projects/" + f, "", p.title)));
    body.append(g);
    const a = el("a", "link-btn", "View on GitHub ↗");
    a.href = p.github; a.target = "_blank"; a.rel = "noopener";
    body.append(a);
  }));
});

/* Skills */
const skillGroups = $("#skillGroups");
Object.entries(skills).forEach(([group, list]) => {
  const wrap = el("div", "skill-group");
  wrap.append(el("h2", "", group));
  const grid = el("div", "skill-grid");
  list.forEach(s => {
    const card = el("div", "skill");
    const src = s.img ? "images/skills/" + s.img : `https://cdn.simpleicons.org/${s.icon}`;
    const i = new Image(); i.src = src; i.alt = s.name; i.loading = "lazy";
    i.onerror = () => { const f = el("div", "fallback", s.name[0]); i.replaceWith(f); };
    card.append(i, document.createTextNode(s.name));
    grid.append(card);
  });
  wrap.append(grid);
  skillGroups.append(wrap);
});

/* Certificates: category -> list of certificate headings -> details */
const certGroups = $("#certGroups");
Object.entries(certificates).forEach(([cat, list], n) => {
  certGroups.append(el("h2", "cat-title", `<mark class="${["blue","peach","mint","pink"][n % 4]}">${cat}</mark>`));
  const acc = el("div", "accordion");
  list.forEach(c => {
    acc.append(accordionItem(c.title, body => {
      if (c.issuer) body.append(el("p", "org", "Issued by <mark class='blue'>" + c.issuer + "</mark>"));
      body.append(el("p", "", c.description));
      const a = el("a", "link-btn", "View certificate ↗");
      a.href = c.link || "#"; a.target = "_blank"; a.rel = "noopener";
      if (!c.link) a.classList.add("todo");
      body.append(a);
      body.append(img("images/certificates/" + c.image, "cert-img", c.title));
    }));
  });
  certGroups.append(acc);
});

/* ---------- Section switching (sidebar) ---------- */
const links = document.querySelectorAll("#nav a");
const panels = document.querySelectorAll(".panel");
const sidebar = $("#sidebar");

function show(id) {
  if (!document.getElementById(id)) id = "about";
  panels.forEach(p => p.classList.toggle("active", p.id === id));
  links.forEach(a => a.classList.toggle("active", a.dataset.section === id));
  sidebar.classList.remove("open");
  window.scrollTo({ top: 0 });
}
links.forEach(a => a.addEventListener("click", e => { e.preventDefault(); history.replaceState(null, "", "#" + a.dataset.section); show(a.dataset.section); }));
document.querySelectorAll("[data-go]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); history.replaceState(null, "", "#" + a.dataset.go); show(a.dataset.go); }));
$("#menuBtn").onclick = () => sidebar.classList.toggle("open");
show(location.hash.slice(1) || "about");
