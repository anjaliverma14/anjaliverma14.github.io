  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  (function animRing() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  })();

  document.querySelectorAll('a, button').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '6px'; cursor.style.height = '6px';
      ring.style.width = '52px'; ring.style.height = '52px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '10px'; cursor.style.height = '10px';
      ring.style.width = '36px'; ring.style.height = '36px';
    });
  });

  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal, .exp-item').forEach(el => observer.observe(el));

  // Video mount: set data-video on a .video-frame to a YouTube, Vimeo, Loom or .mp4 link
  document.querySelectorAll('.video-frame[data-video]').forEach(f => {
    let u = f.dataset.video.trim();
    if (!u) return;
    if (/\.(mp4|webm)$/i.test(u)) { f.innerHTML = '<video controls preload="metadata" src="' + u + '"></video>'; return; }
    u = u.replace('watch?v=', 'embed/').replace('youtu.be/', 'youtube.com/embed/').replace('loom.com/share', 'loom.com/embed');
    f.innerHTML = '<iframe src="' + u + '" allowfullscreen loading="lazy"></iframe>';
  });
