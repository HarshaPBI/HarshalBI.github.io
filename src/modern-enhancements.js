const linkedinUrl = 'https://www.linkedin.com/in/harshal-khairnar-838474244';

const style = document.createElement('style');
style.textContent = `
  body { font-size: 16px; }
  .hero-sub { font-size: 16px; }
  .hero-meta, .section-title p { font-size: 13px; }
  .content-section, .projects-section, .architecture-section, .contact-section { color: #24384f; }
  .job-location, .job-content li, .project-body > p, .contact-card p, .contact-details a, .contact-details span, .cert-strip p, .architecture-inner > div:first-child p, .footer > span { font-size: 13px !important; color: #465b70 !important; }
  .job-head h3, .project-body h3, .skill-panel-head h3, .cert-strip h3 { color: #18334f !important; }
  .tag-list span, .skill-pills span, .flow-node small { font-size: 10px !important; color: #4d6479 !important; }
  .project-body > p { min-height: 92px; line-height: 1.75; }
  .project-body { padding: 21px; }
  .project-art { background: linear-gradient(145deg, #eaf3f8, #e2edf4); }
  .art-kpis { gap: 7px; }
  .art-kpis span { flex: 1; display: grid; grid-template-columns: 18px 1fr; column-gap: 5px; align-items: center; padding: 6px; border: 1px solid #d9e8ed; border-radius: 5px; background: linear-gradient(145deg, #f8fcfd, #eaf6f5); }
  .art-kpis svg { width: 13px; color: #2a92a0; grid-row: span 2; }
  .art-kpis b { font-size: 6px; color: #56758a; text-transform: uppercase; letter-spacing: .35px; }
  .art-kpis small { font-size: 8px; color: #1c7f8b; font-weight: 800; }
  .aside-stat b small { display: block; margin-top: 3px; color: #9ed6d0; font-size: 8px; font-weight: 600; }
  .aside-card .section-kicker { font-size: 10px; }
  .aside-card > strong { font-size: 58px; }
  .aside-card > b { font-size: 14px; }
  .aside-card > p, .aside-stat span { font-size: 11px !important; }
  .aside-stat b { font-size: 12px !important; }
  .aside-stat b small { font-size: 10px !important; }
  .contact-details { row-gap: 12px; }
  .contact-phone-icon { width: 18px; height: 18px; display: inline-grid; place-items: center; border: 1px solid #34869a; border-radius: 50%; font-size: 11px; font-weight: 800; color: #34869a; }
  .contact-actions .contact-primary { display: none; }
  .contact-actions { min-width: 205px; }
  .topbar .resume-btn, .hero-cta .secondary-btn { display: none !important; }
  .nav-links button { font-size: 14px !important; color: #38546f !important; background: #eef4f8 !important; padding: 11px 15px !important; }
  .nav-links button:hover, .nav-links .nav-active { color: #fff !important; background: #1f6b9f !important; }
  .panel-heading h2, .focus-item b { font-size: 19px !important; color: #18334f !important; }
  .skill-row > div:first-child, .skill-row b { font-size: 13px !important; color: #38536d !important; }
  .chart-note, .focus-item p { font-size: 11px !important; color: #536b82 !important; }
  .architecture-inner h2, .architecture-inner > div:first-child p { color: #ffffff !important; }
  .architecture-inner h2 { font-size: 38px !important; }
  .architecture-inner > div:first-child p { color: #d5e3ed !important; font-size: 13px !important; }
  .flow-title, .flow-node b, .flow-node small, .flow-output span { font-size: 11px !important; }
  .flow-card .flow-node small { color: #d3e5ec !important; }
  .flow-card .flow-node b { color: #ffffff !important; }
  .flow-card .flow-title { color: #c7dce6 !important; }
  .flow-card .flow-output span { color: #bfe4de !important; }
  .topbar { position: fixed !important; top: 0; left: 0; right: 0; width: 100%; z-index: 100; }
  body { padding-top: 76px; }
  #overview, #experience, #projects, #skills, #contact { scroll-margin-top: 104px; position: relative; z-index: 1; }
  #skills { padding-bottom: 105px !important; margin-bottom: 0 !important; }
  .architecture-section { position: relative; z-index: 1; clear: both; }
  .contact-section { position: relative; z-index: 2; clear: both; margin-top: 0 !important; }
  .focus-item, .skill-row, .flow-node { transition: transform .2s ease, background .2s ease; }
  .focus-item:hover, .skill-row:hover { transform: translateX(5px); }
  .flow-node:hover { transform: translateY(-3px); background: #37627b !important; }
  .contact-phone-icon { border: 0; width: 18px; height: 18px; }
  @media (max-width: 760px) { body { padding-top: 66px; } }
  .project-card, .panel, .job-card, .skill-panel, .cert-strip, .aside-card, .contact-card, .flow-card, .kpi-card { transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease; }
  .project-card:hover, .panel:hover, .job-card:hover, .skill-panel:hover, .cert-strip:hover, .aside-card:hover, .contact-card:hover, .flow-card:hover, .kpi-card:hover { transform: translateY(-6px); box-shadow: 0 18px 38px rgba(24, 55, 84, .14); border-color: #b9d4e3; }
`;
document.head.appendChild(style);

