// Small enhancements. All content and links work without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const menuLabel = document.querySelector('.menu-label');

if (menuButton && navigation) {
  document.documentElement.classList.add('js-menu');
  menuButton.hidden = false;

  function closeMenu(returnFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (menuLabel) menuLabel.textContent = 'Menu';
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
    if (menuLabel) menuLabel.textContent = isOpen ? 'Menu' : 'Close';
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(true);
    }
  });

  document.addEventListener('click', (event) => {
    if (!event.target.closest('.site-header')) closeMenu();
  });

  window.matchMedia('(min-width: 761px)').addEventListener('change', () => closeMenu());
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

// Repeat the topics once for a seamless, slow mobile scroll.
const topicStrip = document.querySelector('.intro-strip');
const topicTrack = document.querySelector('.strip-track');
const topicGroup = document.querySelector('.strip-inner');

if (topicStrip && topicTrack && topicGroup) {
  const repeatedTopics = topicGroup.cloneNode(true);
  repeatedTopics.classList.add('strip-copy');
  repeatedTopics.setAttribute('aria-hidden', 'true');
  repeatedTopics.inert = true;
  topicTrack.append(repeatedTopics);
  topicStrip.classList.add('is-enhanced');

}

// On phones, show one skill at a time with arrows, dots, and two-second rotation.
const skillSlider = document.querySelector('.skills-slider');
if (skillSlider) {
  const track = skillSlider.querySelector('.skills-grid');
  const cards = [...track.querySelectorAll('.skill-card')];
  const controls = skillSlider.querySelector('.skills-controls');
  const dots = [...skillSlider.querySelectorAll('.skills-dot')];
  const status = skillSlider.querySelector('.skills-status');
  const phoneLayout = window.matchMedia('(max-width: 760px)');
  let current = 0;
  let target = null;
  let visible = false;
  let hovering = false;
  let dragging = false;
  let timer = null;
  let scrollFrame = null;

  function updateSkill(index, announce = false) {
    current = index;
    cards.forEach((card, position) => {
      const inactive = phoneLayout.matches && position !== current;
      card.inert = inactive;
      if (inactive) card.setAttribute('aria-hidden', 'true');
      else card.removeAttribute('aria-hidden');
      if (phoneLayout.matches) {
        card.setAttribute('aria-roledescription', 'slide');
        card.setAttribute('aria-label', `${position + 1} of ${cards.length}: ${card.querySelector('h3').textContent}`);
      } else {
        card.removeAttribute('aria-roledescription');
        card.removeAttribute('aria-label');
      }
    });
    dots.forEach((dot, position) => {
      if (position === current) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (announce) status.textContent = `${cards[current].querySelector('h3').textContent}, ${current + 1} of ${cards.length}`;
  }

  function showSkill(index, announce = false, instantly = false) {
    target = (index + cards.length) % cards.length;
    updateSkill(target, announce);
    track.scrollTo({ left: target * track.clientWidth, behavior: instantly || motionPreference.matches ? 'instant' : 'smooth' });
  }

  function scheduleSkills() {
    clearTimeout(timer);
    timer = null;
    if (!phoneLayout.matches || !visible || motionPreference.matches || hovering || dragging || document.hidden || skillSlider.contains(document.activeElement)) return;
    timer = setTimeout(() => {
      showSkill(current + 1);
      scheduleSkills();
    }, 2000);
  }

  function configureSkills() {
    controls.hidden = !phoneLayout.matches;
    skillSlider.classList.add('is-enhanced');
    if (phoneLayout.matches) skillSlider.setAttribute('aria-roledescription', 'carousel');
    else skillSlider.removeAttribute('aria-roledescription');
    current = 0;
    target = null;
    track.scrollTo({ left: 0, behavior: 'instant' });
    updateSkill(0);
    status.textContent = '';
    scheduleSkills();
  }

  skillSlider.querySelector('.skills-previous').addEventListener('click', () => { showSkill(current - 1, true); scheduleSkills(); });
  skillSlider.querySelector('.skills-next').addEventListener('click', () => { showSkill(current + 1, true); scheduleSkills(); });
  dots.forEach((dot, index) => dot.addEventListener('click', () => { showSkill(index, true); scheduleSkills(); }));
  skillSlider.addEventListener('keydown', (event) => {
    if (!phoneLayout.matches || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    showSkill(current + (event.key === 'ArrowRight' ? 1 : -1), true);
    scheduleSkills();
  });
  track.addEventListener('scroll', () => {
    if (!phoneLayout.matches || scrollFrame !== null) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = null;
      if (target !== null && Math.abs(track.scrollLeft - target * track.clientWidth) > 2) return;
      target = null;
      updateSkill(Math.max(0, Math.min(cards.length - 1, Math.round(track.scrollLeft / track.clientWidth))));
    });
  }, { passive: true });
  track.addEventListener('pointerdown', () => { dragging = true; target = null; scheduleSkills(); }, { passive: true });
  function releaseSkillDrag() { dragging = false; scheduleSkills(); }
  window.addEventListener('pointerup', releaseSkillDrag, { passive: true });
  window.addEventListener('pointercancel', releaseSkillDrag, { passive: true });
  skillSlider.addEventListener('mouseenter', () => { hovering = window.matchMedia('(hover: hover)').matches; scheduleSkills(); });
  skillSlider.addEventListener('mouseleave', () => { hovering = false; scheduleSkills(); });
  skillSlider.addEventListener('focusin', scheduleSkills);
  skillSlider.addEventListener('focusout', () => setTimeout(scheduleSkills, 0));
  document.addEventListener('visibilitychange', scheduleSkills);
  phoneLayout.addEventListener('change', configureSkills);
  motionPreference.addEventListener('change', scheduleSkills);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .3;
      scheduleSkills();
    }, { threshold: [0, .3] }).observe(track);
  } else visible = true;
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => {
      if (phoneLayout.matches) showSkill(current, false, true);
    }).observe(track);
  }
  configureSkills();
}

