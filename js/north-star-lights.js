document.querySelectorAll('.north-star-hero').forEach(section => {
    const lights = document.createElement('div');
    lights.className = 'north-star-lights';
    lights.setAttribute('aria-hidden', 'true');

    for (let i = 0; i < 96; i++) {
        const star = document.createElement('span');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.setProperty('--size', 1 + Math.random() * 2.2 + 'px');
        star.style.setProperty('--duration', 7 + Math.random() * 10 + 's');
        star.style.setProperty('--delay', -Math.random() * 30 + 's');
        star.style.setProperty('--drift', Math.random() * 70 - 35 + 'px');
        lights.append(star);
    }

    section.prepend(lights);
});
