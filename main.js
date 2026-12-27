import { resumeData } from './src/data.js';

// Render About
document.querySelector('#about').innerHTML = `
    <div class="section-header">
        <span>ABOUT</span>
        <span class="section-label">OVERVIEW</span>
    </div>
    <div class="about-body">
        ${resumeData.summary.split('\n\n').map(p => `<p>${p}</p>`).join('')}
    </div>
`;

// Render Skills / Stack
const skillsContainer = document.querySelector('#skills');
skillsContainer.innerHTML = `
    <div class="section-header">
        <span>STACK</span>
        <span class="section-label">CORE CAPABILITIES</span>
    </div>
    <div class="skills-grid">
        ${resumeData.skills.map((group, idx) => `
            <div class="skill-card">
                <div class="skill-card-header">
                    <span class="skill-index">${String(idx + 1).padStart(2, '0')}</span>
                    <h3 class="skill-card-title">${group.category}</h3>
                </div>
                <div class="skill-tags">
                    ${group.items.map(item => `<span class="skill-tag">${item}</span>`).join('')}
                </div>
            </div>
        `).join('')}
    </div>
`;

// Render Projects
const projectsContainer = document.querySelector('#projects');
const projectsHTML = resumeData.projects.map(p => `
    <article class="project-card" role="button" tabindex="0" data-project-id="${p.id}" aria-label="Open details for ${p.title}">
        <div class="card-header">
            <span class="project-id">${p.id}</span>
            <span class="card-cta">${p.ctaLabel || 'INSPECT ↗'}</span>
        </div>
        <h3 class="project-title">${p.title}</h3>
        <div class="project-tech">// ${p.tech}</div>
        <div class="project-desc">${p.description}</div>
        <div class="project-stats">
            ${p.stats.map(s => `
                <div class="stat-item">
                    <span class="stat-label">${s.label}</span>
                    <span class="stat-value">${s.value}</span>
                </div>
            `).join('')}
        </div>
    </article>
`).join('');

projectsContainer.innerHTML = `
    <div class="section-header">
        <span>PROJECTS</span>
        <span class="section-label">SELECTED WORK</span>
    </div>
    <div class="projects-grid">
        ${projectsHTML}
    </div>
`;

