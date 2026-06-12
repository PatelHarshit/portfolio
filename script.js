const out  = document.getElementById('output');
const inp  = document.getElementById('cmd');
const hist = [];
let hIdx   = -1;

/* ════════════════════════════════
   DATA
════════════════════════════════ */
const DATA = {

help: `<span class="g">available commands</span>
<span class="dim">──────────────────────────────────</span>
  <span class="y">whoami</span>          who is Harshit?
  <span class="y">skills</span>          tech stack & proficiency bars
  <span class="y">projects</span>        featured work
  <span class="y">open &lt;name&gt;</span>     deep-dive a project
  <span class="y">experience</span>      internship & roles
  <span class="y">education</span>       academic background
  <span class="y">certifications</span>  AWS · NVIDIA AI certs
  <span class="y">contact</span>         reach out
  <span class="y">hire</span>            you know what this does
  <span class="y">clear</span>           clear terminal
  <span class="y">ls</span>              list sections
  <span class="y">easter</span>          <span class="dim">??</span>`,

whoami: `<span class="b">Patel Harshit</span>  <span class="dim">─ CS undergrad building at the edge of AI × full-stack</span>

  <span class="y">Degree</span>    B.Tech CS — SR University, Warangal
  <span class="y">Grad</span>      Expected May 2027
  <span class="y">Location</span>  Hyderabad, Telangana
  <span class="y">Status</span>    <span class="g">Open to internships & collaborations</span>

  Deployed predictive analytics pipelines on 500K+ record datasets.
  Shipped full-stack AI tools with Flask, JS, and cloud platforms.
  AWS Certified · NVIDIA AI Certified · CCNA · Cybersecurity.
  MERN Stack · Full-Stack · AI/ML.`,

skills: `<span class="m">languages</span>
  <span class="g">██████████</span>  Python          <span class="dim">expert</span>
  <span class="g">████████░░</span>  JavaScript      <span class="dim">advanced</span>
  <span class="g">███████░░░</span>  Java            <span class="dim">proficient</span>
  <span class="g">███████░░░</span>  SQL             <span class="dim">proficient</span>
  <span class="g">█████░░░░░</span>  C#              <span class="dim">familiar</span>

<span class="m">web & frameworks (MERN Stack)</span>
  <span class="b">MongoDB</span>  <span class="b">Express.js</span>  <span class="b">React</span>  <span class="b">Node.js</span>
  <span class="b">Flask</span>  <span class="b">HTML/CSS</span>  <span class="b">Streamlit</span>

<span class="m">data & analytics</span>
  <span class="b">Pandas</span>  <span class="b">NumPy</span>  <span class="b">Scikit-learn</span>  <span class="b">Matplotlib</span>
  <span class="b">Power BI</span>  <span class="b">Tableau</span>
  Predictive Analytics · ML Pipelines

<span class="m">cloud & big data</span>
  <span class="b">AWS</span> (Certified)  <span class="b">Azure</span>  <span class="b">PySpark</span>
  <span class="b">Hadoop</span>  <span class="b">Hive</span>  <span class="b">Git</span>

<span class="m">other</span>
  CCNA · Cybersecurity · DSA · Operating Systems · Agile`,

projects: `<span class="b">[1] CodeGenie</span>  <span class="dim">AI Coding Assistant · Mar 2026</span>
  Stack   Flask · HTML/CSS/JS · Pollinations AI API
  Team    Harshit · N. Rahul · B. Vikhyath
  <span class="y">→ open codegenie</span>

<span class="b">[2] Online Patient OP Management System</span>  <span class="dim">Mar 2026</span>
  Stack   Flask · HTML · CSS · SQL
  About   Automated appointment booking & patient records
  <span class="y">→ open patientop</span>

<span class="b">[3] MediSync</span>  <span class="dim">Hospital Management · Aug 2024</span>
  Stack   Full-stack · SQL · Role-based Access Control
  About   Optimized SQL queries improved efficiency by 40%
  <span class="y">→ open medisync</span>`,

experience: `<span class="b">AIML Intern — AICTE Eduskills</span>
  Deployed end-to-end predictive analytics pipelines
  (data ingestion → model evaluation) in production.
  Preprocessed 500K+ record datasets in Python;
  improved model accuracy by 15%.
  Reduced training time by 30% via feature engineering
  and hyperparameter tuning (GridSearchCV, RandomizedSearchCV).

<span class="b">Developer & Team Lead — CodeGenie</span>  <span class="dim">Mar 2026</span>
  Designed full-stack architecture from scratch.
  Led a 3-person team to deliver working product + docs.
  Integrated Pollinations AI API for real-time code generation.`,

education: `<span class="b">B.Tech Computer Science</span>
  University      SR University, Warangal
  Specialization  AI/ML
  Expected        May 2027

<span class="b">Intermediate — MPC</span>
  College   Narayana IIT Academy, Pati
  Passed    2023

<span class="dim">coursework</span>
  Algorithms & DS · OS · DBMS · Networks
  Distributed Computing · Security
  Full-Stack Dev · CI/CD · AI/ML core`,

contact: `<span class="g">let's build something together</span>
<span class="dim">──────────────────────────────────</span>
  <span class="b">Email</span>     <a href="mailto:harshitpatel08411@gmail.com" style="color:#58b0ff;text-decoration:none;">harshitpatel08411@gmail.com</a>
  <span class="b">Phone</span>     <a href="tel:+919390801879" style="color:#58b0ff;text-decoration:none;">+91 93908 01879</a>
  <span class="b">GitHub</span>    <a href="https://github.com/PatelHarshit" target="_blank" style="color:#58b0ff;text-decoration:none;">github.com/PatelHarshit</a>
  <span class="b">LinkedIn</span>  <a href="https://www.linkedin.com/in/harshit-patel-6172932a5/" target="_blank" style="color:#58b0ff;text-decoration:none;">linkedin.com/in/harshit-patel-6172932a5</a>
  <span class="b">Location</span>  Hyderabad, Telangana

  <span class="dim">open to:</span>
  <span class="g">✓</span> SWE / AI-ML internships
  <span class="g">✓</span> Research collaborations
  <span class="g">✓</span> Open source projects`,

certifications: `<span class="m">certifications</span>
<span class="dim">──────────────────────────────────</span>
  <span class="g">✓</span> <a href="https://www.credly.com/badges/473299cd-795a-433f-8698-d8b09134047b/public_url" target="_blank" style="color:#58b0ff;text-decoration:none;font-weight:500;">AWS Certified Cloud Practitioner</a>
      Amazon Web Services  ·  Mar 2026

  <span class="g">✓</span> <a href="https://learn.nvidia.com/certificates?id=Pr5me3n1QViIunQNlHWeUw#" target="_blank" style="color:#58b0ff;text-decoration:none;font-weight:500;">NVIDIA AI Certification</a>
      NVIDIA  ·  Mar 2026

  <span class="g">✓</span> <span class="b">CCNA</span>
      Cisco Networking Associate

  <span class="g">✓</span> <span class="b">Cybersecurity Fundamentals</span>
      Certification Body`,
};

