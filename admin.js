/* ============================================
   ADMIN PANEL — Full CMS Logic
   ============================================ */

const STORAGE_KEY = 'portfolio_data';
const AUTH_KEY = 'portfolio_admin_auth';
const ADMIN_PASSWORD = 'jaswanth2026';

// ============ DEFAULT DATA ============

// ============ DATA MANAGEMENT ============
function getData() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const saved = JSON.parse(stored);
      const data = { ...structuredClone(DEFAULT_DATA), ...saved };
      data.about = { ...structuredClone(DEFAULT_DATA.about), ...saved.about };
      data.contact = { ...structuredClone(DEFAULT_DATA.contact), ...saved.contact };
      for (const key of ['skills', 'projects', 'experience', 'education', 'certifications', 'blog']) {
        if (!Array.isArray(data[key])) data[key] = structuredClone(DEFAULT_DATA[key]);
      }
      return data;
    }
  } catch (e) { console.error('Error reading data:', e); }
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetData() {
  localStorage.removeItem(STORAGE_KEY);
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function getNextId(items) {
  return items.length ? Math.max(...items.map(i => i.id)) + 1 : 1;
}

// ============ AUTH ============
function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

function authenticate(password) {
  if (password === ADMIN_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    return true;
  }
  return false;
}

function logout() {
  sessionStorage.removeItem(AUTH_KEY);
  location.reload();
}

// ============ TOAST ============
function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = (type === 'success' ? '✅ ' : '❌ ') + message;
  toast.className = 'toast visible ' + type;
  setTimeout(() => toast.className = 'toast', 3000);
}

// ============ INIT ============
let currentData = getData();
let activeSection = 'about';

document.addEventListener('DOMContentLoaded', () => {
  if (isAuthenticated()) {
    showDashboard();
  }

  // Login form
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const pw = document.getElementById('login-password').value;
    if (authenticate(pw)) {
      showDashboard();
    } else {
      showToast('Invalid password', 'error');
    }
  });
});

function showDashboard() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('admin-dashboard').style.display = 'flex';
  setupSidebar();
  setupHeaderActions();
  renderSection(activeSection);
}

// ============ SIDEBAR NAV ============
function setupSidebar() {
  const links = document.querySelectorAll('.sidebar-link');
  const sidebar = document.getElementById('sidebar');
  const hamburger = document.getElementById('hamburger-admin');
  const closeBtn = document.getElementById('sidebar-close');

  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      activeSection = link.dataset.section;
      document.getElementById('admin-page-title').textContent = link.textContent.trim();
      renderSection(activeSection);
      sidebar.classList.remove('open');
    });
  });

  hamburger.addEventListener('click', () => sidebar.classList.toggle('open'));
  closeBtn.addEventListener('click', () => sidebar.classList.remove('open'));
  document.getElementById('btn-logout').addEventListener('click', logout);
}

function setupHeaderActions() {
  document.getElementById('btn-export').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(getData(), null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'portfolio-admin-export.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.getElementById('btn-save-all').addEventListener('click', () => {
    saveData(currentData);
    showToast('Saved in this browser. Refresh the portfolio if needed.');
  });

  document.getElementById('btn-reset').addEventListener('click', () => {
    if (confirm('Reset all data to defaults? This will undo all your changes.')) {
      currentData = resetData();
      renderSection(activeSection);
      showToast('Data reset to defaults');
    }
  });
}

// ============ SECTION RENDERER ============
function renderSection(section) {
  const container = document.getElementById('admin-content');
  const renderers = {
    about: renderAbout,
    skills: renderSkills,
    projects: renderProjects,
    experience: renderExperience,
    education: renderEducation,
    certifications: renderCertifications,
    blog: renderBlog,
    contact: renderContact
  };
  container.innerHTML = '';
  if (renderers[section]) renderers[section](container);
}

