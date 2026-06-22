/* ============================================
   JASWANTH YADAV KEERTHI — PORTFOLIO JS
   Neural Network Cosmos + Interactions
   ============================================ */

// ============ DEFAULT DATA ============
const DEFAULT_DATA = {
  about: {
    greeting: "👋 Hello, I'm",
    name: "Jaswanth Yadav Keerthi",
    tagline: "Aspiring AI/ML Engineer | Full-Stack & Systems Enthusiast",
    bio: "I'm a 4th-year B.Tech Computer Science student at RGUKT – IIIT-AP, RK Valley, with a strong academic record (CGPA 9.1/10.0) and a deep passion for AI/ML and systems programming. I've worked on end-to-end ML pipelines, multi-agent AI systems, and full-stack applications spanning React, Rust, and FastAPI. I'm actively seeking AI/ML internships and placements where I can apply my skills to real-world problems.",
    stats: [
      { value: "9.1", label: "CGPA / 10.0", suffix: "" },
      { value: "7", label: "Projects Built", suffix: "+" },
      { value: "4", label: "Certifications", suffix: "+" },
      { value: "1", label: "ML Internship", suffix: "" }
    ]
  },
  skills: [
    { id: 1, title: "Languages", icon: "💻", tags: ["Python", "Rust", "JavaScript", "TypeScript", "SQL", "C"], visible: true },
    { id: 2, title: "Frameworks & Libraries", icon: "📦", tags: ["React", "React Native", "FastAPI", "Node.js", "Tauri v2", "scikit-learn", "XGBoost", "HuggingFace"], visible: true },
    { id: 3, title: "ML / AI", icon: "🧠", tags: ["Supervised Learning", "RAG Pipelines", "FAISS", "Sentence Transformers", "SHAP", "ROUGE", "LLM Integration", "Agentic AI", "PyTorch"], visible: true },
    { id: 4, title: "Tools & Platforms", icon: "🔧", tags: ["Docker", "Git", "MongoDB", "Supabase", "PostgreSQL", "JWT Auth", "SSE Streaming"], visible: true },
    { id: 5, title: "CS Fundamentals", icon: "🌐", tags: ["System Design", "OOP", "DBMS", "Operating Systems", "Computer Networks", "DSA", "Compiler Design"], visible: true }
  ],
  projects: [
    { id: 1, title: "Agentic Research Bot", icon: "🤖", category: "ai", badge: "AI / Agents", description: "A 6-agent autonomous research pipeline that parallelizes and peer-reviews academic literature synthesis from arXiv using LLMs.", tech: ["Python", "FastAPI", "FAISS", "MiniLM", "ROUGE", "LLMs"], github: "https://github.com/Jaswanth258", highlights: ["Architected a 6-agent collaborative pipeline using LLMs", "Built a local RAG pipeline using FAISS and MiniLM", "Implemented ROUGE evaluation metrics", "Dynamic fallback logic for API failures"], visible: true },
    { id: 2, title: "AgriYield Predictor", icon: "🌾", category: "ml", badge: "Machine Learning", description: "Crop yield prediction pipeline using a custom VotingRegressor ensemble with SHAP explainability.", tech: ["scikit-learn", "XGBoost", "LightGBM", "SHAP", "FastAPI"], github: "https://github.com/Jaswanth258", highlights: ["Custom VotingRegressor ensemble", "SHAP feature importance", "Real-time weather API integration", "FastAPI backend"], visible: true },
    { id: 3, title: "Traffic Demand Prediction", icon: "🚗", category: "ml", badge: "Machine Learning", description: "Hybrid two-stage ensembling pipeline solving temporal train/test distribution mismatch.", tech: ["LightGBM", "XGBoost", "Ridge", "CUDA", "Pandas"], github: "https://github.com/Jaswanth258", highlights: ["Solved temporal distribution mismatch", "Stage-2 Ridge Regression calibration", "Spatial-temporal feature engineering", "GPU-accelerated ensembling"], visible: true },
    { id: 4, title: "F1 Race Prediction", icon: "🏎️", category: "ml", badge: "Deep Learning", description: "PyTorch tabular MLP predicting Formula 1 finishing positions.", tech: ["PyTorch", "MLP", "AdamW", "Huber Loss", "NumPy"], github: "https://github.com/Jaswanth258", highlights: ["PyTorch tabular MLP", "BatchNorm and variable dropout", "Huber Loss for outlier robustness", "Domain-specific feature engineering"], visible: true },
    { id: 5, title: "FRIDAY — AI Desktop Assistant", icon: "🖥️", category: "tool", badge: "Desktop App", description: "Cross-platform desktop AI assistant built with Rust (Tauri v2) and React.", tech: ["Rust", "Tauri v2", "React", "LLM APIs", "SSE"], github: "https://github.com/Jaswanth258", highlights: ["Rust + Tauri v2 native app", "Screen capture and web scraping", "SSE streaming for real-time AI", "Cross-platform compatibility"], visible: true },
    { id: 6, title: "Hall Management Portal", icon: "🏫", category: "fullstack", badge: "Full-Stack", description: "Full-stack web application serving 10,000+ students.", tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB"], github: "https://github.com/Jaswanth258", highlights: ["Serving 10,000+ students", "Role-based access control", "Real-time notifications", "Responsive TypeScript UI"], visible: true },
    { id: 7, title: "Web Price Tracker", icon: "🕷️", category: "tool", badge: "Scraper / Tool", description: "Automated price monitoring system with Docker.", tech: ["Python", "SQLite", "Alembic", "Docker", "BeautifulSoup"], github: "https://github.com/Jaswanth258", highlights: ["Scheduled web scraping", "Historical price tracking", "Alert notifications", "Dockerized deployment"], visible: true }
  ],
  experience: [
    { id: 1, title: "ML Intern", company: "Infosys Springboard — Virtual Internship", date: "Feb 2026 — Mar 2026", points: ["Built Agricultural Yield Predictor using ensemble VotingRegressor", "Implemented SHAP for model interpretability", "Analyzed soil NPK levels, temperature, and rainfall", "Designed FastAPI backend with weather API integration"], visible: true }
  ],
  education: [
    { id: 1, title: "B.Tech — Computer Science & Engineering", institution: "RGUKT — IIIT-AP, RK Valley", date: "2023 — Present", gpa: "CGPA: 9.1 / 10.0", details: "DSA, OOP, Machine Learning, OS, DBMS, Computer Networks, Compiler Design", visible: true },
    { id: 2, title: "Pre-University — MPC", institution: "RGUKT — IIIT-AP, RK Valley", date: "2021 — 2023", gpa: "CGPA: 10.0 / 10.0 — Perfect Score", details: "", visible: true },
    { id: 3, title: "SSC", institution: "Sri Chaitanya Talent School, Anantapur", date: "2020 — 2021", gpa: "600 / 600 — Perfect Score", details: "", visible: true }
  ],
  certifications: [
    { id: 1, title: "Google Cloud Arcade — Legend Tier", issuer: "Google Cloud • 2025", icon: "☁️", description: "Completed all GCP challenge tracks with peer-learning sessions on cloud architecture and scalable AI deployments.", visible: true },
    { id: 2, title: "AI Search Methods & Problem Solving", issuer: "NPTEL — IIT Madras", icon: "🧠", description: "Certified in heuristics, intelligent system design, and search algorithms.", visible: true },
    { id: 3, title: "Cloud Computing", issuer: "NPTEL — IIT Kharagpur", icon: "🌐", description: "Certified in distributed computing, virtualization, and cloud service models.", visible: true },
    { id: 4, title: "Deep Learning", issuer: "NPTEL — IIT Madras", icon: "🔬", description: "Neural network architectures, optimization, and training methodologies.", visible: true }
  ],
  blog: [
    { id: 1, title: "Building a 6-Agent RAG Pipeline from Scratch", tag: "AI Architecture", description: "How I designed a multi-agent system for academic literature synthesis.", icon: "🤖", status: "coming_soon", visible: true },
    { id: 2, title: "SHAP Explainability in Production ML Systems", tag: "Explainable AI", description: "Using SHAP to make ensemble predictions interpretable.", icon: "📊", status: "coming_soon", visible: true },
    { id: 3, title: "Why I Chose Rust + Tauri for Desktop AI Apps", tag: "Systems Programming", description: "Building FRIDAY and why Rust's safety guarantees matter.", icon: "🦀", status: "coming_soon", visible: true }
  ],
  contact: {
    email: "jaswanthy258@gmail.com",
    phone: "+91 7989456353",
    github: "https://github.com/Jaswanth258",
    linkedin: "https://www.linkedin.com/in/jaswanthyadavkeerthi07"
  }
};

// ============ DYNAMIC PORTFOLIO RENDERER ============
(function initDynamicContent() {
  let data = localStorage.getItem('portfolio_data');
  if (!data) {
    localStorage.setItem('portfolio_data', JSON.stringify(DEFAULT_DATA));
    data = DEFAULT_DATA;
  } else {
    try {
      data = JSON.parse(data);
    } catch(e) {
      data = DEFAULT_DATA;
    }
  }

  // Hero Section
  const greetingEl = document.getElementById('hero-greeting');
  if (greetingEl) greetingEl.textContent = data.about.greeting;

  const nameEl = document.getElementById('hero-name');
  if (nameEl) nameEl.textContent = data.about.name;

  const bioEl = document.getElementById('hero-bio');
  if (bioEl) bioEl.textContent = data.about.bio;

  const heroGithub = document.getElementById('hero-github');
  if (heroGithub && data.contact.github) heroGithub.setAttribute('href', data.contact.github);

  const heroLinkedin = document.getElementById('hero-linkedin');
  if (heroLinkedin && data.contact.linkedin) heroLinkedin.setAttribute('href', data.contact.linkedin);

  // About Section
  const aboutText = document.getElementById('about-text');
  if (aboutText) {
    const paragraphs = data.about.bio.split('\n').filter(Boolean);
    aboutText.innerHTML = `
      <h3>I turn data into decisions & code into experiences ✨</h3>
      ${paragraphs.map(p => `<p>${p}</p>`).join('')}
    `;
  }

  const aboutStats = document.getElementById('about-stats');
  if (aboutStats) {
    aboutStats.innerHTML = (data.about.stats || []).map((s, idx) => `
      <div class="stat-card reveal reveal-delay-${idx + 1}">
        <div class="stat-number" data-count="${s.value}" data-suffix="${s.suffix || ''}">0</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join('');
  }

  // Skills Section
  const skillsGrid = document.getElementById('skills-grid');
  if (skillsGrid) {
    skillsGrid.innerHTML = (data.skills || []).filter(s => s.visible !== false).map((s, idx) => `
      <div class="skill-card reveal reveal-delay-${(idx % 4) + 1}">
        <div class="skill-card-icon" style="display: flex; align-items: center; justify-content: center; font-size: 2rem;">
          ${s.icon}
        </div>
        <h3>${s.title}</h3>
        <div class="skill-tags">
          ${s.tags.map(t => `<span class="skill-tag">${t}</span>`).join('')}
        </div>
      </div>
    `).join('');
  }

  // Projects Section
  const projectsGrid = document.getElementById('projects-grid');
  if (projectsGrid) {
    projectsGrid.innerHTML = (data.projects || []).filter(p => p.visible !== false).map(p => `
      <div class="project-card reveal" data-category="${p.category}">
        <div class="project-card-header">
          <span class="project-icon">${p.icon}</span>
          <span class="project-type-badge ${p.category}">${p.badge}</span>
        </div>
        <div class="project-card-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="project-tech-tags">
            ${p.tech.map(t => `<span class="project-tech-tag">${t}</span>`).join('')}
          </div>
          <div class="project-links">
            <a href="${p.github}" target="_blank" rel="noopener noreferrer" class="project-link">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
              Source Code
            </a>
          </div>
        </div>
      </div>
    `).join('');
  }

  // Experience Section
  const expTimeline = document.getElementById('experience-timeline');
  if (expTimeline) {
    expTimeline.innerHTML = (data.experience || []).filter(e => e.visible !== false).map(e => `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <span class="timeline-date">${e.date}</span>
          <h3>${e.title}</h3>
          <h4>${e.company}</h4>
          <ul>
            ${e.points.map(pt => `<li>${pt}</li>`).join('')}
          </ul>
        </div>
      </div>
    `).join('');
  }

  // Education Section
  const eduTimeline = document.getElementById('education-timeline');
  if (eduTimeline) {
    eduTimeline.innerHTML = (data.education || []).filter(e => e.visible !== false).map(e => `
      <div class="timeline-item reveal">
        <div class="timeline-dot"></div>
        <div class="timeline-card">
          <span class="timeline-date">${e.date}</span>
          <h3>${e.title}</h3>
          <h4>${e.institution}</h4>
          ${e.details ? `<p>${e.details}</p>` : ''}
          ${e.gpa ? `
          <div class="timeline-gpa">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            ${e.gpa}
          </div>
          ` : ''}
        </div>
      </div>
    `).join('');
  }

  // Certifications Section
  const certsGrid = document.getElementById('certs-grid');
  if (certsGrid) {
    certsGrid.innerHTML = (data.certifications || []).filter(c => c.visible !== false).map(c => `
      <div class="cert-card reveal">
        <div class="cert-badge google">${c.icon}</div>
        <h3>${c.title}</h3>
        <div class="cert-issuer">${c.issuer}</div>
        <p>${c.description}</p>
      </div>
    `).join('');
  }

  // Blog Section
  const blogGrid = document.getElementById('blog-grid');
  if (blogGrid) {
    blogGrid.innerHTML = (data.blog || []).filter(b => b.visible !== false).map(b => `
      <div class="blog-card reveal">
        <div class="blog-card-img" style="background: linear-gradient(135deg, rgba(124,58,237,0.3), rgba(59,130,246,0.3));">
          ${b.status === 'coming_soon' ? '<span class="blog-coming-soon">Coming Soon</span>' : ''}
          ${b.icon}
        </div>
        <div class="blog-card-content">
          <span class="blog-card-tag">${b.tag}</span>
          <h3>${b.title}</h3>
          <p>${b.description}</p>
        </div>
      </div>
    `).join('');
  }

  // Contact Info
  const contact = data.contact || {};
  const emailLink = document.getElementById('contact-email-link');
  if (emailLink) {
    emailLink.setAttribute('href', `mailto:${contact.email}`);
    emailLink.querySelector('.contact-item-value').textContent = contact.email;
  }
  const phoneLink = document.getElementById('contact-phone-link');
  if (phoneLink) {
    phoneLink.setAttribute('href', `tel:${contact.phone}`);
    phoneLink.querySelector('.contact-item-value').textContent = contact.phone;
  }
  const githubLink = document.getElementById('contact-github-link');
  if (githubLink) {
    githubLink.setAttribute('href', contact.github);
    const val = contact.github.replace('https://', '').replace('www.', '');
    githubLink.querySelector('.contact-item-value').textContent = val;
  }
  const linkedinLink = document.getElementById('contact-linkedin-link');
  if (linkedinLink) {
    linkedinLink.setAttribute('href', contact.linkedin);
    const val = contact.linkedin.replace('https://', '').replace('www.', '').replace('linkedin.com/in/', '');
    linkedinLink.querySelector('.contact-item-value').textContent = val;
  }
})();

// ============ THREE.JS NEURAL NETWORK COSMOS ============
(function initCosmos() {
  const canvas = document.getElementById('cosmos-canvas');
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 50;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  // --- Star field (distant small particles) ---
  const starCount = 1500;
  const starGeometry = new THREE.BufferGeometry();
  const starPositions = new Float32Array(starCount * 3);
  const starSizes = new Float32Array(starCount);

  for (let i = 0; i < starCount; i++) {
    starPositions[i * 3] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    starPositions[i * 3 + 2] = (Math.random() - 0.5) * 200;
    starSizes[i] = Math.random() * 2 + 0.5;
  }

  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  starGeometry.setAttribute('size', new THREE.BufferAttribute(starSizes, 1));

  const starMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(0xa78bfa) }
    },
    vertexShader: `
      attribute float size;
      uniform float uTime;
      varying float vAlpha;
      void main() {
        vAlpha = 0.3 + 0.7 * abs(sin(uTime * 0.5 + position.x * 0.1));
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (200.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 uColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float alpha = smoothstep(0.5, 0.0, d) * vAlpha;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);

  // --- Neural Nodes (larger glowing spheres) ---
  const nodeCount = 80;
  const nodeGeometry = new THREE.BufferGeometry();
  const nodePositions = new Float32Array(nodeCount * 3);
  const nodeColors = new Float32Array(nodeCount * 3);
  const nodeSizes = new Float32Array(nodeCount);
  const nodeVelocities = [];

  const palette = [
    new THREE.Color(0x7c3aed), // purple
    new THREE.Color(0x3b82f6), // blue
    new THREE.Color(0x06d6a0), // cyan-green
    new THREE.Color(0xa78bfa), // light purple
    new THREE.Color(0x22d3ee), // cyan
  ];

  for (let i = 0; i < nodeCount; i++) {
    const x = (Math.random() - 0.5) * 100;
    const y = (Math.random() - 0.5) * 80;
    const z = (Math.random() - 0.5) * 60;
    nodePositions[i * 3] = x;
    nodePositions[i * 3 + 1] = y;
    nodePositions[i * 3 + 2] = z;

    const color = palette[Math.floor(Math.random() * palette.length)];
    nodeColors[i * 3] = color.r;
    nodeColors[i * 3 + 1] = color.g;
    nodeColors[i * 3 + 2] = color.b;

    nodeSizes[i] = Math.random() * 4 + 2;

    nodeVelocities.push({
      x: (Math.random() - 0.5) * 0.02,
      y: (Math.random() - 0.5) * 0.02,
      z: (Math.random() - 0.5) * 0.01
    });
  }

  nodeGeometry.setAttribute('position', new THREE.BufferAttribute(nodePositions, 3));
  nodeGeometry.setAttribute('color', new THREE.BufferAttribute(nodeColors, 3));
  nodeGeometry.setAttribute('size', new THREE.BufferAttribute(nodeSizes, 1));

  const nodeMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }
    },
    vertexShader: `
      attribute float size;
      attribute vec3 color;
      uniform float uTime;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = color;
        vAlpha = 0.5 + 0.5 * sin(uTime * 0.8 + position.x * 0.2);
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = size * (250.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        float d = length(gl_PointCoord - 0.5);
        if (d > 0.5) discard;
        float glow = exp(-d * 6.0);
        float core = smoothstep(0.15, 0.0, d);
        vec3 finalColor = mix(vColor, vec3(1.0), core * 0.5);
        float alpha = (glow * 0.6 + core) * vAlpha;
        gl_FragColor = vec4(finalColor, alpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending
  });

  const nodes = new THREE.Points(nodeGeometry, nodeMaterial);
  scene.add(nodes);

  // --- Neural Connections (lines between close nodes) ---
  const connectionThreshold = 25;
  const linesMaterial = new THREE.LineBasicMaterial({
    color: 0x7c3aed,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  let linesGroup = new THREE.Group();
  scene.add(linesGroup);

  function updateConnections() {
    // Remove old lines
    while (linesGroup.children.length > 0) {
      const child = linesGroup.children[0];
      child.geometry.dispose();
      linesGroup.remove(child);
    }

    const pos = nodes.geometry.attributes.position.array;
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dx = pos[i * 3] - pos[j * 3];
        const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
        const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < connectionThreshold) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]),
            new THREE.Vector3(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2])
          ]);
          const opacity = 0.12 * (1 - dist / connectionThreshold);
          const lineMat = new THREE.LineBasicMaterial({
            color: 0x7c3aed,
            transparent: true,
            opacity: opacity,
            blending: THREE.AdditiveBlending,
            depthWrite: false
          });
          const line = new THREE.Line(lineGeo, lineMat);
          linesGroup.add(line);
        }
      }
    }
  }

  // --- Data flow particles (small bright dots traveling along connections) ---
  const flowCount = 40;
  const flowGeometry = new THREE.BufferGeometry();
  const flowPositions = new Float32Array(flowCount * 3);
  const flowData = [];

  for (let i = 0; i < flowCount; i++) {
    flowPositions[i * 3] = 0;
    flowPositions[i * 3 + 1] = 0;
    flowPositions[i * 3 + 2] = 0;
    flowData.push({
      fromNode: Math.floor(Math.random() * nodeCount),
      toNode: Math.floor(Math.random() * nodeCount),
      progress: Math.random(),
      speed: 0.003 + Math.random() * 0.005
    });
  }

  flowGeometry.setAttribute('position', new THREE.BufferAttribute(flowPositions, 3));

  const flowMaterial = new THREE.PointsMaterial({
    color: 0x06d6a0,
    size: 2.5,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const flowParticles = new THREE.Points(flowGeometry, flowMaterial);
  scene.add(flowParticles);

  // --- Mouse interaction ---
  let mouseX = 0, mouseY = 0;
  let targetRotX = 0, targetRotY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // --- Scroll parallax ---
  let scrollY = 0;
  window.addEventListener('scroll', () => {
    scrollY = window.pageYOffset;
  });

  // --- Resize ---
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // --- Animation loop ---
  let frameCount = 0;
  const clock = new THREE.Clock();

  function animate() {
    requestAnimationFrame(animate);
    const elapsed = clock.getElapsedTime();

    // Update uniforms
    starMaterial.uniforms.uTime.value = elapsed;
    nodeMaterial.uniforms.uTime.value = elapsed;

    // Mouse parallax
    targetRotY = mouseX * 0.15;
    targetRotX = -mouseY * 0.1;
    scene.rotation.y += (targetRotY - scene.rotation.y) * 0.03;
    scene.rotation.x += (targetRotX - scene.rotation.x) * 0.03;

    // Scroll depth
    camera.position.z = 50 + scrollY * 0.01;
    camera.position.y = -scrollY * 0.005;

    // Move neural nodes
    const nodePos = nodes.geometry.attributes.position.array;
    for (let i = 0; i < nodeCount; i++) {
      nodePos[i * 3] += nodeVelocities[i].x;
      nodePos[i * 3 + 1] += nodeVelocities[i].y;
      nodePos[i * 3 + 2] += nodeVelocities[i].z;

      // Boundary bounce
      if (Math.abs(nodePos[i * 3]) > 50) nodeVelocities[i].x *= -1;
      if (Math.abs(nodePos[i * 3 + 1]) > 40) nodeVelocities[i].y *= -1;
      if (Math.abs(nodePos[i * 3 + 2]) > 30) nodeVelocities[i].z *= -1;
    }
    nodes.geometry.attributes.position.needsUpdate = true;

    // Update data flow particles
    const flowPos = flowParticles.geometry.attributes.position.array;
    for (let i = 0; i < flowCount; i++) {
      const fd = flowData[i];
      fd.progress += fd.speed;
      if (fd.progress >= 1) {
        fd.fromNode = fd.toNode;
        fd.toNode = Math.floor(Math.random() * nodeCount);
        fd.progress = 0;
      }

      const fi = fd.fromNode * 3;
      const ti = fd.toNode * 3;
      flowPos[i * 3] = nodePos[fi] + (nodePos[ti] - nodePos[fi]) * fd.progress;
      flowPos[i * 3 + 1] = nodePos[fi + 1] + (nodePos[ti + 1] - nodePos[fi + 1]) * fd.progress;
      flowPos[i * 3 + 2] = nodePos[fi + 2] + (nodePos[ti + 2] - nodePos[fi + 2]) * fd.progress;
    }
    flowParticles.geometry.attributes.position.needsUpdate = true;

    // Update connections every 60 frames
    frameCount++;
    if (frameCount % 60 === 0) {
      updateConnections();
    }

    // Star rotation
    stars.rotation.y += 0.0002;
    stars.rotation.x += 0.0001;

    renderer.render(scene, camera);
  }

  updateConnections();
  animate();
})();


// ============ NAVBAR SCROLL EFFECT ============
(function initNavbar() {
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('.section');
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-links');
  const navOverlay = document.querySelector('.nav-overlay');

  // Scroll class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Scroll spy
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  });

  // Mobile menu toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('open');
      navOverlay.classList.toggle('active');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    });

    // Close on overlay click
    if (navOverlay) {
      navOverlay.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('open');
        navOverlay.classList.remove('active');
        document.body.style.overflow = '';
      });
    }
  }
})();


// ============ TYPED.JS INITIALIZATION ============
(function initTyped() {
  const typedEl = document.getElementById('typed-tagline');
  if (typedEl && typeof Typed !== 'undefined') {
    const currentData = localStorage.getItem('portfolio_data') ? JSON.parse(localStorage.getItem('portfolio_data')) : null;
    const strings = (currentData && currentData.about && currentData.about.tagline) 
      ? currentData.about.tagline.split('|').map(s => s.trim()) 
      : [
          'Aspiring AI/ML Engineer',
          'Full-Stack Developer',
          'Systems Enthusiast',
          'ML Researcher',
          'Rust & Python Developer'
        ];
    new Typed('#typed-tagline', {
      strings: strings,
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      cursorChar: '|'
    });
  }
})();


// ============ SCROLL REVEAL ANIMATIONS ============
(function initReveal() {
  const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(el => observer.observe(el));
})();


// ============ STAT COUNTER ANIMATION ============
(function initCounters() {
  const counters = document.querySelectorAll('[data-count]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.dataset.animated) {
        entry.target.dataset.animated = 'true';
        const target = parseFloat(entry.target.dataset.count);
        const isDecimal = target % 1 !== 0;
        const duration = 2000;
        const start = performance.now();

        function updateCounter(timestamp) {
          const progress = Math.min((timestamp - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
          const current = eased * target;

          if (isDecimal) {
            entry.target.textContent = current.toFixed(1);
          } else {
            entry.target.textContent = Math.floor(current) + (entry.target.dataset.suffix || '');
          }

          if (progress < 1) {
            requestAnimationFrame(updateCounter);
          } else {
            entry.target.textContent = (isDecimal ? target.toFixed(1) : target) + (entry.target.dataset.suffix || '');
          }
        }

        requestAnimationFrame(updateCounter);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();


// ============ VANILLA TILT FOR PROJECT CARDS ============
(function initTilt() {
  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(document.querySelectorAll('.project-card'), {
      max: 8,
      speed: 400,
      glare: true,
      'max-glare': 0.15,
      scale: 1.02
    });

    VanillaTilt.init(document.querySelectorAll('.cert-card'), {
      max: 6,
      speed: 400,
      glare: true,
      'max-glare': 0.1,
    });
  }
})();


// ============ PROJECT FILTER ============
(function initProjectFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Update active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      projectCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = 'block';
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          requestAnimationFrame(() => {
            card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
          });
        } else {
          card.style.opacity = '0';
          card.style.transform = 'translateY(20px)';
          setTimeout(() => {
            card.style.display = 'none';
          }, 400);
        }
      });
    });
  });
})();


// ============ CONTACT FORM ============
(function initContactForm() {
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('.btn-submit');
      const originalText = btn.innerHTML;

      btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg> Message Sent!`;
      btn.style.background = 'linear-gradient(135deg, #06d6a0, #22d3ee)';

      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        form.reset();
      }, 3000);
    });
  }
})();


