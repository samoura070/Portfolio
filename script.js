// Small enhancements. All content and links work without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');

if (menuButton && navigation) {
  document.documentElement.classList.add('js-menu');
  menuButton.hidden = false;

  function closeMenu(returnFocus = false) {
    menuButton.setAttribute('aria-expanded', 'false');
    navigation.classList.remove('is-open');
    if (returnFocus) menuButton.focus();
  }

  menuButton.addEventListener('click', () => {
    const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!isOpen));
    navigation.classList.toggle('is-open', !isOpen);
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
const topicToggle = document.querySelector('.strip-toggle');

if (topicStrip && topicTrack && topicGroup && topicToggle) {
  const repeatedTopics = topicGroup.cloneNode(true);
  repeatedTopics.classList.add('strip-copy');
  repeatedTopics.setAttribute('aria-hidden', 'true');
  repeatedTopics.inert = true;
  topicTrack.append(repeatedTopics);
  topicStrip.classList.add('is-enhanced');

  function updateTopicMotion() {
    topicToggle.hidden = motionPreference.matches;
  }

  updateTopicMotion();
  motionPreference.addEventListener('change', updateTopicMotion);
  topicToggle.addEventListener('click', () => {
    const paused = topicStrip.classList.toggle('is-paused');
    topicToggle.setAttribute('aria-pressed', String(paused));
    topicToggle.setAttribute('aria-label', paused ? 'Resume scrolling topics' : 'Pause scrolling topics');
    topicToggle.firstElementChild.textContent = paused ? '▷' : 'Ⅱ';
  });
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

// Keep the header in step with the section being read.
if ('IntersectionObserver' in window) {
  const navLinks = [...document.querySelectorAll('.main-nav a[href^="#"]')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        if (link.hash === `#${entry.target.id}`) {
          link.setAttribute('aria-current', 'location');
        } else {
          link.removeAttribute('aria-current');
        }
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });

  document.querySelectorAll('main > section[id]').forEach((section) => observer.observe(section));
}