// Start between the degree and the first email role; reset after leaving the section.
const timeline = document.querySelector('.timeline');
const journeySection = document.querySelector('#experience');
const journeyTrigger = document.querySelector('.journey-trigger');

if (timeline && journeySection && journeyTrigger && 'IntersectionObserver' in window) {
  const milestones = [...timeline.querySelectorAll('.timeline-item')];
  let segments = [];
  let elapsed = 0;
  let startedAt = 0;
  let animationFrame = null;
  let inSection = false;
  let hasStarted = false;
  let activeMilestone = null;

  function highlightMilestone(milestone) {
    if (activeMilestone === milestone) return;
    milestones.forEach((item) => item.classList.toggle('is-active', item === milestone));
    activeMilestone = milestone;
  }

  function measureJourney() {
    const height = timeline.offsetHeight;
    const lineHeight = height - 9.5;
    let cursor = 0;
    let previous = 0;
    segments = [...milestones].reverse().map((milestone, index) => {
      const target = Math.min(1, Math.max(0, (height - milestone.offsetTop - 9.5) / lineHeight));
      const reachesAt = cursor + (index === 0 ? 350 : 650);
      const segment = { milestone, from: previous, to: target, startsAt: cursor, reachesAt, endsAt: reachesAt + 650 };
      cursor = segment.endsAt;
      previous = target;
      return segment;
    });
    const degree = milestones[milestones.length - 1];
    const firstRole = milestones[milestones.length - 2];
    journeyTrigger.style.top = `${(degree.offsetTop + firstRole.offsetTop) / 2 + 9.5}px`;
  }

  function drawJourney(timestamp) {
    elapsed = timestamp - startedAt;
    let progress = 0;
    let reached = null;
    for (const segment of segments) {
      if (elapsed < segment.startsAt) break;
      const travel = Math.min(1, (elapsed - segment.startsAt) / (segment.reachesAt - segment.startsAt));
      const eased = travel * travel * (3 - 2 * travel);
      progress = segment.from + (segment.to - segment.from) * eased;
      if (elapsed >= segment.reachesAt) reached = segment.milestone;
      if (elapsed < segment.endsAt) break;
    }
    timeline.style.setProperty('--journey-progress', progress);
    highlightMilestone(reached);

    if (elapsed < segments[segments.length - 1].endsAt) {
      animationFrame = requestAnimationFrame(drawJourney);
    } else {
      animationFrame = null;
      timeline.dataset.journeyState = 'complete';
    }
  }

  function pauseJourney() {
    if (animationFrame === null) return;
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
    elapsed = performance.now() - startedAt;
    timeline.dataset.journeyState = 'paused';
  }

  function resumeJourney() {
    if (motionPreference.matches || !inSection || !hasStarted || document.hidden || animationFrame !== null || timeline.dataset.journeyState === 'complete') return;
    startedAt = performance.now() - elapsed;
    timeline.dataset.journeyState = 'playing';
    animationFrame = requestAnimationFrame(drawJourney);
  }

  function resetJourney() {
    pauseJourney();
    elapsed = 0;
    hasStarted = false;
    measureJourney();
    timeline.style.setProperty('--journey-progress', 0);
    highlightMilestone(motionPreference.matches ? milestones[0] : null);
    timeline.dataset.journeyState = motionPreference.matches ? 'static' : 'ready';
  }

  function startAtMilestones() {
    const trigger = journeyTrigger.getBoundingClientRect();
    const betweenMilestones = trigger.bottom > innerHeight * .2 && trigger.top < innerHeight * .7;
    if (!inSection || hasStarted || !betweenMilestones || motionPreference.matches) return;
    hasStarted = true;
    resumeJourney();
  }

  const sectionObserver = new IntersectionObserver(([entry]) => {
    inSection = entry.isIntersecting;
    if (!inSection) resetJourney();
    else startAtMilestones();
  }, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

  const triggerObserver = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) startAtMilestones();
  }, { rootMargin: '-20% 0px -30% 0px', threshold: 0 });

  resetJourney();
  sectionObserver.observe(journeySection);
  triggerObserver.observe(journeyTrigger);
  motionPreference.addEventListener('change', () => {
    resetJourney();
    startAtMilestones();
  });
  document.addEventListener('visibilitychange', () => document.hidden ? pauseJourney() : resumeJourney());
  if ('ResizeObserver' in window) new ResizeObserver(measureJourney).observe(timeline);
}

