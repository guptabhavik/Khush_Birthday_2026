const fallbackPolaroids = [
  {
    caption: 'Brothers Forever ❤️',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffb703"/><stop offset="55%" stop-color="#fb8500"/><stop offset="100%" stop-color="#1d3557"/></linearGradient></defs><rect width="400" height="340" fill="url(#g1)"/><circle cx="200" cy="175" r="56" fill="#ffd166" opacity="0.85"/><path d="M0 245 Q200 220 400 250 L400 340 L0 340 Z" fill="#10243a"/><circle cx="155" cy="185" r="22" fill="#0b1623"/><path d="M122 250 C122 215 188 215 188 250 Z" fill="#0b1623"/><circle cx="242" cy="182" r="23" fill="#0b1623"/><path d="M208 250 C208 212 276 212 276 250 Z" fill="#0b1623"/></svg>`)}`
  },
  {
    caption: 'Better Together ❤️',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#8ecae6"/><stop offset="60%" stop-color="#219ebc"/><stop offset="100%" stop-color="#023047"/></linearGradient></defs><rect width="400" height="340" fill="url(#g2)"/><path d="M0 240 Q120 205 240 235 T400 225 L400 340 L0 340 Z" fill="#2a9d8f"/><circle cx="165" cy="155" r="24" fill="#1e293b"/><path d="M125 245 C125 190 205 190 205 245 Z" fill="#ffd166"/><circle cx="235" cy="162" r="22" fill="#1e293b"/><path d="M198 245 C198 195 272 195 272 245 Z" fill="#38d9f5"/></svg>`)}`
  },
  {
    caption: 'Dream Bigger!',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g3" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#0b1e36"/><stop offset="55%" stop-color="#2b4c7e"/><stop offset="100%" stop-color="#ff9f1c"/></linearGradient></defs><rect width="400" height="340" fill="url(#g3)"/><path d="M0 255 Q200 225 400 260 L400 340 L0 340 Z" fill="#091526"/><circle cx="150" cy="180" r="18" fill="#091526"/><path d="M126 256 L142 198 L160 198 L174 256 Z" fill="#091526"/><path d="M158 205 L198 135" stroke="#091526" stroke-width="12" stroke-linecap="round"/><circle cx="250" cy="184" r="17" fill="#091526"/><path d="M226 256 L242 202 L260 202 L274 256 Z" fill="#091526"/><path d="M242 206 L198 135" stroke="#091526" stroke-width="12" stroke-linecap="round"/></svg>`)}`
  },
  {
    caption: 'Always by your side ❤️',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g4" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#a8dadc"/><stop offset="65%" stop-color="#457b9d"/><stop offset="100%" stop-color="#1d3557"/></linearGradient></defs><rect width="400" height="340" fill="url(#g4)"/><path d="M140 340 L185 210 L215 210 L260 340 Z" fill="#cbd5e1" opacity="0.65"/><circle cx="164" cy="166" r="19" fill="#1e293b"/><rect x="144" y="190" width="40" height="58" rx="12" fill="#0f172a"/><circle cx="236" cy="170" r="18" fill="#1e293b"/><rect x="217" y="194" width="38" height="54" rx="12" fill="#334155"/></svg>`)}`
  },
  {
    caption: 'Endless Laughs 😄',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g5" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#2b2d42"/><stop offset="60%" stop-color="#ef233c"/><stop offset="100%" stop-color="#ffd166"/></linearGradient></defs><rect width="400" height="340" fill="url(#g5)"/><circle cx="95" cy="72" r="3" fill="#fff"/><circle cx="310" cy="58" r="2.5" fill="#fff"/><circle cx="265" cy="95" r="2" fill="#fff"/><path d="M0 245 Q200 220 400 248 L400 340 L0 340 Z" fill="#141b2d"/><circle cx="200" cy="235" r="46" fill="#ff9f1c" opacity="0.35"/><path d="M200 198 C216 218 214 238 200 238 C186 238 184 218 200 198 Z" fill="#ffd166"/><circle cx="128" cy="178" r="20" fill="#0f172a"/><path d="M100 246 C100 206 156 206 156 246 Z" fill="#0f172a"/><circle cx="272" cy="180" r="20" fill="#0f172a"/><path d="M244 246 C244 208 300 208 300 246 Z" fill="#0f172a"/></svg>`)}`
  },
  {
    caption: 'Crazy Adventures 🚀',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#0a192f"/><stop offset="55%" stop-color="#1d4e89"/><stop offset="100%" stop-color="#00b4d8"/></linearGradient></defs><rect width="400" height="340" fill="url(#g6)"/><circle cx="70" cy="60" r="2.5" fill="#ffd166"/><circle cx="150" cy="45" r="2" fill="#fff"/><circle cx="325" cy="80" r="3" fill="#ffd166"/><path d="M0 265 L95 170 L185 245 L280 150 L400 265 L400 340 L0 340 Z" fill="#071321"/><path d="M188 125 L215 95 L224 128 L200 142 Z" fill="#ffd166"/><path d="M142 178 Q170 154 194 134" stroke="#38d9f5" stroke-width="5" stroke-dasharray="7 6" stroke-linecap="round"/></svg>`)}`
  },
  {
    caption: "Brother's mood",
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g7" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#071526"/><stop offset="100%" stop-color="#13315c"/></linearGradient></defs><rect width="400" height="340" fill="url(#g7)"/><circle cx="325" cy="68" r="24" fill="#ffd166" opacity="0.9"/><circle cx="335" cy="62" r="22" fill="#091a30"/><rect x="75" y="135" width="165" height="105" rx="10" fill="#0b2239" stroke="#38d9f5" stroke-width="4"/><text x="157" y="198" text-anchor="middle" fill="#38d9f5" font-family="monospace" font-size="34" font-weight="bold">&lt;/&gt;</text><path d="M55 244 L260 244 L274 264 L41 264 Z" fill="#1b3a5c"/><rect x="285" y="200" width="52" height="60" rx="8" fill="#ffd166"/><path d="M337 214 C354 214 354 242 337 242" stroke="#ffd166" stroke-width="6" fill="none"/><path d="M300 185 Q306 172 300 160 M320 185 Q326 172 320 160" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round" fill="none"/></svg>`)}`
  },
  {
    caption: 'Leveling Up! 🎂',
    svg: `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 340"><defs><linearGradient id="g8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#10243a"/><stop offset="55%" stop-color="#3a0ca3"/><stop offset="100%" stop-color="#f72585"/></linearGradient></defs><rect width="400" height="340" fill="url(#g8)"/><circle cx="85" cy="80" r="5" fill="#ffd166"/><circle cx="315" cy="70" r="6" fill="#38d9f5"/><circle cx="130" cy="115" r="4" fill="#ff6b9d"/><circle cx="285" cy="120" r="4" fill="#ffd166"/><rect x="120" y="190" width="160" height="75" rx="14" fill="#6b3e26"/><path d="M120 198 Q145 216 170 198 T220 198 T280 198 L280 184 Q200 174 120 184 Z" fill="#ffd166"/><rect x="150" y="142" width="10" height="42" rx="3" fill="#38d9f5"/><rect x="195" y="136" width="10" height="48" rx="3" fill="#ff6b9d"/><rect x="240" y="142" width="10" height="42" rx="3" fill="#a78bfa"/><circle cx="155" cy="132" r="7" fill="#ffd166"/><circle cx="200" cy="126" r="7" fill="#ffd166"/><circle cx="245" cy="132" r="7" fill="#ffd166"/><rect x="0" y="265" width="400" height="75" fill="#091526"/></svg>`)}`
  }
];
let activeMemoryIndex = 0;

// Attach fallback SVGs & load any locally picked photos from localStorage
fallbackPolaroids.forEach((item, idx) => {
  const img = document.getElementById(`img-${idx}`);
  const saved = localStorage.getItem(`khush_photo_${idx}`);
  if (saved) img.src = saved;
  img.onerror = () => {
    img.onerror = null;
    img.src = item.svg;
  };
});

// Starfield background canvas
(function initStars() {
  const canvas = document.getElementById('starfield');
  const ctx = canvas.getContext('2d');
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    stars = Array.from({ length: Math.min(95, Math.floor(canvas.width / 15)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.7 + 0.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.025
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    for (const s of stars) {
      s.phase += s.speed;
      const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(s.phase));
      ctx.fillStyle = isLight ? `rgba(2, 132, 199, ${alpha * 0.35})` : `rgba(244, 248, 255, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  draw();
})();