// ============ ABOUT SECTION ============
function renderAbout(container) {
  const d = currentData.about;
  container.innerHTML = `
    <div class="form-section">
      <h3>Personal Information</h3>
      <div class="form-row">
        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="about-name" value="${esc(d.name)}" placeholder="Your full name">
        </div>
        <div class="form-group">
          <label>Greeting</label>
          <input type="text" id="about-greeting" value="${esc(d.greeting)}" placeholder="e.g. 👋 Hello, I'm">
        </div>
      </div>
      <div class="form-group">
        <label>Tagline</label>
        <input type="text" id="about-tagline" value="${esc(d.tagline)}" placeholder="Your professional tagline">
      </div>
      <div class="form-group">
        <label>Bio</label>
        <textarea id="about-bio" rows="5" placeholder="Write about yourself...">${esc(d.bio)}</textarea>
      </div>
    </div>

    <div class="form-section">
      <h3>Stats</h3>
      <div id="stats-list">
        ${d.stats.map((s, i) => `
          <div class="form-row" data-stat-idx="${i}">
            <div class="form-group">
              <label>Value</label>
              <input type="text" class="stat-value" value="${esc(s.value)}" placeholder="e.g. 9.1">
            </div>
            <div class="form-group">
              <label>Label</label>
              <input type="text" class="stat-label" value="${esc(s.label)}" placeholder="e.g. CGPA / 10.0">
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  // Auto-save on change
  container.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      currentData.about.name = document.getElementById('about-name').value;
      currentData.about.greeting = document.getElementById('about-greeting').value;
      currentData.about.tagline = document.getElementById('about-tagline').value;
      currentData.about.bio = document.getElementById('about-bio').value;
      document.querySelectorAll('[data-stat-idx]').forEach((row, i) => {
        if (currentData.about.stats[i]) {
          currentData.about.stats[i].value = row.querySelector('.stat-value').value;
          currentData.about.stats[i].label = row.querySelector('.stat-label').value;
        }
      });
    });
  });
}

// ============ SKILLS SECTION ============
function renderSkills(container) {
  container.innerHTML = `
    <div class="form-section">
      <div class="form-section-header">
        <h3>Skill Categories</h3>
        <button class="btn-add" id="add-skill">+ Add Category</button>
      </div>
      <div id="skills-list">
        ${currentData.skills.map(s => renderSkillCard(s)).join('')}
        ${currentData.skills.length === 0 ? '<div class="empty-state"><div class="empty-state-icon">🛠️</div><p>No skills added yet</p></div>' : ''}
      </div>
    </div>
  `;

  document.getElementById('add-skill').addEventListener('click', () => {
    currentData.skills.push({ id: getNextId(currentData.skills), title: "New Category", icon: "📌", tags: [], visible: true });
    renderSection('skills');
  });

  bindSkillEvents(container);
}

function renderSkillCard(skill) {
  return `
    <div class="item-card" data-id="${skill.id}">
      <div class="item-card-header">
        <span class="item-card-title">${skill.icon} ${esc(skill.title)}</span>
        <div class="item-card-actions">
          <label class="visibility-toggle">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${skill.visible ? 'checked' : ''}><span class="toggle-slider"></span></label>
          </label>
          <button class="btn-edit" data-action="edit-skill">Edit</button>
          <button class="btn-delete" data-action="delete-skill">Delete</button>
        </div>
      </div>
      <div class="item-card-tags">
        ${skill.tags.map(t => `<span class="item-card-tag">${esc(t)}</span>`).join('')}
      </div>
      <div class="edit-form" style="display:none; margin-top: 16px;">
        <div class="form-row">
          <div class="form-group"><label>Title</label><input type="text" class="skill-title-input" value="${esc(skill.title)}"></div>
          <div class="form-group"><label>Icon (emoji)</label><input type="text" class="skill-icon-input" value="${esc(skill.icon)}"></div>
        </div>
        <div class="form-group">
          <label>Tags (comma-separated)</label>
          <input type="text" class="skill-tags-input" value="${skill.tags.map(esc).join(', ')}" placeholder="Python, JavaScript, ...">
        </div>
        <button class="btn-add" data-action="save-skill" style="margin-top:8px;">✓ Save</button>
      </div>
    </div>
  `;
}

