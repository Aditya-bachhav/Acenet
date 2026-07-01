// ---------------------------------------------------------
// ACCORDION: click a row to open it, click again to close.
// Only one row open at a time, matching standard FAQ behavior.
// ---------------------------------------------------------
document.querySelectorAll('.accordion-item').forEach((item) => {
  const trigger = item.querySelector('.accordion-trigger');
  trigger.addEventListener('click', () => {
    const isOpen = item.classList.contains('is-open');

    document.querySelectorAll('.accordion-item.is-open').forEach((openItem) => {
      if (openItem !== item) openItem.classList.remove('is-open');
    });

    item.classList.toggle('is-open', !isOpen);
  });
});

// ---------------------------------------------------------
// NAV DROPDOWNS: keep the glass panel open while moving the
// pointer between the trigger and the panel, then close with
// a short delay so the panel stays usable.
// ---------------------------------------------------------
document.querySelectorAll('.nav-group').forEach((group) => {
  let closeTimer;
  const panel = group.querySelector('.nav-panel');

  const openGroup = () => {
    clearTimeout(closeTimer);
    document.querySelectorAll('.nav-group.is-open').forEach((openGroupItem) => {
      if (openGroupItem !== group) openGroupItem.classList.remove('is-open');
    });
    group.classList.add('is-open');
  };

  const closeGroup = () => {
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      group.classList.remove('is-open');
    }, 140);
  };

  group.addEventListener('mouseenter', openGroup);
  group.addEventListener('focusin', openGroup);
  group.addEventListener('mouseleave', closeGroup);

  if (panel) {
    panel.addEventListener('mouseenter', openGroup);
    panel.addEventListener('mouseleave', closeGroup);
  }
});

// ---------------------------------------------------------
// CTA BUTTONS: both "Let's cook together" buttons trigger the
// same action (swap this out for a mailto:, form, or booking
// link whenever you have a real destination for it).
// ---------------------------------------------------------
const toast = document.getElementById('toast');
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

document.querySelectorAll('.cta-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    showToast("Thanks — we'll be in touch shortly.");
  });
});

// ---------------------------------------------------------
// NAV LINKS: smooth scroll to in-page sections instead of
// dead '#' links.
// ---------------------------------------------------------
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      document.querySelectorAll('.nav-group.is-open').forEach((openGroup) => {
        openGroup.classList.remove('is-open');
      });
    }
  });
});