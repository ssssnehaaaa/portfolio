/**
 * Farzana Easmin Sneha — Dynamic ATS-Compliant CV Generator
 * Automatically syncs with assets/js/portfolio-data.js and admin.html updates.
 * Generates an executive, print-ready, publication-grade A4 PDF resume on demand.
 */

(function () {
  'use strict';

  function esc(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  function getFreshPortfolioData() {
    if (typeof getPortfolioData === 'function') {
      return getPortfolioData();
    }
    try {
      const stored = localStorage.getItem('farzana_portfolio_data');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return null;
  }

  function buildCvHtml(data) {
    if (!data) return '<p>No resume data available.</p>';

    const p = data.profile || {};
    const edu = data.academics || {};
    const exp = data.experience || {};
    const skills = data.skills || {};
    const projects = data.projects || [];
    const certs = data.certificates || [];

    // Format skills
    const coreSkills = (skills.core || []).map(s => typeof s === 'object' ? s.name : s).join(' · ');
    const aiSkills = (skills.ai || []).map(s => typeof s === 'object' ? s.name : s).join(' · ');
    const webSkills = (skills.web || []).map(s => typeof s === 'object' ? s.name : s).join(' · ');
    const langSkills = (skills.languages || []).map(s => typeof s === 'object' ? `${s.name} (${s.level || 'Fluent'})` : s).join(' · ');
    const softSkills = (skills.softSkills || []).join(' · ');

    // Format projects
    let projectsHtml = '';
    if (projects.length > 0) {
      projectsHtml = projects.map(proj => `
        <div class="cv-item">
          <div class="cv-item-header">
            <span class="cv-item-title">${esc(proj.title)}</span>
            <span class="cv-item-date">${esc(proj.category || 'Software')}</span>
          </div>
          <div class="cv-item-sub">${esc(proj.tagline || '')}</div>
          <p class="cv-item-desc">${esc(proj.desc || '')}</p>
          ${proj.tech && proj.tech.length ? `<div class="cv-tags"><strong>Tech:</strong> ${esc(proj.tech.join(', '))}</div>` : ''}
          ${proj.github ? `<div class="cv-link"><a href="${esc(proj.github)}" target="_blank">${esc(proj.github)}</a></div>` : ''}
        </div>
      `).join('');
    } else {
      projectsHtml = `
        <div class="cv-item">
          <div class="cv-item-header">
            <span class="cv-item-title">Engineering Problem Solving &amp; Algorithmic Builds</span>
            <span class="cv-item-date">2024 – Present</span>
          </div>
          <p class="cv-item-desc">Focused on C/C++ memory management, low-level data structures (linked lists, trees, graphs), and agentic AI integration. Code repositories actively documented on GitHub (@ssssnehaaaa).</p>
        </div>
      `;
    }

    // Format certifications
    let certsHtml = certs.map(c => `
      <div class="cv-item-compact">
        <div class="cv-item-header">
          <span class="cv-item-title">${esc(c.title)}</span>
          <span class="cv-item-date">${esc(c.date)}</span>
        </div>
        <div class="cv-item-sub">${esc(c.issuer)}</div>
      </div>
    `).join('');

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Farzana Easmin Sneha — Curriculum Vitae</title>
        <style>
          @page {
            size: A4;
            margin: 12mm 14mm 14mm 14mm;
          }
          * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
          }
          body {
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            color: #000000;
            background: #ffffff;
            font-size: 10pt;
            line-height: 1.45;
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }
          .cv-container {
            max-width: 800px;
            margin: 0 auto;
            padding: 10px 0;
          }
          .cv-header {
            text-align: center;
            border-bottom: 2px solid #000000;
            padding-bottom: 12px;
            margin-bottom: 14px;
          }
          .cv-name {
            font-size: 21pt;
            font-weight: 800;
            letter-spacing: -0.02em;
            color: #000000;
            text-transform: uppercase;
            margin-bottom: 4px;
          }
          .cv-headline {
            font-size: 11pt;
            font-weight: 600;
            color: #555555;
            margin-bottom: 6px;
          }
          .cv-contact {
            font-size: 9pt;
            color: #333333;
            display: flex;
            justify-content: center;
            flex-wrap: wrap;
            gap: 12px;
          }
          .cv-contact a {
            color: #000000;
            text-decoration: none;
          }
          .cv-section {
            margin-bottom: 13px;
          }
          .cv-section-title {
            font-size: 11pt;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            color: #000000;
            border-bottom: 1px solid #cccccc;
            padding-bottom: 3px;
            margin-bottom: 8px;
          }
          .cv-item {
            margin-bottom: 10px;
          }
          .cv-item-compact {
            margin-bottom: 6px;
          }
          .cv-item-header {
            display: flex;
            justify-content: space-between;
            align-items: baseline;
          }
          .cv-item-title {
            font-weight: 700;
            font-size: 10pt;
            color: #000000;
          }
          .cv-item-date {
            font-size: 9pt;
            color: #555555;
            font-weight: 500;
          }
          .cv-item-sub {
            font-size: 9.5pt;
            color: #555555;
            font-weight: 600;
            margin-bottom: 3px;
          }
          .cv-item-desc {
            font-size: 9.5pt;
            color: #222222;
            line-height: 1.4;
          }
          .cv-skills-grid {
            display: grid;
            grid-template-columns: 140px 1fr;
            gap: 4px 10px;
            font-size: 9.5pt;
          }
          .cv-skill-label {
            font-weight: 700;
            color: #555555;
          }
          .cv-skill-val {
            color: #000000;
          }
          .cv-tags {
            font-size: 8.5pt;
            color: #555555;
            margin-top: 2px;
          }
          .cv-link a {
            font-size: 8.5pt;
            color: #000000;
            text-decoration: underline;
          }
          @media print {
            body { padding: 0; }
            .no-print { display: none !important; }
          }
        </style>
      </head>
      <body>
        <div class="cv-container">
          <!-- Header -->
          <header class="cv-header">
            <h1 class="cv-name">${esc(p.name || 'Farzana Easmin Sneha')}</h1>
            <div class="cv-headline">${esc(p.headline || 'Aspiring AI Engineer & Computer Science Undergraduate')}</div>
            <div class="cv-contact">
              <span>📍 Mirpur-14, Dhaka-1206, Bangladesh</span>
              <span>✉️ ${esc(p.email || 'farzanasneha161@gmail.com')}</span>
              <span>🔗 linkedin.com/in/farzana-easmin-sneha</span>
              <span>💻 github.com/ssssnehaaaa</span>
            </div>
          </header>

          <!-- Profile Summary -->
          <section class="cv-section">
            <h2 class="cv-section-title">Professional Summary</h2>
            <p class="cv-item-desc">${esc(p.bio || p.bioDescription || 'Computer Science undergraduate at Daffodil International University with a strong academic background (HSC Science GPA 5.00/5.00). Focused on Artificial Intelligence, machine learning workflows, and systems programming in C & C++. Experienced in team coordination, digital brand communication, and hackathon project showcasing. Seeking software and AI engineering opportunities.')}</p>
          </section>

          <!-- Education -->
          <section class="cv-section">
            <h2 class="cv-section-title">Education</h2>
            <div class="cv-item">
              <div class="cv-item-header">
                <span class="cv-item-title">BSc in Computer Science and Engineering</span>
                <span class="cv-item-date">July 2023 – Expected April 2027</span>
              </div>
              <div class="cv-item-sub">Daffodil International University (DIU), Dhaka</div>
              <p class="cv-item-desc">Current CGPA: <strong>${esc(edu.diu && edu.diu.cgpa ? edu.diu.cgpa : '3.35')} / 4.00</strong>. Coursework: Structured Programming (C), OOP (C++), Data Structures, Algorithms, Discrete Mathematics, AI Foundations.</p>
            </div>

            <div class="cv-item">
              <div class="cv-item-header">
                <span class="cv-item-title">Higher Secondary Certificate (HSC) — Science</span>
                <span class="cv-item-date">Graduated 2022</span>
              </div>
              <div class="cv-item-sub">Dhaka Commerce College (DCC), Dhaka</div>
              <p class="cv-item-desc">Result: <strong>GPA 5.00 out of 5.00 (A+)</strong>. Strong academic grounding in Advanced Mathematics, Physics, and Chemistry.</p>
            </div>
          </section>

          <!-- Technical & Applied Skills -->
          <section class="cv-section">
            <h2 class="cv-section-title">Technical &amp; Professional Competencies</h2>
            <div class="cv-skills-grid">
              ${coreSkills ? `<div class="cv-skill-label">Core Engineering:</div><div class="cv-skill-val">${esc(coreSkills)}</div>` : ''}
              ${aiSkills ? `<div class="cv-skill-label">AI &amp; Productivity:</div><div class="cv-skill-val">${esc(aiSkills)}</div>` : ''}
              ${webSkills ? `<div class="cv-skill-label">Web Technologies:</div><div class="cv-skill-val">${esc(webSkills)}</div>` : ''}
              ${langSkills ? `<div class="cv-skill-label">Spoken Languages:</div><div class="cv-skill-val">${esc(langSkills)}</div>` : ''}
              ${softSkills ? `<div class="cv-skill-label">Soft Skills:</div><div class="cv-skill-val">${esc(softSkills)}</div>` : ''}
            </div>
          </section>

          <!-- Industry Experience -->
          <section class="cv-section">
            <h2 class="cv-section-title">Industry Experience</h2>
            <div class="cv-item">
              <div class="cv-item-header">
                <span class="cv-item-title">${esc(exp.role || 'Marketing Executive & Social Media Manager')}</span>
                <span class="cv-item-date">May 2024 – Present</span>
              </div>
              <div class="cv-item-sub">${esc(exp.company || 'Khobora Khobor')} · <a href="${esc(exp.url || 'https://www.kkhobor.com/')}" target="_blank">${esc(exp.url || 'kkhobor.com')}</a></div>
              <p class="cv-item-desc">${esc(exp.desc || 'Spearheading digital content strategy, audience engagement, and multi-channel publication. Coordinating editorial schedules, monitoring engagement metrics, and bridging digital operations with community outreach.')}</p>
              ${exp.tags && exp.tags.length ? `<div class="cv-tags"><strong>Focus Areas:</strong> ${esc(exp.tags.join(', '))}</div>` : ''}
            </div>
          </section>

          <!-- Projects -->
          <section class="cv-section">
            <h2 class="cv-section-title">Projects &amp; Software Implementations</h2>
            ${projectsHtml}
          </section>

          <!-- Certifications & Awards -->
          <section class="cv-section">
            <h2 class="cv-section-title">Honors, Certifications &amp; Hackathons</h2>
            ${certsHtml}
          </section>
        </div>
      </body>
      </html>
    `;
  }

  function downloadCvPdf() {
    const data = getFreshPortfolioData();
    if (!data) {
      alert("Unable to load portfolio data. Please try again.");
      return;
    }

    const cvHtml = buildCvHtml(data);
    const printWindow = window.open('', '_blank', 'width=900,height=800');
    if (!printWindow) {
      alert("Please allow popups for this site to generate your PDF resume.");
      return;
    }

    printWindow.document.open();
    printWindow.document.write(cvHtml);
    printWindow.document.close();

    printWindow.onload = function () {
      setTimeout(function () {
        printWindow.focus();
        printWindow.print();
      }, 350);
    };
  }

  // Attach globally
  window.generateDynamicCV = downloadCvPdf;
  window.buildCvHtml = buildCvHtml;

  // Bind to any .btn-cv or #downloadCvBtn buttons on page
  function bindCvButtons() {
    document.querySelectorAll('.btn-cv, #downloadCvBtn, .download-cv-action').forEach(btn => {
      btn.removeEventListener('click', downloadCvPdf);
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        downloadCvPdf();
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindCvButtons);
  } else {
    bindCvButtons();
  }
})();