function bindSkillEvents(container) {
  container.querySelectorAll('.item-card').forEach(card => {
    const id = parseInt(card.dataset.id);
    const skill = currentData.skills.find(s => s.id === id);
    if (!skill) return;

    card.querySelector('.toggle-visible').addEventListener('change', (e) => {
      skill.visible = e.target.checked;
      saveData(currentData);
    });

    card.querySelector('[data-action="edit-skill"]').addEventListener('click', () => {
      const form = card.querySelector('.edit-form');
      form.style.display = form.style.display === 'none' ? 'block' : 'none';
    });

    card.querySelector('[data-action="delete-skill"]')?.addEventListener('click', () => {
      if (confirm(`Delete "${skill.title}"?`)) {
        currentData.skills = currentData.skills.filter(s => s.id !== id);
        saveData(currentData);
        renderSection('skills');
      }
    });

    card.querySelector('[data-action="save-skill"]')?.addEventListener('click', () => {
      skill.title = card.querySelector('.skill-title-input').value;
      skill.icon = card.querySelector('.skill-icon-input').value;
      skill.tags = card.querySelector('.skill-tags-input').value.split(',').map(t => t.trim()).filter(Boolean);
      saveData(currentData);
      renderSection('skills');
    });
  });
}

// ============ GENERIC LIST SECTION (Projects, Experience, Education, Certs, Blog) ============
function renderListSection(container, key, config) {
  const items = currentData[key];
  container.innerHTML = `
    <div class="form-section">
      <div class="form-section-header">
        <h3>${config.sectionTitle}</h3>
        <button class="btn-add" id="add-${key}">+ Add ${config.itemName}</button>
      </div>
      <div id="${key}-list">
        ${items.map(item => config.renderCard(item)).join('')}
        ${items.length === 0 ? `<div class="empty-state"><div class="empty-state-icon">${config.emptyIcon}</div><p>No ${config.itemName.toLowerCase()}s added yet</p><button class="btn-add" id="add-${key}-empty">+ Add ${config.itemName}</button></div>` : ''}
      </div>
    </div>
    <div id="${key}-edit-area"></div>
  `;

  const addHandler = () => {
    const newItem = config.createNew(getNextId(items));
    items.push(newItem);
    showEditForm(container, key, newItem, config);
  };

  document.getElementById(`add-${key}`)?.addEventListener('click', addHandler);
  document.getElementById(`add-${key}-empty`)?.addEventListener('click', addHandler);

  // Bind item actions
  container.querySelectorAll(`#${key}-list .item-card`).forEach(card => {
    const id = parseInt(card.dataset.id);
    const item = items.find(i => i.id === id);
    if (!item) return;

    card.querySelector('.toggle-visible')?.addEventListener('change', (e) => { item.visible = e.target.checked; saveData(currentData); });

    card.querySelector('[data-action="edit"]')?.addEventListener('click', () => {
      showEditForm(container, key, item, config);
    });

    card.querySelector('[data-action="delete"]')?.addEventListener('click', () => {
      if (confirm(`Delete "${item.title}"?`)) {
        currentData[key] = items.filter(i => i.id !== id);
        saveData(currentData);
        renderSection(key);
      }
    });
  });
}

function showEditForm(container, key, item, config) {
  const area = document.getElementById(`${key}-edit-area`);
  area.innerHTML = `
    <div class="form-section" style="border-color: rgba(6,214,160,0.3);">
      <h3>${item.id ? '✏️ Edit' : '➕ New'} ${config.itemName}</h3>
      ${config.renderEditForm(item)}
      <div style="display:flex; gap:8px; margin-top:16px;">
        <button class="btn-add" id="save-edit">✓ Save</button>
        <button class="btn-reset" id="cancel-edit" style="padding:10px 20px;">Cancel</button>
      </div>
    </div>
  `;
  area.scrollIntoView({ behavior: 'smooth', block: 'center' });

  document.getElementById('save-edit').addEventListener('click', () => {
    const demoField = area.querySelector('#edit-demo');
    if (demoField && demoField.value.trim()) {
      try {
        const url = new URL(demoField.value.trim());
        if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Unsupported URL');
      } catch {
        demoField.setCustomValidity('Enter a full http:// or https:// URL.');
        demoField.reportValidity();
        demoField.setCustomValidity('');
        return;
      }
    }
    config.saveItem(item, area);
    saveData(currentData);
    renderSection(key);
    showToast(`${config.itemName} saved!`);
  });
  document.getElementById('cancel-edit').addEventListener('click', () => {
    area.innerHTML = '';
  });
}