// Render Monochrome SVG Diagram for AI Gateway Blueprint
function renderAiGatewayDiagram() {
    return `
    <div class="modal-diagram" role="img" aria-label="Enterprise AI Gateway and Durable Agent Architecture Diagram">
      <svg viewBox="0 0 920 340" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="'JetBrains Mono', monospace">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#000000" />
          </marker>
        </defs>

        <!-- Background Grid Frame -->
        <rect x="1" y="1" width="918" height="338" fill="#ffffff" stroke="#000000" stroke-width="1.5" />

        <!-- Top Label Bar -->
        <rect x="1" y="1" width="918" height="28" fill="#000000" />
        <text x="16" y="19" fill="#ffffff" font-size="11" font-weight="700" letter-spacing="1.2">REFERENCE ARCHITECTURE // MULTI-TENANT AI GATEWAY &amp; DURABLE AGENTS (AWS EKS)</text>

        <!-- Column 1: Clients & Squads -->
        <rect x="24" y="64" width="150" height="148" fill="#f7f7f7" stroke="#000000" stroke-width="1.2" stroke-dasharray="4 3" />
        <text x="99" y="84" text-anchor="middle" font-size="10" font-weight="700">DELIVERY TEAMS</text>
        <rect x="38" y="98" width="122" height="30" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="99" y="117" text-anchor="middle" font-size="10">Internal Squads</text>
        <rect x="38" y="136" width="122" height="30" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="99" y="155" text-anchor="middle" font-size="10">Client Solutions</text>
        <rect x="38" y="174" width="122" height="26" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="99" y="191" text-anchor="middle" font-size="9">Virtual Keys</text>

        <!-- Arrow 1 -> 2 -->
        <line x1="174" y1="138" x2="216" y2="138" stroke="#000000" stroke-width="1.5" marker-end="url(#arrow)" />
        <text x="195" y="128" text-anchor="middle" font-size="8">RBAC</text>

        <!-- Column 2: LiteLLM AI Gateway -->
        <rect x="220" y="54" width="210" height="168" fill="#ffffff" stroke="#000000" stroke-width="2" />
        <rect x="220" y="54" width="210" height="28" fill="#000000" />
        <text x="325" y="72" text-anchor="middle" fill="#ffffff" font-size="10.5" font-weight="700">AI GATEWAY (LITELLM)</text>
        <rect x="236" y="96" width="178" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="325" y="113" text-anchor="middle" font-size="9.5">Project-Under-Team Tenancy</text>
        <rect x="236" y="130" width="178" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="325" y="147" text-anchor="middle" font-size="9.5">Bedrock Guardrails &amp; Quotas</text>
        <rect x="236" y="164" width="178" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="325" y="181" text-anchor="middle" font-size="9.5">Model Pinning &amp; Routing</text>
        <text x="325" y="210" text-anchor="middle" font-size="8.5" fill="#555555">AWS EKS &middot; Helm &middot; Terraform</text>

        <!-- Arrows 2 -> 3 (Providers) -->
        <line x1="430" y1="98" x2="476" y2="98" stroke="#000000" stroke-width="1.5" marker-end="url(#arrow)" />
        <line x1="430" y1="138" x2="476" y2="138" stroke="#000000" stroke-width="1.5" marker-end="url(#arrow)" />
        <line x1="430" y1="178" x2="476" y2="178" stroke="#000000" stroke-width="1.5" marker-end="url(#arrow)" />

        <!-- Column 3: Model Providers -->
        <rect x="480" y="64" width="150" height="148" fill="#f7f7f7" stroke="#000000" stroke-width="1.2" stroke-dasharray="4 3" />
        <text x="555" y="82" text-anchor="middle" font-size="10" font-weight="700">MODEL PROVIDERS</text>
        <rect x="494" y="88" width="122" height="26" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="555" y="105" text-anchor="middle" font-size="9.5">Amazon Bedrock</text>
        <rect x="494" y="124" width="122" height="26" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="555" y="141" text-anchor="middle" font-size="9.5">AWS SageMaker</text>
        <rect x="494" y="160" width="122" height="26" fill="#ffffff" stroke="#000000" stroke-width="1.2" />
        <text x="555" y="177" text-anchor="middle" font-size="9.5">External LLM APIs</text>

        <!-- Column 4: Durable Agent Runtime -->
        <rect x="668" y="54" width="228" height="168" fill="#ffffff" stroke="#000000" stroke-width="1.8" />
        <rect x="668" y="54" width="228" height="28" fill="#222222" />
        <text x="782" y="72" text-anchor="middle" fill="#ffffff" font-size="10" font-weight="700">DURABLE AGENT RUNTIME</text>
        <rect x="684" y="96" width="196" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="782" y="113" text-anchor="middle" font-size="9.5">Temporal Workers (RDS)</text>
        <rect x="684" y="130" width="196" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="782" y="147" text-anchor="middle" font-size="9.5">Retries &middot; HITL &middot; Sandboxing</text>
        <rect x="684" y="164" width="196" height="26" fill="#f4f4f4" stroke="#000000" stroke-width="1" />
        <text x="782" y="181" text-anchor="middle" font-size="9.5">MCP Servers &amp; Memory</text>
        <text x="782" y="210" text-anchor="middle" font-size="8.5" fill="#555555">Gateway-Only Egress Isolation</text>

        <!-- Bidirectional Link Providers <-> Agent Runtime (via dashed egress line below) -->
        <path d="M 782 222 L 782 246 L 325 246 L 325 224" fill="none" stroke="#000000" stroke-width="1.3" stroke-dasharray="5 3" marker-end="url(#arrow)" />
        <rect x="468" y="236" width="190" height="18" fill="#ffffff" />
        <text x="563" y="249" text-anchor="middle" font-size="8.5" font-weight="700">ALL INFERENCE VIA GATEWAY</text>

        <!-- Bottom Bar: Observability & Governance -->
        <rect x="24" y="268" width="872" height="52" fill="#f4f4f4" stroke="#000000" stroke-width="1.5" />
        <text x="44" y="290" font-size="10" font-weight="700">OBSERVABILITY, EVALS &amp; DELIVERY</text>
        <rect x="290" y="279" width="136" height="28" fill="#ffffff" stroke="#000000" stroke-width="1" />
        <text x="358" y="297" text-anchor="middle" font-size="9.5">Langfuse Tracing</text>
        <rect x="440" y="279" width="144" height="28" fill="#ffffff" stroke="#000000" stroke-width="1" />
        <text x="512" y="297" text-anchor="middle" font-size="9.5">ClickHouse Analytics</text>
        <rect x="598" y="279" width="136" height="28" fill="#ffffff" stroke="#000000" stroke-width="1" />
        <text x="666" y="297" text-anchor="middle" font-size="9.5">Agent Memory Evals</text>
        <rect x="748" y="279" width="134" height="28" fill="#ffffff" stroke="#000000" stroke-width="1" />
        <text x="815" y="297" text-anchor="middle" font-size="9.5">Jenkins / Terraform</text>

        <!-- Vertical Telemetry Arrow -->
        <line x1="275" y1="222" x2="275" y2="266" stroke="#000000" stroke-width="1.3" marker-end="url(#arrow)" />
        <text x="242" y="250" text-anchor="middle" font-size="8">TRACES</text>
      </svg>
    </div>
    `;
}

