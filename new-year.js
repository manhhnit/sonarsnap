// A greeting on the main page from 31 December to 3 January, by the clock of the visitor: a line above the title, and waves of the
// sonar that burst into light behind it, once each time the page is opened. On all other days this does nothing.
(() => {
  const today = new Date(), [month, day] = [today.getMonth(), today.getDate()];
  if (!(month === 11 && day === 31 || month === 0 && day <= 3)) return;
  const wish = document.querySelector('.wish');
  wish.lastElementChild.textContent = wish.dataset.text.replace('#', today.getFullYear() + (month === 11 ? 1 : 0));
  wish.hidden = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const SECONDS = 5.2, COLOURS = ['#7deef4', '#c9b8ff', '#ffd98a'];
  // When, where (parts of the width and of the height that is seen), how large, which colour.
  const wide = [[0, .495, .20, 1, 2], [.6, .67, .085, .62, 0], [1.1, .34, .09, .62, 1], [1.7, .505, .55, .8, 0], [2.3, .975, .30, .8, 2], [2.6, .43, .12, .85, 1], [2.9, .575, .10, .7, 2]];
  const slim = [[0, .06, .15, .5, 0], [.6, .95, .16, .5, 2], [1.3, .05, .53, .5, 1], [1.9, .95, .55, .5, 0], [2.6, .5, .06, .45, 2]];
  const sonar = document.querySelector('header .sonar'), canvas = sonar.appendChild(document.createElement('canvas'));
  canvas.className = 'new-year';
  const pen = canvas.getContext('2d');

  function draw(t) {
    const w = sonar.clientWidth, h = sonar.clientHeight, sharp = Math.min(devicePixelRatio, 2);
    if (canvas.width !== Math.round(w * sharp) || canvas.height !== Math.round(h * sharp)) [canvas.width, canvas.height] = [Math.round(w * sharp), Math.round(h * sharp)];
    pen.setTransform(sharp, 0, 0, sharp, 0, 0);
    pen.clearRect(0, 0, w, h);
    pen.lineCap = 'round';
    const seen = Math.min(h, innerHeight);
    (w > 1000 ? wide : slim).forEach(([from, x, y, size, colour], n) => {
      const age = t - from;
      if (age <= 0 || age > 2.4) return;
      const cx = x * w, cy = y * seen, reach = 150 * size, main = COLOURS[colour];
      // The wave
      const wave = Math.min(1, age / 1.1);
      if (wave < 1) {
        pen.globalAlpha = .75 * (1 - wave);
        pen.strokeStyle = main;
        pen.lineWidth = 2;
        for (const part of [1, .62]) { pen.beginPath(); pen.arc(cx, cy, Math.max(0, reach * .95 * part * (1 - (1 - wave) ** 2)), 0, 7); pen.stroke(); }
      }
      // The sparks leave it, slow down, sink a little and go out
      const go = age - .18, life = go / 2.1;
      if (go <= 0 || life >= 1) return;
      const count = 34;
      for (let i = 0; i < count; i++) {
        const chance = Math.abs(Math.sin((i + 1) * 78.233 + n * 37.7)) * 43758.5453 % 1, angle = (i + chance * .5) / count * 2 * Math.PI, far = reach * (i % 2 ? .62 : 1) * (.85 + chance * .25);
        const at = s => { const out = far * (1 - Math.exp(-3.2 * s)); return [cx + Math.cos(angle) * out, cy + Math.sin(angle) * out + 7 * s * s]; };
        const [ax, ay] = at(Math.max(0, go - .16 - .1 * life)), [bx, by] = at(go), fade = (1 - life) ** 1.6 * (life > .45 ? .55 + .45 * Math.sin(go * 26 + i * 2.4) : 1);
        pen.globalAlpha = .9 * fade;
        pen.strokeStyle = pen.fillStyle = i % 5 === 0 ? '#ffffff' : main;
        pen.lineWidth = i % 2 ? 1.6 : 2.2;
        pen.beginPath(); pen.moveTo(ax, ay); pen.lineTo(bx, by); pen.stroke();
        pen.beginPath(); pen.arc(bx, by, i % 2 ? 1.3 : 1.9, 0, 7); pen.fill();
      }
    });
    pen.globalAlpha = 1;
  }

  // The browser asks for no pictures while the page is out of sight, so the clock starts with the first one.
  setTimeout(() => requestAnimationFrame(start => requestAnimationFrame(function step(now) {
    const t = (now - start) / 1000;
    if (t > SECONDS) return canvas.remove();
    draw(t);
    requestAnimationFrame(step);
  })), 500);
})();