// ============ PROJECTS ============
function renderProjects(container) {
  renderListSection(container, 'projects', {
    sectionTitle: 'Projects',
    itemName: 'Project',
    emptyIcon: '📁',
    renderCard: (p) => `
      <div class="item-card" data-id="${p.id}">
        <div class="item-card-header">
          <span class="item-card-title">${p.icon} ${esc(p.title)}</span>
          <div class="item-card-actions">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${p.visible ? 'checked' : ''}><span class="toggle-slider"></span></label>
            <button class="btn-edit" data-action="edit">Edit</button>
            <button class="btn-delete" data-action="delete">Delete</button>
          </div>
        </div>
        <div class="item-card-meta">${esc(p.badge)} • ${esc(p.category)}</div>
        <div class="item-card-tags">${p.tech.map(t => `<span class="item-card-tag">${esc(t)}</span>`).join('')}</div>
      </div>`,
    createNew: (id) => ({ id, title: "", icon: "🆕", category: "ml", badge: "Machine Learning", description: "", tech: [], github: "", demo: "", highlights: [], visible: true }),
    renderEditForm: (p) => `
      <div class="form-row">
        <div class="form-group"><label>Title</label><input type="text" id="edit-title" value="${esc(p.title)}"></div>
        <div class="form-group"><label>Icon (emoji)</label><input type="text" id="edit-icon" value="${esc(p.icon)}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Category</label>
          <select id="edit-category">
            <option value="ml" ${p.category==='ml'?'selected':''}>Machine Learning</option>
            <option value="ai" ${p.category==='ai'?'selected':''}>AI / Agents</option>
            <option value="fullstack" ${p.category==='fullstack'?'selected':''}>Full-Stack</option>
            <option value="vision" ${p.category==='vision'?'selected':''}>Computer Vision</option>
            <option value="tool" ${p.category==='tool'?'selected':''}>Tools</option>
          </select>
        </div>
        <div class="form-group"><label>Badge Text</label><input type="text" id="edit-badge" value="${esc(p.badge)}"></div>
      </div>
      <div class="form-group"><label>Description</label><textarea id="edit-desc" rows="3">${esc(p.description)}</textarea></div>
      <div class="form-group"><label>Tech Stack (comma-separated)</label><input type="text" id="edit-tech" value="${p.tech.join(', ')}"></div>
      <div class="form-group"><label>GitHub URL</label><input type="text" id="edit-github" value="${esc(p.github)}"></div>
      <div class="form-group"><label for="edit-demo">Live demo URL</label><input type="url" id="edit-demo" value="${esc(p.demo ?? (p.id === 2 && p.github === 'https://github.com/Jaswanth258/AgriYield-Predictor-Forecasting-Crop-Yield-Using-Environmental-and-Soil-Data' ? 'https://agriyield-predictor-forecasting-crop.onrender.com' : ''))}" placeholder="https://your-project.example"><small>Optional. Leave blank to hide the live demo button.</small></div>
      <div class="form-group"><label>Key Highlights (one per line)</label><textarea id="edit-highlights" rows="4">${(p.highlights||[]).join('\n')}</textarea></div>
    `,
    saveItem: (p, area) => {
      p.title = area.querySelector('#edit-title').value;
      p.icon = area.querySelector('#edit-icon').value;
      p.category = area.querySelector('#edit-category').value;
      p.categories = [{ ai: 'AI agents', ml: 'Machine learning', fullstack: 'Full stack', vision: 'Computer vision', tool: 'Backend' }[p.category]];
      p.badge = area.querySelector('#edit-badge').value;
      p.description = area.querySelector('#edit-desc').value;
      p.tech = area.querySelector('#edit-tech').value.split(',').map(t=>t.trim()).filter(Boolean);
      p.github = area.querySelector('#edit-github').value;
      p.demo = area.querySelector('#edit-demo').value.trim();
      p.highlights = area.querySelector('#edit-highlights').value.split('\n').map(h=>h.trim()).filter(Boolean);
    }
  });
}

