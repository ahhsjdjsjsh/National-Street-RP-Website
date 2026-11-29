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


/* Original synthesized National Street RP ambient theme.
   Audio begins only after the visitor presses play; no external music file is used. */
(() => {
  const button = document.getElementById('musicToggle');
  if (!button) return;
  const dock = button.closest('.music-dock');
  const label = document.getElementById('musicLabel');
  let context = null, master = null, playing = false, timer = null, step = 0;
  const chords = [[110,164.81,220],[98,146.83,196],[130.81,196,261.63],[87.31,130.81,174.61]];
  function note(freq, start, duration, volume, type='sine') {
    const osc = context.createOscillator(), gain = context.createGain();
    osc.type = type; osc.frequency.setValueAtTime(freq,start);
    gain.gain.setValueAtTime(0.0001,start);
    gain.gain.exponentialRampToValueAtTime(volume,start+0.7);
    gain.gain.exponentialRampToValueAtTime(0.0001,start+duration);
    osc.connect(gain); gain.connect(master); osc.start(start); osc.stop(start+duration+0.05);
  }
  function playBar() {
    if (!playing) return;
    const now = context.currentTime, chord = chords[step % chords.length];
    chord.forEach((freq,i) => note(freq,now,5.8,0.018/(i+1)));
    note(chord[2]*2,now+1.2,3.5,0.009);
    note(chord[1]*2.5,now+3.1,2.5,0.006,'triangle');
    step++;
  }
  async function start() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { label.textContent='AUDIO NOT SUPPORTED'; return; }
    context = context || new AudioCtx();
    await context.resume();
    master = master || context.createGain();
    master.gain.setValueAtTime(0.0001,context.currentTime);
    master.gain.linearRampToValueAtTime(0.72,context.currentTime+2);
    master.connect(context.destination);
    playing = true; playBar(); timer = window.setInterval(playBar,6000);
    dock.classList.add('is-playing'); button.setAttribute('aria-pressed','true'); label.textContent='PAUSE CITY SOUNDTRACK';
  }
  function stop() {
    playing = false; window.clearInterval(timer);
    if (master && context) master.gain.setTargetAtTime(0.0001,context.currentTime,0.18);
    dock.classList.remove('is-playing'); button.setAttribute('aria-pressed','false'); label.textContent='PLAY CITY SOUNDTRACK';
  }
  button.addEventListener('click', async () => {
    if (playing) stop(); else await start();
  });
})();
