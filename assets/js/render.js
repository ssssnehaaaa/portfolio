/**
 * Fills the Projects and Certifications sections from assets/js/portfolio-data.js
 * (or from what you saved in admin.html), then starts the certificate scroll story.
 */

/* Dynamic Integration */
function renderDynamicContent() {
  const data = typeof getPortfolioData === 'function' ? getPortfolioData() : null;
  if (!data) return;

  if (data.profile) {
    const statusText = document.getElementById('heroStatusBadge');
    if (statusText) statusText.textContent = data.profile.statusBadge || 'Open for AI Engineer Internships & Tech Roles';

    const bioHead = document.getElementById('heroSubtitle');
    if (bioHead) bioHead.innerHTML = `Computer Science undergraduate at <strong>${escapeHtml(data.profile.institution)}</strong>. Focused on <strong>Artificial Intelligence</strong>, machine learning workflows, and robust software engineering in <strong>C &amp; C++</strong>.`;

    const bioDesc = document.getElementById('heroDesc');
    if (bioDesc) bioDesc.textContent = data.profile.bioDescription;

    const emailLinks = document.querySelectorAll('.dynamic-email-link');
    emailLinks.forEach(el => {
      el.href = `mailto:${data.profile.email}`;
      if (el.tagName === 'A' && el.classList.contains('detail-value')) {
        el.textContent = data.profile.email;
      }
    });

    const copyBtns = document.querySelectorAll('.copy-email-btn');
    copyBtns.forEach(el => el.setAttribute('data-email', data.profile.email));

    const githubLinks = document.querySelectorAll('.dynamic-github-link');
    githubLinks.forEach(el => el.href = data.profile.github);

    const linkedinLinks = document.querySelectorAll('.dynamic-linkedin-link');
    linkedinLinks.forEach(el => el.href = data.profile.linkedin);

    const locEl = document.getElementById('contactLocation');
    if (locEl) locEl.textContent = data.profile.location;
  }

  if (data.academics) {
    const diuCgpa = document.getElementById('diuCgpaBadge');
    if (diuCgpa) diuCgpa.textContent = `CGPA ${data.academics.diu.cgpa}`;
    const diuChip = document.getElementById('diuCgpaChip');
    if (diuChip) diuChip.innerHTML = `${data.academics.diu.cgpa}<small>/4.00</small>`;

    const dccGpa = document.getElementById('dccGpaBadge');
    if (dccGpa) dccGpa.textContent = `GPA ${data.academics.dcc.gpa}`;
    const dccChip = document.getElementById('dccGpaChip');
    if (dccChip) dccChip.innerHTML = `${data.academics.dcc.gpa.split(' ')[0]}<small>/5.00</small>`;
  }

  renderDynamicSkills(data.skills || null);
  renderDynamicExperience(data.experience || null);
  renderDynamicProjects(data.projects || []);
  renderDynamicCertificates(data.certificates || []);
}


function renderDynamicSkills(skills) {
  if (!skills) return;

  // 1. Core Systems & Programming
  const coreEl = document.getElementById('skillsCoreList');
  if (coreEl && skills.core && skills.core.length) {
    coreEl.innerHTML = skills.core.map(s => {
      const isObj = typeof s === 'object' && s !== null;
      const name = isObj ? s.name : s;
      const detail = isObj && s.detail ? s.detail : '';
      const isPrimary = isObj && s.primary;
      return `
        <div class="skill-pill ${isPrimary ? 'primary-pill' : ''}">
          <span class="pill-name">${escapeHtml(name)}</span>
          ${detail ? `<span class="pill-detail">${escapeHtml(detail)}</span>` : ''}
        </div>
      `;
    }).join('');
  }

  // 2. AI & Productivity Tooling
  const aiEl = document.getElementById('skillsAiList');
  if (aiEl && skills.ai && skills.ai.length) {
    aiEl.innerHTML = skills.ai.map(s => {
      const isObj = typeof s === 'object' && s !== null;
      const name = isObj ? s.name : s;
      const detail = isObj && s.detail ? s.detail : '';
      const isPrimary = isObj && s.primary;
      return `
        <div class="skill-pill ${isPrimary ? 'primary-pill' : ''}">
          <span class="pill-name">${escapeHtml(name)}</span>
          ${detail ? `<span class="pill-detail">${escapeHtml(detail)}</span>` : ''}
        </div>
      `;
    }).join('');
  }

  // 3. Web Engineering
  const webEl = document.getElementById('skillsWebList');
  if (webEl && skills.web && skills.web.length) {
    webEl.innerHTML = skills.web.map(s => {
      const isObj = typeof s === 'object' && s !== null;
      const name = isObj ? s.name : s;
      const detail = isObj && s.detail ? s.detail : '';
      const isPrimary = isObj && s.primary;
      return `
        <div class="skill-pill ${isPrimary ? 'primary-pill' : ''}">
          <span class="pill-name">${escapeHtml(name)}</span>
          ${detail ? `<span class="pill-detail">${escapeHtml(detail)}</span>` : ''}
        </div>
      `;
    }).join('');
  }

  // 4. Spoken Languages
  const langEl = document.getElementById('skillsLanguagesList');
  if (langEl && skills.languages && skills.languages.length) {
    langEl.innerHTML = skills.languages.map(l => {
      const name = typeof l === 'object' ? l.name : l;
      const level = typeof l === 'object' ? (l.level || 'Fluent') : 'Fluent';
      const percent = typeof l === 'object' ? (l.percent || 100) : 100;
      return `
        <div class="lang-item">
          <div class="lang-info">
            <span class="lang-name">${escapeHtml(name)}</span>
            <span class="lang-level">${escapeHtml(level)}</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-width="${percent}%" style="width: ${percent}%;"></div>
          </div>
        </div>
      `;
    }).join('');
  }

  // 5. Soft Skills
  const softEl = document.getElementById('softSkillsList');
  if (softEl && skills.softSkills && skills.softSkills.length) {
    softEl.innerHTML = skills.softSkills.map(s => `
      <span class="mini-tag">${escapeHtml(s)}</span>
    `).join('');
  }
}