// ============ EXPERIENCE ============
function renderExperience(container) {
  renderListSection(container, 'experience', {
    sectionTitle: 'Experience',
    itemName: 'Experience',
    emptyIcon: '💼',
    renderCard: (e) => `
      <div class="item-card" data-id="${e.id}">
        <div class="item-card-header">
          <span class="item-card-title">💼 ${esc(e.title)}</span>
          <div class="item-card-actions">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${e.visible?'checked':''}><span class="toggle-slider"></span></label>
            <button class="btn-edit" data-action="edit">Edit</button>
            <button class="btn-delete" data-action="delete">Delete</button>
          </div>
        </div>
        <div class="item-card-meta">${esc(e.company)} • ${esc(e.date)}</div>
      </div>`,
    createNew: (id) => ({ id, title: "", company: "", date: "", points: [], visible: true }),
    renderEditForm: (e) => `
      <div class="form-row">
        <div class="form-group"><label>Title</label><input type="text" id="edit-title" value="${esc(e.title)}"></div>
        <div class="form-group"><label>Company</label><input type="text" id="edit-company" value="${esc(e.company)}"></div>
      </div>
      <div class="form-group"><label>Date Range</label><input type="text" id="edit-date" value="${esc(e.date)}" placeholder="e.g. Feb 2026 — Mar 2026"></div>
      <div class="form-group"><label>Key Points (one per line)</label><textarea id="edit-points" rows="5">${(e.points||[]).join('\n')}</textarea></div>
    `,
    saveItem: (e, area) => {
      e.title = area.querySelector('#edit-title').value;
      e.company = area.querySelector('#edit-company').value;
      e.date = area.querySelector('#edit-date').value;
      e.points = area.querySelector('#edit-points').value.split('\n').map(p=>p.trim()).filter(Boolean);
    }
  });
}

// ============ EDUCATION ============
function renderEducation(container) {
  renderListSection(container, 'education', {
    sectionTitle: 'Education',
    itemName: 'Education',
    emptyIcon: '🎓',
    renderCard: (e) => `
      <div class="item-card" data-id="${e.id}">
        <div class="item-card-header">
          <span class="item-card-title">🎓 ${esc(e.title)}</span>
          <div class="item-card-actions">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${e.visible?'checked':''}><span class="toggle-slider"></span></label>
            <button class="btn-edit" data-action="edit">Edit</button>
            <button class="btn-delete" data-action="delete">Delete</button>
          </div>
        </div>
        <div class="item-card-meta">${esc(e.institution)} • ${esc(e.date)} • ${esc(e.gpa)}</div>
      </div>`,
    createNew: (id) => ({ id, title: "", institution: "", date: "", gpa: "", details: "", visible: true }),
    renderEditForm: (e) => `
      <div class="form-row">
        <div class="form-group"><label>Degree / Title</label><input type="text" id="edit-title" value="${esc(e.title)}"></div>
        <div class="form-group"><label>Institution</label><input type="text" id="edit-institution" value="${esc(e.institution)}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Date Range</label><input type="text" id="edit-date" value="${esc(e.date)}"></div>
        <div class="form-group"><label>GPA / Score</label><input type="text" id="edit-gpa" value="${esc(e.gpa)}"></div>
      </div>
      <div class="form-group"><label>Relevant Courses / Details</label><textarea id="edit-details" rows="2">${esc(e.details)}</textarea></div>
    `,
    saveItem: (e, area) => {
      e.title = area.querySelector('#edit-title').value;
      e.institution = area.querySelector('#edit-institution').value;
      e.date = area.querySelector('#edit-date').value;
      e.gpa = area.querySelector('#edit-gpa').value;
      e.details = area.querySelector('#edit-details').value;
    }
  });
}

// ============ CERTIFICATIONS ============
function renderCertifications(container) {
  renderListSection(container, 'certifications', {
    sectionTitle: 'Certifications',
    itemName: 'Certification',
    emptyIcon: '🏅',
    renderCard: (c) => `
      <div class="item-card" data-id="${c.id}">
        <div class="item-card-header">
          <span class="item-card-title">${c.icon} ${esc(c.title)}</span>
          <div class="item-card-actions">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${c.visible?'checked':''}><span class="toggle-slider"></span></label>
            <button class="btn-edit" data-action="edit">Edit</button>
            <button class="btn-delete" data-action="delete">Delete</button>
          </div>
        </div>
        <div class="item-card-meta">${esc(c.issuer)}</div>
      </div>`,
    createNew: (id) => ({ id, title: "", issuer: "", icon: "🏅", description: "", credentialUrl: "", visible: true }),
    renderEditForm: (c) => `
      <div class="form-row">
        <div class="form-group"><label>Title</label><input type="text" id="edit-title" value="${esc(c.title)}"></div>
        <div class="form-group"><label>Icon (emoji)</label><input type="text" id="edit-icon" value="${esc(c.icon)}"></div>
      </div>
      <div class="form-group"><label>Issuer</label><input type="text" id="edit-issuer" value="${esc(c.issuer)}" placeholder="e.g. NPTEL — IIT Madras"></div>
      <div class="form-group"><label>Description</label><textarea id="edit-desc" rows="2">${esc(c.description)}</textarea></div>
      <div class="form-group"><label for="edit-credential-url">Credential URL</label><input type="url" id="edit-credential-url" value="${esc(c.credentialUrl)}" placeholder="https://..."></div>
    `,
    saveItem: (c, area) => {
      c.title = area.querySelector('#edit-title').value;
      c.icon = area.querySelector('#edit-icon').value;
      c.issuer = area.querySelector('#edit-issuer').value;
      c.description = area.querySelector('#edit-desc').value;
      c.credentialUrl = area.querySelector('#edit-credential-url').value.trim();
    }
  });
}

