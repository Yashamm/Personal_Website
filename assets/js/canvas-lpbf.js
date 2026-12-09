/**
 * Lightweight HTML5 Canvas LPBF (Laser Powder Bed Fusion) Scan Simulation
 * -----------------------------------------------------------------------
 * Simulates a precision laser scanning hatch vectors across a metallic
 * powder bed with thermal-amber cooling meltpool trails, subtle spatter
 * sparks, and smooth mouse-reactive thermal inspection glow.
 */
(function initLPBFCanvas() {
  const canvas = document.getElementById('lpbf-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { alpha: true });
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let particles = [];
  let trail = [];
  let sparks = [];
  let isVisible = true;
  let rafId = null;

  // Scan head state (bidirectional hatch scanning)
  const scan = {
    x: 120,
    y: 140,
    vx: 2.35,
    dir: 1,
    rowSpacing: 46,
    marginX: 80,
    minY: 96,
    maxY: 520,
    layer: 142
  };

  // Pointer interaction state
  const pointer = {
    active: false,
    x: 0,
    y: 0,
    smoothX: 0,
    smoothY: 0
  };

  const hudLayerEl = document.getElementById('hud-layer');
  const hudCoordsEl = document.getElementById('hud-coords');

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    width = Math.max(rect.width, 320);
    height = Math.max(rect.height, 480);
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    scan.marginX = Math.max(40, width * 0.08);
    scan.minY = 92;
    scan.maxY = Math.max(300, height - 120);
    if (scan.x < scan.marginX || scan.x > width - scan.marginX) {
      scan.x = scan.marginX;
    }
    if (scan.y < scan.minY || scan.y > scan.maxY) {
      scan.y = scan.minY;
    }

    buildPowderBed();
  }

  function buildPowderBed() {
    particles = [];
    const density = Math.min(260, Math.floor((width * height) / 4800));
    for (let i = 0; i < density; i++) {
      const bx = Math.random() * width;
      const by = Math.random() * height;
      particles.push({
        bx,
        by,
        x: bx,
        y: by,
        r: 0.7 + Math.random() * 1.45,
        alpha: 0.12 + Math.random() * 0.25,
        heat: 0
      });
    }
  }

  function spawnSpark(x, y) {
    if (sparks.length > 26) return;
    const angle = -Math.PI * 0.5 + (Math.random() - 0.5) * 2.2;
    const speed = 0.6 + Math.random() * 1.8;
    sparks.push({
      x,
      y,
      vx: Math.cos(angle) * speed - scan.dir * 0.5,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: 0.025 + Math.random() * 0.03,
      size: 0.9 + Math.random() * 1.2
    });
  }

  function drawStaticPowder() {
    ctx.clearRect(0, 0, width, height);
    // Subtle precision hatch grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.045)';
    ctx.lineWidth = 1;
    const step = 52;
    ctx.beginPath();
    for (let x = 0; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(p.bx, p.by, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  let frameCount = 0;

  function tick() {
    if (!isVisible) {
      rafId = null;
      return;
    }

    frameCount++;
    ctx.clearRect(0, 0, width, height);

    // 1. Subtle powder bed build-plate reference grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.04)';
    ctx.lineWidth = 1;
    const grid = 56;
    ctx.beginPath();
    for (let x = 0; x < width; x += grid) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += grid) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // 2. Smooth pointer interpolation
    if (pointer.active) {
      pointer.smoothX += (pointer.x - pointer.smoothX) * 0.14;
      pointer.smoothY += (pointer.y - pointer.smoothY) * 0.14;
    }

    // 3. Advance LPBF bidirectional scan head
    scan.x += scan.vx * scan.dir;
    if (scan.x >= width - scan.marginX) {
      scan.x = width - scan.marginX;
      scan.dir = -1;
      scan.y += scan.rowSpacing;
    } else if (scan.x <= scan.marginX) {
      scan.x = scan.marginX;
      scan.dir = 1;
      scan.y += scan.rowSpacing;
    }

    if (scan.y > scan.maxY) {
      scan.y = scan.minY;
      scan.layer++;
      if (hudLayerEl) hudLayerEl.textContent = `LAYER ${String(scan.layer).padStart(4, '0')}`;
    }

    if (frameCount % 8 === 0 && hudCoordsEl) {
      const mmX = ((scan.x / width) * 250).toFixed(1);
      const mmY = ((scan.y / height) * 250).toFixed(1);
      hudCoordsEl.textContent = `X:${mmX} Y:${mmY} mm`;
    }

    // Record melt-pool thermal trail
    trail.push({ x: scan.x, y: scan.y, life: 1 });
    if (trail.length > 95) trail.shift();

    if (Math.random() < 0.24) {
      spawnSpark(scan.x, scan.y);
    }

    // 4. Draw metallic powder particles + thermal excitation
    const activeHeatX = pointer.active ? pointer.smoothX : scan.x;
    const activeHeatY = pointer.active ? pointer.smoothY : scan.y;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      // Distance from automated scan head
      const dxS = p.bx - scan.x;
      const dyS = p.by - scan.y;
      const distS2 = dxS * dxS + dyS * dyS;
      if (distS2 < 5600) {
        p.heat = Math.min(1, p.heat + (1 - Math.sqrt(distS2) / 75) * 0.22);
      }

      // Subtle mouse-reactive repulsion & cyan illumination
      let drawX = p.bx;
      let drawY = p.by;
      let pointerBoost = 0;
      if (pointer.active) {
        const dxM = p.bx - activeHeatX;
        const dyM = p.by - activeHeatY;
        const distM2 = dxM * dxM + dyM * dyM;
        if (distM2 < 14400) {
          const distM = Math.sqrt(distM2) || 1;
          const force = (1 - distM / 120) * 6;
          drawX += (dxM / distM) * force;
          drawY += (dyM / distM) * force;
          pointerBoost = (1 - distM / 120) * 0.55;
        }
      }

      p.heat *= 0.965;

      if (p.heat > 0.08) {
        ctx.fillStyle = `rgba(245, 158, 11, ${Math.min(0.85, p.alpha + p.heat * 0.7)})`;
      } else if (pointerBoost > 0.05) {
        ctx.fillStyle = `rgba(56, 189, 248, ${Math.min(0.75, p.alpha + pointerBoost)})`;
      } else {
        ctx.fillStyle = `rgba(148, 163, 184, ${p.alpha})`;
      }

      ctx.beginPath();
      ctx.arc(drawX, drawY, p.r + p.heat * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    // 5. Draw cooling solidified melt-pool trail (thermal amber -> cyan-slate)
    for (let i = 1; i < trail.length; i++) {
      const prev = trail[i - 1];
      const curr = trail[i];
      curr.life *= 0.982;

      // Avoid drawing diagonal jump line between scan rows
      if (Math.abs(curr.y - prev.y) > 8) continue;

      const t = i / trail.length;
      const alpha = Math.max(0, curr.life * t * 0.72);
      ctx.strokeStyle = t > 0.72
        ? `rgba(245, 158, 11, ${alpha})`
        : `rgba(56, 189, 248, ${alpha * 0.55})`;
      ctx.lineWidth = 1.2 + t * 2.2;
      ctx.beginPath();
      ctx.moveTo(prev.x, prev.y);
      ctx.lineTo(curr.x, curr.y);
      ctx.stroke();
    }

    // 6. Subtle laser beam projection from top optical galvo scanner to focal spot
    const galvoX = width * 0.5;
    const galvoY = -30;
    const beamGrad = ctx.createLinearGradient(galvoX, galvoY, scan.x, scan.y);
    beamGrad.addColorStop(0, 'rgba(56, 189, 248, 0.0)');
    beamGrad.addColorStop(0.65, 'rgba(56, 189, 248, 0.08)');
    beamGrad.addColorStop(1, 'rgba(56, 189, 248, 0.42)');
    ctx.strokeStyle = beamGrad;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(galvoX, galvoY);
    ctx.lineTo(scan.x, scan.y);
    ctx.stroke();

    // 7. Melt-pool glow halo at laser focal spot
    const halo = ctx.createRadialGradient(scan.x, scan.y, 1, scan.x, scan.y, 32);
    halo.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    halo.addColorStop(0.22, 'rgba(56, 189, 248, 0.75)');
    halo.addColorStop(0.55, 'rgba(245, 158, 11, 0.28)');
    halo.addColorStop(1, 'rgba(245, 158, 11, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(scan.x, scan.y, 32, 0, Math.PI * 2);
    ctx.fill();

    // 8. Interactive mouse optical reticle / secondary laser glow
    if (pointer.active) {
      const mHalo = ctx.createRadialGradient(
        pointer.smoothX, pointer.smoothY, 2,
        pointer.smoothX, pointer.smoothY, 88
      );
      mHalo.addColorStop(0, 'rgba(56, 189, 248, 0.2)');
      mHalo.addColorStop(0.5, 'rgba(56, 189, 248, 0.06)');
      mHalo.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = mHalo;
      ctx.beginPath();
      ctx.arc(pointer.smoothX, pointer.smoothY, 88, 0, Math.PI * 2);
      ctx.fill();
    }

    // 9. Micro spatter sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.03;
      s.life -= s.decay;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.fillStyle = `rgba(253, 224, 71, ${s.life * 0.85})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
    }

    rafId = window.requestAnimationFrame(tick);
  }

  // Event listeners
  window.addEventListener('resize', resize, { passive: true });

  const heroEl = canvas.parentElement;
  heroEl.addEventListener('pointermove', (e) => {
    const rect = heroEl.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    if (!pointer.active) {
      pointer.smoothX = pointer.x;
      pointer.smoothY = pointer.y;
    }
    pointer.active = true;
  }, { passive: true });

  heroEl.addEventListener('pointerleave', () => {
    pointer.active = false;
  }, { passive: true });

  // Pause animation when hero is scrolled out of view for battery/FPS efficiency
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver((entries) => {
      isVisible = entries[0].isIntersecting;
      if (isVisible && !prefersReduced && !rafId) {
        rafId = window.requestAnimationFrame(tick);
      }
    }, { threshold: 0.05 });
    obs.observe(heroEl);
  }

  resize();
  if (prefersReduced) {
    drawStaticPowder();
  } else {
    rafId = window.requestAnimationFrame(tick);
  }
})();