function renderDynamicExperience(exp) {
  if (!exp) return;
  const roleEl = document.getElementById('expRoleText');
  if (roleEl && exp.role) roleEl.textContent = exp.role;

  const compEl = document.getElementById('expCompanyName');
  if (compEl && exp.company) compEl.textContent = exp.company;

  const linkEl = document.getElementById('expCompanyLink');
  if (linkEl && exp.url) linkEl.href = exp.url;

  const descEl = document.getElementById('expDescText');
  if (descEl && exp.desc) descEl.textContent = exp.desc;

  const tagsEl = document.getElementById('expTagsContainer');
  if (tagsEl && exp.tags && exp.tags.length) {
    tagsEl.innerHTML = exp.tags.map(t => `<span class="tag">${escapeHtml(t)}</span>`).join('');
  }
}

function renderDynamicProjects(projects) {
  const grid = document.getElementById('projectsGrid');
  const filters = document.getElementById('projectFilters');
  if (!grid) return;

  if (projects.length === 0) {
    if (filters) filters.style.display = 'none';
    grid.innerHTML = `
      <div class="projects-empty-card spotlight-card">
        <span class="empty-status-pill">In Active Development</span>
        <h3 class="empty-headline">Technical Projects Coming Soon</h3>
        <p class="empty-paragraph">
          I am currently engineering and validating real-world AI pipelines and systems applications. Verified project repositories and live demos will be showcased here as they are deployed.
        </p>
        <div style="display: flex; justify-content: center; gap: 0.75rem; flex-wrap: wrap;">
          <a href="https://github.com/ssssnehaaaa" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            <span>Follow Progress on GitHub (@ssssnehaaaa)</span>
          </a>
        </div>
      </div>
    `;
    return;
  }

  if (filters) filters.style.display = 'flex';
  grid.innerHTML = projects.map(p => `
    <div class="project-card spotlight-card" data-category="${escapeHtml(p.category || 'ai')}">
      <div class="project-card-header">
        <div class="project-icon-box">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M7 12h10M7 8h10M7 16h6"/></svg>
        </div>
        <div class="project-status-tag ${p.status === 'Live Project' ? 'status-live' : (p.status === 'Completed' ? 'status-done' : 'status-wip')}">${escapeHtml(p.status || 'Active')}</div>
      </div>
      <div class="project-card-body">
        <h3 class="project-title">${escapeHtml(p.title)}</h3>
        <p class="project-desc">${escapeHtml(p.desc)}</p>
        ${(p.features && p.features.length) ? `
          <div class="project-features">
            ${p.features.map(f => `<div class="feature-item"><span class="feature-bullet">•</span> ${escapeHtml(f)}</div>`).join('')}
          </div>
        ` : ''}
      </div>
      <div class="project-card-footer">
        <div class="project-tech-stack">
          ${(p.tech || []).map(t => `<span class="tech-badge">${escapeHtml(t)}</span>`).join('')}
        </div>
        <div class="project-links">
          ${p.github ? `
            <a href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer" class="link-icon" title="View Source on GitHub">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>
            </a>
          ` : ''}
          ${p.demo ? `
            <a href="${escapeHtml(p.demo)}" target="_blank" rel="noopener noreferrer" class="link-icon" title="Open Live Demo">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3"/></svg>
            </a>
          ` : ''}
        </div>
      </div>
    </div>
  `).join('');

  if (typeof initProjectFilters === 'function') initProjectFilters();
  if (typeof initSpotlightCards === 'function') initSpotlightCards();
}

function renderDynamicCertificates(certs) {
  const grid = document.getElementById('certificationsGrid');
  if (!grid || !certs.length) return;

  grid.innerHTML = certs.map(c => `
    <div class="cert-card spotlight-card" 
         data-title="${escapeHtml(c.title)}" 
         data-issuer="${escapeHtml(c.issuer)}" 
         data-date="${escapeHtml(c.date)}" 
         data-img="${escapeHtml(c.img || 'assets/images/cert-ai-hackathon-2026.jpg')}"
         data-desc="${escapeHtml(c.desc || '')}">
      <div class="cert-thumb-box" title="Click to view full certificate">
        <img src="${escapeHtml(c.img || 'assets/images/cert-ai-hackathon-2026.jpg')}" alt="${escapeHtml(c.title)}" loading="lazy">
        <span class="cert-event-pill">${escapeHtml(c.tag || 'Credential')}</span>
      </div>
      <div class="cert-info">
        <span class="cert-date">${escapeHtml(c.date)} · ${escapeHtml(c.issuer.split(',')[0])}</span>
        <h3 class="cert-title">${escapeHtml(c.title)}</h3>
        <p class="cert-issuer">${escapeHtml(c.issuer)}</p>
      </div>
      <button class="btn-cert-view" aria-label="View Certificate">
        <span>View Credential</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
      </button>
    </div>
  `).join('');

  if (typeof initCertModal === 'function') initCertModal();
  if (typeof initSpotlightCards === 'function') initSpotlightCards();
  if (typeof buildCertStory === 'function') buildCertStory(certs);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, m => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[m]);
}

// Trigger dynamic render on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', renderDynamicContent);
} else {
  renderDynamicContent();
}