/**
 * Interactive Developer Terminal for Hashmi Patan's Portfolio
 */
document.addEventListener('DOMContentLoaded', () => {
  const terminalInput = document.getElementById('terminal-input');
  const terminalOutput = document.getElementById('terminal-output');
  const terminalBody = document.getElementById('terminal-body');
  const quickPills = document.querySelectorAll('.cli-pill');

  if (!terminalInput || !terminalOutput) return;

  const COMMANDS = {
    help: `Available Commands:
  • <span style="color:#38bdf8">about</span>          : Display professional background & objective
  • <span style="color:#38bdf8">skills</span>         : List technical and programming skills
  • <span style="color:#38bdf8">projects</span>       : View key software & AI research projects
  • <span style="color:#38bdf8">experience</span>     : View Infosys Springboard internship details
  • <span style="color:#38bdf8">education</span>      : Check B.Tech (82.5%), Inter (95.3%), SSC (92.8%)
  • <span style="color:#38bdf8">certifications</span> : View CSC India, IBM, NPTEL, ICAT credentials
  • <span style="color:#38bdf8">achievements</span>   : View IEEE ICIH 2025 conference selection
  • <span style="color:#38bdf8">contact</span>        : Display email, phone, location
  • <span style="color:#38bdf8">socials</span>        : GitHub & LinkedIn profile links
  • <span style="color:#38bdf8">resume</span>         : Open / Download official resume
  • <span style="color:#38bdf8">clear</span>          : Clear the terminal screen
  • <span style="color:#38bdf8">sudo hire</span>      : Fast-track hiring workflow 🚀`,

    about: `<span style="color:#a78bfa; font-weight:bold;">Hashmi Patan</span> — Aspiring Software Engineer & M.Tech Scholar in CSE @ VFSTR
Location: Guntur, Andhra Pradesh, India
Summary: An enthusiastic software engineer and postgraduate student seeking an entry-level position to apply programming skills, problem-solving abilities, and a strong learning mindset in designing, developing, and maintaining efficient and reliable software solutions.`,

    skills: `<span style="color:#34d399; font-weight:bold;">Technical Skill Set:</span>
  • <span style="color:#c7d2fe">Languages:</span> Python, JavaScript, TypeScript, SQL, HTML5, CSS3
  • <span style="color:#c7d2fe">Frameworks & Stack:</span> React.js, Angular, Node.js, Express.js, MERN Stack
  • <span style="color:#c7d2fe">AI & Deep Learning:</span> CNN, RNN, LSTM, GRU, BiLSTM, Image Preprocessing & Augmentation
  • <span style="color:#c7d2fe">Databases & Tools:</span> MongoDB, SQL, Git, GitHub, REST APIs
  • <span style="color:#c7d2fe">Soft Skills:</span> Problem Solving, Communication, Team Collaboration, Leadership`,

    projects: `<span style="color:#f472b6; font-weight:bold;">Featured Projects:</span>
  1. <span style="color:#38bdf8; font-weight:bold;">Automated Malaria Identification</span> (Hybrid CNN-RNN Model)
     Presented at <span style="color:#fbbf24;">IEEE ICIH 2025 International Conference</span>.
     Trained on microscopic blood smear images with CNN + LSTM/GRU/BiLSTM layers.

  2. <span style="color:#38bdf8; font-weight:bold;">NoteIt</span> (MERN Stack Web Application)
     Secure full-stack notes platform with JWT Auth, CRUD operations, and fast search.

  3. <span style="color:#38bdf8; font-weight:bold;">GrandEscape</span> (Tourism Information & Booking Portal)
     Developed during Infosys Springboard 6.0 using Angular, Routing, & Form Validation.`,

    experience: `<span style="color:#38bdf8; font-weight:bold;">Infosys Springboard Virtual Internship 6.0</span> (Feb 2026 – Mar 2026)
  • Role: Virtual Intern (Web Application Development)
  • Project: GrandEscape – Tourism Information and Booking
  • Engineered responsive Angular application with component architecture, routing, and validated booking engine.`,

    education: `<span style="color:#a78bfa; font-weight:bold;">Education History:</span>
  • <span style="color:#38bdf8; font-weight:bold;">M.Tech in Computer Science & Engineering</span> (2026 – Present)
    Vignan's Foundation for Science, Technology & Research (VFSTR) | <span style="color:#38bdf8; font-weight:bold;">Currently Pursuing</span>
  • <span style="color:#ffffff;">B.Tech in Computer Science & Engineering</span> (2022 – 2026)
    Narasaraopet Engineering College | <span style="color:#34d399; font-weight:bold;">82.5%</span>
  • <span style="color:#ffffff;">Intermediate (MPC)</span> (2020 – 2022)
    Narayana Junior College, Guntur | <span style="color:#34d399; font-weight:bold;">95.3%</span>
  • <span style="color:#ffffff;">Secondary School Certificate (SSC)</span> (2020)
    G.K.R School, Guntur | <span style="color:#34d399; font-weight:bold;">92.8%</span>`,

    certifications: `<span style="color:#34d399; font-weight:bold;">Certifications & Badges:</span>
  • MERN Full Stack with AI — CSC India (2025)
  • Web Development Fundamentals Certification — IBM
  • The Joy of Computing in Python — NPTEL (IIT)
  • Internship Common Aptitude Test (ICAT) — Certificate of Participation (2025)`,

    achievements: `<span style="color:#fbbf24; font-weight:bold;">Key Milestone:</span>
  • Selected for research paper presentation at <span style="color:#ffffff;">IEEE ICIH 2025</span> (International Conference).
  • Maintained high academic standing across B.Tech (82.5%), Inter (95.3%), and SSC (92.8%).`,

    contact: `<span style="color:#38bdf8; font-weight:bold;">Direct Contact:</span>
  • Email   : <a href="mailto:patanhashmi20@gmail.com" style="color:#38bdf8; text-decoration:underline;">patanhashmi20@gmail.com</a>
  • Phone   : <span style="color:#ffffff;">+91-9618093160</span>
  • Location: Guntur, Andhra Pradesh, India`,

    socials: `<span style="color:#38bdf8; font-weight:bold;">Social & Code Links:</span>
  • GitHub  : <a href="https://github.com/22471A05B6" target="_blank" style="color:#38bdf8; text-decoration:underline;">github.com/22471A05B6</a>
  • LinkedIn: <a href="https://linkedin.com/in/hashmi-patan-670865276" target="_blank" style="color:#38bdf8; text-decoration:underline;">linkedin.com/in/hashmi-patan-670865276</a>`,

    resume: `<span style="color:#10b981;">Opening official resume...</span> (Opening resume modal preview)`,

    'sudo hire': `<div style="padding:12px; background:rgba(16,185,129,0.15); border:1px solid #10b981; border-radius:8px;">
  <div style="font-size:1.1rem; color:#34d399; font-weight:bold; margin-bottom:4px;">🎉 ACCESS GRANTED: Outstanding Candidate!</div>
  <div style="color:#e2e8f0; font-size:0.9rem;">Hashmi Patan is ready to join your engineering team. Let's schedule an interview!</div>
  <div style="margin-top:8px;"><a href="mailto:patanhashmi20@gmail.com?subject=Job%20Opportunity%20-%20Interview%20Invitation" class="btn btn-sm btn-cyan" style="display:inline-block; margin-top:4px;">✉️ Send Interview Invite</a></div>
</div>`
  };

  function executeCommand(cmdText) {
    const rawCmd = cmdText.trim();
    const cmd = rawCmd.toLowerCase();

    // Echo user input
    const echoLine = document.createElement('div');
    echoLine.className = 'terminal-log-line cmd-echo';
    echoLine.innerHTML = `<span style="color:#34d399;">visitor@hashmi-portfolio:~$</span> ${escapeHtml(rawCmd)}`;
    terminalOutput.appendChild(echoLine);

    if (cmd === '') return;

    if (cmd === 'clear') {
      terminalOutput.innerHTML = '';
      return;
    }

    if (cmd === 'resume') {
      const modal = document.getElementById('resume-modal');
      if (modal) modal.classList.add('active');
    }

    const resultLine = document.createElement('div');
    resultLine.className = 'terminal-log-line cmd-result';

    if (COMMANDS[cmd]) {
      resultLine.innerHTML = COMMANDS[cmd];
    } else {
      resultLine.innerHTML = `<span style="color:#ef4444;">command not found: "${escapeHtml(rawCmd)}"</span>. Type <span style="color:#38bdf8;">help</span> to see available commands.`;
    }

    terminalOutput.appendChild(resultLine);

    // Scroll to bottom
    if (terminalBody) {
      terminalBody.scrollTop = terminalBody.scrollHeight;
    }
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      executeCommand(val);
    }
  });

  quickPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const cmd = pill.getAttribute('data-cmd') || pill.textContent.trim();
      executeCommand(cmd);
      if (terminalInput) terminalInput.focus();
    });
  });

  function escapeHtml(text) {
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, (m) => map[m]);
  }
});