// ============ BLOG ============
function renderBlog(container) {
  renderListSection(container, 'blog', {
    sectionTitle: 'Blog Posts',
    itemName: 'Blog Post',
    emptyIcon: '📝',
    renderCard: (b) => `
      <div class="item-card" data-id="${b.id}">
        <div class="item-card-header">
          <span class="item-card-title">${b.icon} ${esc(b.title)}</span>
          <div class="item-card-actions">
            <label class="toggle-switch"><input type="checkbox" class="toggle-visible" ${b.visible?'checked':''}><span class="toggle-slider"></span></label>
            <button class="btn-edit" data-action="edit">Edit</button>
            <button class="btn-delete" data-action="delete">Delete</button>
          </div>
        </div>
        <div class="item-card-meta">${esc(b.tag)} • ${b.status === 'published' ? '🟢 Published' : '🟡 Coming Soon'}</div>
      </div>`,
    createNew: (id) => ({ id, title: "", tag: "", description: "", icon: "📝", status: "coming_soon", visible: true }),
    renderEditForm: (b) => `
      <div class="form-row">
        <div class="form-group"><label>Title</label><input type="text" id="edit-title" value="${esc(b.title)}"></div>
        <div class="form-group"><label>Icon (emoji)</label><input type="text" id="edit-icon" value="${esc(b.icon)}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>Tag / Category</label><input type="text" id="edit-tag" value="${esc(b.tag)}"></div>
        <div class="form-group"><label>Status</label>
          <select id="edit-status">
            <option value="coming_soon" ${b.status==='coming_soon'?'selected':''}>Coming Soon</option>
            <option value="published" ${b.status==='published'?'selected':''}>Published</option>
          </select>
        </div>
      </div>
      <div class="form-group"><label>Description</label><textarea id="edit-desc" rows="2">${esc(b.description)}</textarea></div>
    `,
    saveItem: (b, area) => {
      b.title = area.querySelector('#edit-title').value;
      b.icon = area.querySelector('#edit-icon').value;
      b.tag = area.querySelector('#edit-tag').value;
      b.status = area.querySelector('#edit-status').value;
      b.description = area.querySelector('#edit-desc').value;
    }
  });
}

// ============ CONTACT ============
function renderContact(container) {
  const c = currentData.contact;
  container.innerHTML = `
    <div class="form-section">
      <h3>Contact Information</h3>
      <div class="form-row">
        <div class="form-group"><label>Email</label><input type="email" id="contact-email" value="${esc(c.email)}"></div>
        <div class="form-group"><label>Phone</label><input type="text" id="contact-phone" value="${esc(c.phone)}"></div>
      </div>
      <div class="form-row">
        <div class="form-group"><label>GitHub URL</label><input type="url" id="contact-github" value="${esc(c.github)}"></div>
        <div class="form-group"><label>LinkedIn URL</label><input type="url" id="contact-linkedin" value="${esc(c.linkedin)}"></div>
      </div>
    </div>
  `;

  container.querySelectorAll('input').forEach(el => {
    el.addEventListener('input', () => {
      currentData.contact.email = document.getElementById('contact-email').value;
      currentData.contact.phone = document.getElementById('contact-phone').value;
      currentData.contact.github = document.getElementById('contact-github').value;
      currentData.contact.linkedin = document.getElementById('contact-linkedin').value;
    });
  });
}

// ============ UTILITY ============
function esc(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}