// Only offer clipboard copying in browsers that support it.
const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');

if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  let resetCopyLabel;

  copyButton.addEventListener('click', async () => {
    clearTimeout(resetCopyLabel);
    try {
      await navigator.clipboard.writeText('samiraabrar070@gmail.com');
      copyButton.textContent = 'Email copied ✓';
      if (copyStatus) copyStatus.textContent = 'Email address copied to clipboard.';
    } catch {
      copyButton.textContent = 'Please select the email above';
      if (copyStatus) copyStatus.textContent = 'Copying is unavailable. You can select the email address above or click it to open your email app.';
    }
    resetCopyLabel = setTimeout(() => {
      copyButton.textContent = 'Copy email ⧉';
      if (copyStatus) copyStatus.textContent = '';
    }, 3500);
  });
}

// Highlight the section being read, including after direct links and resizes.
if (navigation) {
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const sections = [...document.querySelectorAll('main > section')];
  const header = document.querySelector('.site-header');
  let navigationFrame = null;

  function updateCurrentSection() {
    navigationFrame = null;
    const readingLine = Math.max((header?.getBoundingClientRect().bottom || 0) + 24, innerHeight * .3);
    let currentSection = sections.find((section) => {
      const bounds = section.getBoundingClientRect();
      return bounds.top <= readingLine && bounds.bottom > readingLine;
    });
    if (scrollY + innerHeight >= document.documentElement.scrollHeight - 2) {
      currentSection = sections[sections.length - 1];
    }
    navLinks.forEach((link) => {
      if (currentSection?.id && link.hash === `#${currentSection.id}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function scheduleNavigationUpdate() {
    if (navigationFrame === null) navigationFrame = requestAnimationFrame(updateCurrentSection);
  }

  window.addEventListener('scroll', scheduleNavigationUpdate, { passive: true });
  window.addEventListener('resize', scheduleNavigationUpdate);
  window.addEventListener('load', scheduleNavigationUpdate);
  window.addEventListener('hashchange', scheduleNavigationUpdate);
  document.fonts?.ready.then(scheduleNavigationUpdate);
  updateCurrentSection();
}