function enhance() {
  const projectCopy = {
    'AIR Cargo Tonnage Report': 'An operational command center for airport cargo teams. It combines import, export and transit movements into one daily reporting experience so leaders can spot volume shifts, compare branches and act quickly.',
    'Revenue Analytics — Fabric Lakehouse': 'A scalable revenue intelligence foundation built on Microsoft Fabric. The medallion pipeline turns raw transactions into curated, trusted models for executive performance analysis.',
    'Power BI Embedded Portal': 'A secure analytics product experience that puts governed Power BI insights inside a business portal, giving each user the right reports and data for their role.'
  };

  document.querySelectorAll('.project-card').forEach((card, index) => {
    const title = card.querySelector('h3');
    const description = card.querySelector('.project-body > p');
    const descriptions = Object.values(projectCopy);
    if (description && descriptions[index]) description.textContent = descriptions[index];
  });

  const kpiContent = [['Volume', '12.8K'], ['Branches', '24'], ['Trend', '+18%']];
  const kpis = document.querySelector('.art-kpis');
  if (kpis && !kpis.dataset.enhanced) {
    kpis.innerHTML = kpiContent.map(([label, value], index) => `<span><b>${index === 0 ? 'VOL' : index === 1 ? 'ORG' : 'UP'}</b><b>${label}</b><small>${value}</small></span>`).join('');
    kpis.dataset.enhanced = 'true';
  }

  document.querySelectorAll('.contact-secondary').forEach(link => {
    if (link.textContent.includes('LinkedIn')) {
      link.href = `${linkedinUrl}/`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
  });

  const stats = [...document.querySelectorAll('.aside-stat')];
  stats.forEach(stat => {
    const label = stat.querySelector('span')?.textContent.trim();
    const value = stat.querySelector('b');
    if (!value) return;
    if (label === 'Education' && !value.querySelector('small')) value.innerHTML = 'MBA · NICMAR University <small>2019 — 2021</small>';
    if (label === 'Undergraduate' && !value.querySelector('small')) value.innerHTML = 'B.E. Mechanical Engineering <small>2014 — 2018</small>';
  });

  const details = document.querySelector('.contact-details');
  if (details && !details.textContent.includes('7391979648')) {
    const phone = document.createElement('a');
    phone.href = 'tel:+917391979648';
    phone.innerHTML = '<span class="contact-phone-icon">☎</span> +91-7391979648';
    details.insertBefore(phone, details.lastElementChild);
  }
  document.querySelectorAll('.contact-phone-icon').forEach(icon => {
    icon.textContent = '';
    icon.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 5h4M10.5 18.5h3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  });

  document.querySelectorAll('.aside-stat').forEach(stat => {
    if (stat.querySelector('span')?.textContent.trim() === 'Primary domain') stat.style.display = 'none';
  });

  document.querySelectorAll('.project-card').forEach((card, index) => {
    const label = card.querySelector('.project-impact span');
    if (label) label.textContent = ['BUSINESS IMPACT', 'DATA ENGINEERING IMPACT', 'SECURITY & ADOPTION'][index] || 'BUSINESS IMPACT';
  });

  setupScrollNavigation();

}

let scrollNavigationReady = false;
function setupScrollNavigation() {
  if (scrollNavigationReady) return;
  const sections = ['overview', 'experience', 'projects', 'skills', 'contact']
    .map(id => document.getElementById(id))
    .filter(Boolean);
  const buttons = [...document.querySelectorAll('.nav-links button')];
  const sectionIds = ['overview', 'experience', 'projects', 'skills', 'contact'];
  if (!sections.length || !buttons.length) return;
  scrollNavigationReady = true;

  let ticking = false;
  let lockedSection = null;
  let unlockTimer;
  const setActiveTab = current => {
    buttons.forEach(button => {
      const isActive = button.textContent.trim().toLowerCase() === current;
      button.classList.toggle('nav-active', isActive);
      if (!isActive) button.blur();
    });
  };
  const updateActiveTab = () => {
    if (lockedSection) {
      setActiveTab(lockedSection);
      ticking = false;
      return;
    }
    const marker = 150;
    let current = sections[0].id;
    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= marker) current = section.id;
    });
    setActiveTab(current);
    ticking = false;
  };

  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      const target = sectionIds[index];
      if (!target || !sections.some(section => section.id === target)) return;
      lockedSection = target;
      setActiveTab(target);
      clearTimeout(unlockTimer);
      unlockTimer = setTimeout(() => {
        lockedSection = null;
        updateActiveTab();
      }, 1400);
    });
  });
  window.addEventListener('scrollend', () => {
    if (lockedSection) {
      clearTimeout(unlockTimer);
      lockedSection = null;
      updateActiveTab();
    }
  }, { passive: true });

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateActiveTab);
      ticking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateActiveTab, { passive: true });
  updateActiveTab();
}

let attempts = 0;
function runEnhancement() {
  enhance();
  attempts += 1;
  if (!document.querySelector('.contact-details a[href^="tel:"]') && attempts < 10) setTimeout(runEnhancement, 250);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(runEnhancement, 150), { once: true });
else setTimeout(runEnhancement, 150);