// ============ SMOOTH SCROLL ============
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
})();


// ============ CURSOR GLOW EFFECT ============
(function initCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(124, 58, 237, 0.06) 0%, transparent 70%);
    pointer-events: none;
    z-index: 0;
    transform: translate(-50%, -50%);
    transition: opacity 0.3s;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', (e) => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });

  // Hide on mobile
  if ('ontouchstart' in window) {
    glow.style.display = 'none';
  }
})();


// ============ PRELOADER ============
(function initPreloader() {
  const preloader = document.getElementById('preloader');
  const barFill = document.getElementById('preloader-bar-fill');
  if (!preloader) return;

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 15 + 5;
    if (progress > 100) progress = 100;
    if (barFill) barFill.style.width = progress + '%';
    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('hidden');
        setTimeout(() => preloader.remove(), 600);
      }, 400);
    }
  }, 200);

  // Fallback: force hide after 3s
  setTimeout(() => {
    clearInterval(interval);
    if (barFill) barFill.style.width = '100%';
    preloader.classList.add('hidden');
    setTimeout(() => preloader.remove(), 600);
  }, 3000);
})();


// ============ BACK TO TOP + SCROLL PROGRESS ============
(function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  const circle = btn.querySelector('.progress-ring circle');
  const circumference = 2 * Math.PI * 25.5; // r=25.5
  if (circle) {
    circle.style.strokeDasharray = circumference;
    circle.style.strokeDashoffset = circumference;
  }

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPercent = scrollTop / docHeight;

    // Show/hide button
    if (scrollTop > 400) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }

    // Update progress ring
    if (circle) {
      const offset = circumference - (scrollPercent * circumference);
      circle.style.strokeDashoffset = offset;
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();


// ============ PROJECT MODAL ============
(function initProjectModal() {
  const modalOverlay = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  if (!modalOverlay) return;

  // Project data for the modal
  const projectData = {};
  try {
    const currentData = localStorage.getItem('portfolio_data') ? JSON.parse(localStorage.getItem('portfolio_data')) : null;
    const projects = (currentData && currentData.projects) ? currentData.projects : [];
    projects.forEach(p => {
      projectData[p.title] = {
        icon: p.icon,
        badge: p.badge,
        badgeClass: p.category,
        description: p.description,
        highlights: p.highlights || [],
        tech: p.tech || [],
        github: p.github
      };
    });
  } catch(e) {
    console.error("Error parsing projects for modal:", e);
  }

  // Click handler for project cards
  document.querySelectorAll('.project-card').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      // Don't open modal if clicking a link
      if (e.target.closest('.project-link')) return;

      const title = card.querySelector('.project-card-body h3')?.textContent;
      const data = projectData[title];
      if (!data) return;

      // Populate modal
      document.getElementById('modal-icon').textContent = data.icon;
      document.getElementById('modal-title').textContent = title;

      const badge = document.getElementById('modal-badge');
      badge.textContent = data.badge;
      badge.className = 'project-type-badge ' + data.badgeClass;

      document.getElementById('modal-description').textContent = data.description;

      const highlights = document.getElementById('modal-highlights');
      highlights.innerHTML = data.highlights.map(h => `<li>${h}</li>`).join('');

      const tech = document.getElementById('modal-tech');
      tech.innerHTML = data.tech.map(t => `<span class="project-tech-tag">${t}</span>`).join('');

      const cta = document.getElementById('modal-cta');
      cta.innerHTML = `<a href="${data.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 10px 24px; font-size: 0.88rem;">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
        View on GitHub
      </a>`;

      // Show modal
      modalOverlay.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // Close modal
  function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
})();