// Modal Logic
const modal = document.getElementById('project-modal');
const modalBody = document.getElementById('modal-body');
const closeModalBtn = document.querySelector('.close-modal');
let lastTriggerEl = null;

function openProjectModal(projectId, triggerEl) {
    const project = resumeData.projects.find(p => p.id === projectId);
    if (!project) return;

    lastTriggerEl = triggerEl || null;
    let mediaContent = '';

    if (project.video) {
        mediaContent = `
            <div class="modal-media-container">
                <video autoplay loop muted playsinline controls class="modal-video">
                    <source src="${project.video}" type="video/mp4">
                    Your browser does not support the video tag.
                </video>
            </div>
        `;
    } else if (project.diagram === 'ai-gateway') {
        mediaContent = renderAiGatewayDiagram();
    } else if (project.images && project.images.length > 0) {
        const galleryClass = project.galleryLayout === 'wide'
            ? 'modal-gallery-wide'
            : (project.images.length === 3 ? 'modal-gallery-portrait' : '');
        mediaContent = `
            <div class="modal-gallery ${galleryClass}">
                ${project.images.map(img => `
                    <figure class="modal-figure">
                        <img src="${img.src}" alt="${img.caption}" loading="lazy" />
                        <figcaption>${img.caption}</figcaption>
                    </figure>
                `).join('')}
            </div>
        `;
    }

    const linkMarkup = project.link
        ? `<a href="${project.link.url}" target="_blank" rel="noopener noreferrer" class="modal-link-btn">${project.link.label}</a>`
        : '';

    modalBody.innerHTML = `
        <div class="modal-header-row">
            <div>
                <div class="modal-project-id">PROJECT ${project.id}</div>
                <h2 id="modal-title" class="modal-title">${project.title}</h2>
                <div class="modal-tech">// ${project.tech}</div>
            </div>
            ${linkMarkup}
        </div>
        ${mediaContent}
        <div class="modal-description">${project.description}</div>
        <div class="modal-stats">
            ${project.stats.map(s => `
                <div class="stat-item">
                    <span class="stat-label">${s.label}</span>
                    <span class="stat-value">${s.value}</span>
                </div>
            `).join('')}
        </div>
    `;

    const videoEl = modalBody.querySelector('video');
    if (videoEl) {
        videoEl.addEventListener('loadedmetadata', function () {
            if (this.videoHeight > this.videoWidth) {
                this.classList.add('portrait');
                this.parentElement.classList.add('portrait');
            }
        });
    }

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    closeModalBtn.focus();
}

function closeModalHandler() {
    if (modal.classList.contains('hidden')) return;

    const activeVideo = modalBody.querySelector('video');
    if (activeVideo) {
        activeVideo.pause();
    }

    modal.classList.add('hidden');
    document.body.style.overflow = '';

    if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
        lastTriggerEl = null;
    }
}

closeModalBtn.addEventListener('click', closeModalHandler);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModalHandler();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModalHandler();
    }
});

// Add click & keyboard listeners to project cards
document.querySelectorAll('.project-card').forEach(card => {
    const projectId = card.dataset.projectId;
    card.addEventListener('click', () => openProjectModal(projectId, card));
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProjectModal(projectId, card);
        }
    });
});

// Render Experience
const xpContainer = document.querySelector('#experience');
const xpHTML = resumeData.experience.map(job => `
    <div class="timeline-item">
        <div class="role-header">
            <h3 class="role-title">${job.role}</h3>
            <div class="role-meta">${job.company} | ${job.period}</div>
            <div class="role-tech">[Stack: ${job.tech}]</div>
        </div>
        <div class="role-keywords">
            ${job.details.map(d => `<span class="keyword-tag">${d}</span>`).join('')}
        </div>
    </div>
`).join('');

xpContainer.innerHTML = `
    <div class="section-header">
        <span>TRACE</span>
        <span class="section-label">EXPERIENCE &amp; EDUCATION</span>
    </div>
    <div class="timeline">
        ${xpHTML}
    </div>
`;

// Render Contact
document.querySelector('#contact').innerHTML = `
    <div class="section-header contact-header">
        <span>INITIATE CONTACT</span>
    </div>
    <p class="contact-meta">${resumeData.location} &middot; Open to Lead AI, Platform &amp; Engineering Leadership conversations</p>
    <div class="contact-links">
        <a href="mailto:${resumeData.contact.email}" class="contact-link">EMAIL</a>
        <a href="${resumeData.contact.linkedin}" target="_blank" rel="noopener noreferrer" class="contact-link">LINKEDIN</a>
        <a href="${resumeData.contact.github}" target="_blank" rel="noopener noreferrer" class="contact-link">GITHUB</a>
    </div>
`;
