// Points the download links straight at the newest files. Without this they open the release page.
fetch('https://api.github.com/repos/manhhnit/sonarsnap/releases/latest')
  .then(r => r.ok ? r.json() : Promise.reject(r.status))
  .then(release => {
    for (const link of document.querySelectorAll('[data-file]')) {
      const file = release.assets.find(a => a.name.endsWith(link.dataset.file));
      if (file && file.browser_download_url.startsWith('https://github.com/manhhnit/sonarsnap/')) link.href = file.browser_download_url;
    }
    const setup = release.assets.find(a => a.name.endsWith('-setup.exe'));
    const version = document.getElementById('version');
    if (!version) return; // only the main page shows it
    version.textContent = version.dataset.text.replace('#', release.tag_name.replace('v', ''));
    if (release.html_url.startsWith('https://github.com/manhhnit/sonarsnap/')) version.href = release.html_url;
    if (setup) document.getElementById('size').textContent = ` (${Math.round(setup.size / 1e6)} MB)`;
  })
  .catch(() => {});

// The language menu closes like any other menu.
const menu = document.querySelector('.language');
document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
document.addEventListener('keydown', e => {
  if (e.key !== 'Escape' || !menu.open) return;
  menu.open = false;
  menu.querySelector('summary').focus();
});

// The sonar rests while it is out of sight.
const sonar = document.querySelector('.sonar');
if (sonar) new IntersectionObserver(([seen]) => sonar.classList.toggle('still', !seen.isIntersecting)).observe(sonar);

// A drawing runs while it is in sight and rests while it is not. Back in sight, it goes on where it was, or starts again if it had ended.
// Without this, or with animations turned off, it shows its final state.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scenes = new IntersectionObserver(entries => {
    for (const { intersectionRatio: seen, target: scene } of entries) {
      if (seen >= 0.5) scene.classList.remove('wait');
      else if (seen < 0.2) {
        if (seen === 0 && scene.classList.contains('done')) rewind(scene); // out of sight, so that nobody sees it jump
        scene.classList.add('wait');
      }
    }
  }, { threshold: [0, 0.2, 0.5] });
  for (const scene of document.querySelectorAll('.scene')) {
    rewind(scene);
    const replay = scene.querySelector('button');
    replay.hidden = false;
    replay.addEventListener('click', () => {
      rewind(scene);
      scene.classList.remove('wait');
    });
    scenes.observe(scene);
  }
}

// The videos do the same, unless the visitor has stopped them. With animations turned off they wait for their play button.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) for (const film of document.querySelectorAll('.spot video')) {
  let inSight = false, stopped = false;
  film.addEventListener('pause', () => { if (inSight && !film.seeking) stopped = true; });
  film.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(([{ intersectionRatio: seen }]) => {
    if (seen >= 0.5) {
      inSight = true;
      if (!stopped) film.play().catch(() => {}); // some browsers save power and wait for a click
    } else if (seen < 0.2) {
      inSight = false;
      film.pause();
    }
  }, { threshold: [0, 0.2, 0.5] }).observe(film);
}

/** Puts a drawing at its start, where it waits. */
function rewind(scene) {
  scene.classList.remove('play', 'done');
  scene.getBoundingClientRect(); // so that the animations start again
  scene.classList.add('play', 'wait');
  Promise.all(scene.getAnimations({ subtree: true }).filter(a => a instanceof CSSAnimation).map(a => a.finished))
    .then(() => scene.classList.add('done'), () => {}); // fails when it is rewound before its end
}