/* ════════════════════════════════
   PROJECT DEEP-DIVES
════════════════════════════════ */
const PROJECTS = {

codegenie: `<span class="b">CodeGenie — AI Coding Assistant</span>
<span class="dim">──────────────────────────────────────</span>
  <span class="y">Backend</span>   Flask (Python)
  <span class="y">Frontend</span>  HTML · CSS · Vanilla JS
  <span class="y">AI</span>        Pollinations AI API (LLM layer)
  <span class="y">Team</span>      Patel Harshit · N. Rahul · B. Vikhyath
  <span class="y">Date</span>      Mar 2026

  Features: code generation, debugging assistant,
  step-by-step explanation mode, multi-language support.

  Delivered with full PPTX deck + Word documentation.
  <span class="g">Proof I ship, not just prototype.</span>`,

patientop: `<span class="b">Online Patient OP Management System</span>
<span class="dim">──────────────────────────────────────</span>
  <span class="y">Stack</span>    Python (Flask) · HTML · CSS · SQL
  <span class="y">Date</span>     Mar 2026

  Automated appointment booking and patient record
  management workflows, reducing hospital wait times.
  Streamlined OPD registration & queue management.`,

medisync: `<span class="b">MediSync — Hospital Management System</span>
<span class="dim">──────────────────────────────────────</span>
  <span class="y">Stack</span>    Full-stack · SQL · Role-based Access Control
  <span class="y">Date</span>     Aug 2024

  Full-stack system for patient registration & scheduling.
  Optimized SQL queries improved operational efficiency by 40%.
  Built role-based access control for staff & admin.
  <span class="g">Applied ML in a domain where accuracy matters most.</span>`,
};

/* ════════════════════════════════
   SPECIAL RESPONSES
════════════════════════════════ */
const EASTER = `<span class="m">  ██╗  ██╗ █████╗ ██████╗ ███████╗██╗  ██╗██╗████████╗</span>
<span class="m">  ██║  ██║██╔══██╗██╔══██╗██╔════╝██║  ██║██║╚══██╔══╝</span>
<span class="m">  ███████║███████║██████╔╝███████╗███████║██║   ██║   </span>
<span class="m">  ██╔══██║██╔══██║██╔══██╗╚════██║██╔══██║██║   ██║   </span>
<span class="m">  ██║  ██║██║  ██║██║  ██║███████║██║  ██║██║   ██║   </span>
<span class="m">  ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝╚═╝  ╚═╝╚═╝   ╚═╝  </span>

<span class="g">You found the easter egg.</span>
<span class="dim">That means you're the kind of person who reads the whole page.
Those are the teammates I want. Let's talk.</span>
<span class="y">→ harshitpatel08411@gmail.com</span>`;