// Theme toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  themeToggle.textContent = next === 'dark' ? '🌙' : '☀️';
});

// Active nav highlight on scroll
const navLinks = Array.from(document.querySelectorAll('.navlinks a'));
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href')));
window.addEventListener('scroll', () => {
  const y = window.scrollY + 140;
  sections.forEach((sec, i) => {
    if (!sec) return;
    const top = sec.offsetTop;
    const bottom = top + sec.offsetHeight;
    navLinks[i].classList.toggle('active', y >= top && y < bottom);
  });
}, { passive: true });

// Candles toggle
let candlesLit = true;
function toggleCandles() {
  candlesLit = !candlesLit;
  document.querySelectorAll('.candle-flame').forEach(f => f.classList.toggle('out', !candlesLit));
  const banner = document.getElementById('surprise-banner');
  if (!candlesLit) {
    banner.textContent = '💨 Make a wish, Khush! Happy Birthday! (Click cake to relight)';
    launchConfetti(48);
  } else {
    banner.textContent = '🕯️ Candles relit — keep shining bright!';
  }
}

// Confetti & surprise
function launchConfetti(count = 65) {
  const symbols = ['🎉', '✨', '💙', '⭐', '🎂', '🚀'];
  const colors = ['#38d9f5', '#ffd166', '#ff6b9d', '#a78bfa', '#34d399'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    if (i % 3 === 0) {
      piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      piece.style.fontSize = (14 + Math.random() * 14) + 'px';
    } else {
      piece.style.width = (7 + Math.random() * 6) + 'px';
      piece.style.height = (11 + Math.random() * 8) + 'px';
      piece.style.borderRadius = '2px';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    }
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.animationDuration = (2.3 + Math.random() * 1.6) + 's';
    piece.style.animationDelay = Math.random() * 0.65 + 's';
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4200);
  }
}

