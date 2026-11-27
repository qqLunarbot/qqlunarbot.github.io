(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const layer = document.createElement('div');
  layer.className = 'lunar-effects';
  layer.setAttribute('aria-hidden', 'true');
  document.body.append(layer);

  const passive = { passive: true };
  let lastTrail = { x: -Infinity, y: -Infinity, time: -Infinity };

  function emit(x, y, ripple) {
    if (reducedMotion.matches || layer.childElementCount >= 24) return;

    const particle = document.createElement('span');
    particle.className = ripple ? 'lunar-effect lunar-effect-ripple' : 'lunar-effect';
    particle.style.left = x + 'px';
    particle.style.top = y + 'px';
    layer.append(particle);

    const frames = ripple
      ? [
          { transform: 'translate(-50%, -50%) scale(.35)', opacity: .9 },
          { transform: 'translate(-50%, -50%) scale(2.2)', opacity: 0 },
        ]
      : [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: .75 },
          { transform: 'translate(-50%, -14px) rotate(36deg) scale(.3)', opacity: 0 },
        ];
    const animation = particle.animate(frames, {
      duration: ripple ? 460 : 340,
      easing: 'ease-out',
    });
    animation.onfinish = () => particle.remove();
  }

  function trail(x, y) {
    if (reducedMotion.matches) return;
    const time = performance.now();
    if (time - lastTrail.time < 38 || Math.hypot(x - lastTrail.x, y - lastTrail.y) < 12) return;
    lastTrail = { x, y, time };
    emit(x, y, false);
  }

  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'touch') trail(event.clientX, event.clientY);
  }, passive);
  document.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'touch' && event.button === 0) {
      emit(event.clientX, event.clientY, true);
    }
  }, passive);
  document.addEventListener('touchstart', event => {
    const touch = event.changedTouches[0];
    if (touch && event.touches.length === 1) emit(touch.clientX, touch.clientY, true);
  }, passive);
  document.addEventListener('touchmove', event => {
    const touch = event.touches[0];
    if (touch && event.touches.length === 1) trail(touch.clientX, touch.clientY);
  }, passive);
})();