const HIRE = `<span class="g">smart move.</span>
<span class="dim">──────────────────────────────────</span>
  Name      Patel Harshit
  Role      AI/ML + Full-Stack Intern
  Ready     Immediately
  Stack     Python · Flask · MongoDB · Express · React · Node.js · ML

  <span class="y">Email</span>     <a href="mailto:harshitpatel08411@gmail.com" style="color:#58b0ff;text-decoration:none;">harshitpatel08411@gmail.com</a>
  <span class="y">LinkedIn</span>  <a href="https://www.linkedin.com/in/harshit-patel-6172932a5/" target="_blank" style="color:#58b0ff;text-decoration:none;">linkedin.com/in/harshit-patel-6172932a5</a>

<span class="m">Looking forward to building something great together.</span>`;

/* ════════════════════════════════
   HELPERS
════════════════════════════════ */
function escHtml(s) {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function print(html, cmd) {
  if (cmd !== undefined) {
    const cl = document.createElement('div');
    cl.className = 'cmd-line';
    cl.innerHTML = `<span class="g">harshit@portfolio:~$</span> <span class="w">${escHtml(cmd)}</span>`;
    out.appendChild(cl);
  }
  const el = document.createElement('div');
  el.className = 'line';
  el.innerHTML = html;
  out.appendChild(el);
  out.scrollTop = out.scrollHeight;
}

/* ════════════════════════════════
   COMMAND HANDLER
════════════════════════════════ */
function run(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;
  hist.unshift(raw);
  hIdx = -1;

  // special commands
  if (cmd === 'clear') { out.innerHTML = ''; boot(); return; }
  if (cmd === 'easter') { print(EASTER, raw); return; }
  if (cmd === 'hire' || cmd === 'sudo hire' || cmd === 'sudo hire me') { print(HIRE, raw); return; }

  if (cmd === 'ls' || cmd === 'dir') {
    print('<span class="b">whoami</span>  <span class="b">skills</span>  <span class="b">projects</span>  <span class="b">experience</span>  <span class="b">education</span>  <span class="b">certifications</span>  <span class="b">contact</span>', raw);
    return;
  }

  if (cmd === 'pwd')   { print('<span class="dim">/home/harshit/portfolio</span>', raw); return; }
  if (cmd === 'date')  { print(`<span class="dim">${new Date().toDateString()}</span>`, raw); return; }
  if (cmd === 'uname' || cmd === 'uname -a') {
    print('<span class="dim">HarshitOS 2.7.0 #aiml SMP x86_64 GNU/Linux</span>', raw); return;
  }

  // data commands
  if (DATA[cmd]) { print(DATA[cmd], raw); return; }

  // open <project>
  if (cmd.startsWith('open ')) {
    const name = cmd.slice(5).trim();
    if (PROJECTS[name]) { print(PROJECTS[name], raw); return; }
    print(`<span class="r">project not found:</span> ${escHtml(name)}\n<span class="dim">available: codegenie, patientop, medisync</span>`, raw);
    return;
  }

  // unknown
  print(`<span class="r">command not found:</span> ${escHtml(cmd)}\n<span class="dim">type <span class="y">help</span> for available commands</span>`, raw);
}

/* ════════════════════════════════
   CHIP HELPER
════════════════════════════════ */
function fire(cmd) {
  inp.value = '';
  run(cmd);
  inp.focus();
}

/* ════════════════════════════════
   KEYBOARD
════════════════════════════════ */
inp.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const v = inp.value;
    inp.value = '';
    run(v);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (hIdx < hist.length - 1) { hIdx++; inp.value = hist[hIdx]; }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (hIdx > 0) { hIdx--; inp.value = hist[hIdx]; }
    else { hIdx = -1; inp.value = ''; }
  }
});

document.getElementById('terminal').addEventListener('click', () => inp.focus());

/* ════════════════════════════════
   BOOT MESSAGE
════════════════════════════════ */
function boot() {
  const lines = [
    `<span class="g">Harshit's Portfolio Terminal</span>  <span class="dim">v2.0.0 — MERN Stack</span>`,
    `<span class="dim">Last login: ${new Date().toDateString()} on ttys001</span>`,
    ``,
    `  Type <span class="y">help</span> to see all commands.`,
    `  Type <span class="y">whoami</span> to start.`,
    ``,
  ];
  lines.forEach(l => {
    const el = document.createElement('div');
    el.className = 'line';
    el.innerHTML = l;
    out.appendChild(el);
  });
}

boot();
inp.focus();