function triggerCelebrate() {
  document.getElementById('surprise-banner').textContent =
    '🎉 Happy Birthday, Khush Gupta! May your code always compile on the first try!';
  launchConfetti(75);
}

// Lightbox & local photo replacement
function openLightbox(index) {
  activeMemoryIndex = index;
  const img = document.getElementById(`img-${index}`);
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox-caption').textContent = fallbackPolaroids[index].caption;
  document.getElementById('lightbox-modal').classList.add('open');
}

function replaceMemoryPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    const dataUrl = e.target.result;
    document.getElementById(`img-${activeMemoryIndex}`).src = dataUrl;
    document.getElementById('lightbox-img').src = dataUrl;
    try {
      localStorage.setItem(`khush_photo_${activeMemoryIndex}`, dataUrl);
    } catch (_) {
      // Ignore quota limits for very large photos
    }
  };
  reader.readAsDataURL(file);
}

// Dev terminal gift modal
function openDevModal() {
  const lines = [
    '$ git checkout -b birthday/dec-14',
    '$ node celebrate.js --name="Khush Gupta" --year="CS Year 2"',
    '',
    '      🕯️  🕯️  🕯️  🕯️',
    '   ┌───────────────────┐',
    '   │   HAPPY BIRTHDAY  │',
    '   │    KHUSH.DEV!     │',
    '   └───────────────────┘',
    '',
    '✔ Status: 200 OK — Level Unlocked!',
    '✔ Superpower: Building awesome web things',
    '✔ Wish: Endless curiosity, clean code & big wins ahead!'
  ].join('\n');
  document.getElementById('terminal-output').textContent = lines;
  document.getElementById('dev-modal').classList.add('open');
}

function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function closeModalOnBackdrop(event, id) {
  if (event.target.id === id) closeModal(id);
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeModal('lightbox-modal');
    closeModal('dev-modal');
  }
});