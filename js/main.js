const CONFIG = {
  sysTag: "// CONTACT_HUB_v1.0",
  name:   "Santiago Patiño Torres",
  role:   "Full Stack Developer · Junior",
  tags:   ["WebDev"],
  links: [
    {
      label:      "GitHub",
      id:         "SRC_REPO",
      logo:       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
      logoFilter: "invert(1) brightness(1.8) sepia(1) hue-rotate(95deg) saturate(4)",
      url:        "https://github.com/SANTPT",
      active:     true,
      type:       "link"
    },
    {
      label:      "LinkedIn",
      id:         "NET_PROFILE",
      logo:       "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg",
      logoFilter: "",
      url:        "https://www.linkedin.com/in/ingsantpatino/",
      active:     true,
      type:       "link"
    },
    {
      label:  "Portfolio",
      id:     "PRJ_SHOWCASE",
      logo:   null,
      url:    null,
      active: true,
      type:   "portfolio",
      portfolios: [
        { category: "WebDev", url: "#", active: true }
      ]
    }
  ]
};

const bookSvg = `<svg viewBox="0 0 84 104" width="84" height="84" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="4" width="74" height="100" rx="5" fill="#3d1f08" opacity="0.45"/>
  <rect x="4" y="2" width="74" height="100" rx="5" fill="#6B3A2A" opacity="0.6"/>
  <rect x="0" y="0" width="76" height="100" rx="5" fill="#C1693A"/>
  <rect x="0" y="0" width="15" height="100" rx="4" fill="#8B3A1A"/>
  <rect x="13" y="0" width="3" height="100" fill="#2e1008"/>
  <rect x="21" y="13" width="44" height="6" rx="3" fill="#fff" opacity="0.18"/>
  <rect x="21" y="26" width="34" height="6" rx="3" fill="#fff" opacity="0.18"/>
  <rect x="21" y="39" width="40" height="6" rx="3" fill="#fff" opacity="0.18"/>
  <rect x="21" y="63" width="44" height="22" rx="3" fill="#8B3A1A" opacity="0.45"/>
  <polygon points="33,74 34.5,69.5 36,74 40.5,74 37,77 38.5,81.5 34.5,78.5 30.5,81.5 32,77 28.5,74" fill="#F4C542"/>
  <polygon points="43,74 44.5,69.5 46,74 50.5,74 47,77 48.5,81.5 44.5,78.5 40.5,81.5 42,77 38.5,74" fill="#F4C542"/>
  <polygon points="53,74 54.5,69.5 56,74 60.5,74 57,77 58.5,81.5 54.5,78.5 50.5,81.5 52,77 48.5,74" fill="#F4C542"/>
</svg>`;

document.getElementById('sys-tag').textContent  = CONFIG.sysTag;
document.getElementById('hub-name').textContent = CONFIG.name;
document.getElementById('hub-role').textContent = CONFIG.role;

CONFIG.tags.forEach(t => {
  const s = document.createElement('span');
  s.className = 'tag';
  s.textContent = t;
  document.getElementById('hub-tags').appendChild(s);
});

const overlay      = document.getElementById('portfolio-overlay');
const overlayItems = document.getElementById('overlay-items');

document.getElementById('overlay-close').onclick = () => overlay.classList.remove('active');
overlay.addEventListener('click', e => {
  if (e.target === overlay) overlay.classList.remove('active');
});

function openPortfolio(portfolios) {
  const active = (portfolios || []).filter(p => p.active);
  if (active.length === 1) { window.open(active[0].url, '_blank'); return; }
  overlayItems.innerHTML = '';
  if (!active.length) {
    overlayItems.innerHTML = `<p class="overlay-empty">// SIN ENTRADAS ACTIVAS</p>`;
  } else {
    active.forEach(p => {
      const row = document.createElement('div');
      row.className = 'overlay-item';
      row.innerHTML = `
        <span class="overlay-cat">${p.category}</span>
        <a class="overlay-link" href="${p.url}" target="_blank" rel="noopener">[ ACCEDER ]</a>`;
      overlayItems.appendChild(row);
    });
  }
  overlay.classList.add('active');
}

const grid = document.getElementById('cards-grid');
CONFIG.links.forEach(link => {
  const card = document.createElement('div');
  card.className = 'card' + (!link.active ? ' disabled' : '');

  card.innerHTML = `
    <div class="card-inner">
      <div class="card-front">
        <div class="card-corner tl"></div>
        <div class="card-corner tr"></div>
        <div class="card-corner bl"></div>
        <div class="card-corner br"></div>
        <div class="card-logo-wrap">
          ${link.logo
            ? `<img src="${link.logo}" alt="${link.label}" style="filter:${link.logoFilter || ''}">`
            : bookSvg}
        </div>
        <span class="card-label">${link.label}</span>
        <span class="card-id">[${link.id}]</span>
      </div>
      <div class="card-back">
        <div class="card-corner tl"></div>
        <div class="card-corner tr"></div>
        <div class="card-corner bl"></div>
        <div class="card-corner br"></div>
        <span class="card-label" style="margin-bottom:6px">${link.label}</span>
        <span class="card-desc">${link.type === 'portfolio' ? 'Proyectos por categoría' : link.url}</span>
        <span class="card-arrow">&#8599;</span>
      </div>
    </div>`;

  if (link.type === 'portfolio' && link.active) {
    card.onclick = () => openPortfolio(link.portfolios);
  } else if (link.type === 'link' && link.active) {
    card.onclick = () => window.open(link.url, '_blank');
  }

  grid.appendChild(card);
});