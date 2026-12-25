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
new IntersectionObserver(([seen]) => sonar.classList.toggle('still', !seen.isIntersecting)).observe(sonar);

// Each drawing plays once, when most of it is in sight. Without this, or with animations turned off, it shows its final state.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const scenes = new IntersectionObserver(entries => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      scenes.unobserve(target);
      play(target);
    }
  }, { threshold: 0.6 });
  for (const scene of document.querySelectorAll('.scene')) {
    scene.classList.add('play', 'wait'); // stands at the start
    const replay = scene.querySelector('button');
    replay.hidden = false;
    replay.addEventListener('click', () => {
      scene.classList.remove('play', 'done');
      scene.getBoundingClientRect(); // so that the animations start again
      scene.classList.add('play');
      play(scene);
    });
    scenes.observe(scene);
  }
}

function play(scene) {
  scene.classList.remove('wait');
  Promise.allSettled(scene.getAnimations({ subtree: true }).filter(a => a instanceof CSSAnimation).map(a => a.finished))
    .then(() => scene.classList.add('done'));
}
