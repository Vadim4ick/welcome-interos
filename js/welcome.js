const welcome = document.querySelector('.welcome');
const welcomeContent = document.querySelector('.welcome__content');

function fitWelcomeContent() {
  if (window.matchMedia('(max-width: 640px)').matches) {
    welcomeContent.style.removeProperty('--fit-scale');
    return;
  }

  const inset = 24;
  const availableWidth = Math.max(1, welcome.clientWidth - inset * 2);
  const availableHeight = Math.max(1, welcome.clientHeight - inset * 2);
  const scale = Math.min(
    1,
    availableWidth / welcomeContent.offsetWidth,
    availableHeight / welcomeContent.offsetHeight
  );

  welcomeContent.style.setProperty('--fit-scale', String(scale));
}

fitWelcomeContent();
window.addEventListener('resize', fitWelcomeContent, { passive: true });
document.fonts.ready.then(fitWelcomeContent);

new ResizeObserver(fitWelcomeContent).observe(welcomeContent);
