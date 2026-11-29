const toggle = document.getElementById('menuToggle');
const nav = document.getElementById('siteNav');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  toggle.textContent = isOpen ? '✕' : '☰';
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Open navigation');
  toggle.textContent = '☰';
}));
document.getElementById('year').textContent = new Date().getFullYear();
const revealGroups = document.querySelectorAll('.reveal-group');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealGroups.forEach(group => revealObserver.observe(group));
} else {
  revealGroups.forEach(group => group.classList.add('is-visible'));
}


/* Share the game with friends */
const shareButton = document.getElementById('shareGame');
const shareNote = document.getElementById('shareNote');
if (shareButton) {
  shareButton.addEventListener('click', async () => {
    const shareData = {
      title: 'National Street RP',
      text: 'One city. Infinite stories. Come discover National Street RP with me!',
      url: 'https://ahhsjdjsjsh.github.io/National-Street-RP-Website/'
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        if (shareNote) shareNote.textContent = 'Thanks for inviting your crew. See you in the city!';
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareData.text + ' ' + shareData.url);
        if (shareNote) shareNote.textContent = 'Invite link copied. Send it to your friends!';
      } else {
        if (shareNote) shareNote.textContent = shareData.url;
      }
    } catch (error) {
      if (error && error.name !== 'AbortError' && shareNote) {
        shareNote.textContent = 'Copy the website address and invite your friends: ' + shareData.url;
      }
    }
  });
}


/* Add a short signature entrance only on first page load; keep reduced-motion users comfortable. */
if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.classList.add('nsrp-motion-ready');
}
