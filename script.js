/* Constellation background — animated connecting nodes */
(function () {
    const canvas = document.getElementById('constellation');
    const ctx = canvas.getContext('2d');
    const panel = canvas.parentElement;
    let w, h, nodes = [];
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function resize() {
        w = canvas.width = panel.clientWidth;
        h = canvas.height = panel.clientHeight;
    }

    function makeNodes() {
        const count = Math.max(14, Math.floor((w * h) / 24000));
        nodes = Array.from({ length: count }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.12,
            vy: (Math.random() - 0.5) * 0.12,
            r: Math.random() * 1.6 + 1.2,
            pulse: Math.random() * Math.PI * 2
        }));
    }

    function draw() {
        ctx.clearRect(0, 0, w, h);
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                const a = nodes[i], b = nodes[j];
                const dx = a.x - b.x, dy = a.y - b.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                const maxDist = 150;
                if (dist < maxDist) {
                    const alpha = (1 - dist / maxDist) * 0.16;
                    ctx.strokeStyle = `rgba(242, 166, 90, ${alpha})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }
        for (const n of nodes) {
            const glow = 0.55 + Math.sin(n.pulse) * 0.25;
            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(242, 166, 90, ${glow})`;
            ctx.fill();
        }
    }

    function step() {
        for (const n of nodes) {
            n.x += n.vx; n.y += n.vy;
            n.pulse += 0.02;
            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        draw();
        if (!prefersReduced) requestAnimationFrame(step);
    }

    resize();
    makeNodes();
    draw();
    if (!prefersReduced) requestAnimationFrame(step);

    window.addEventListener('resize', () => {
        resize();
        makeNodes();
        draw();
    });
})();

/* Password visibility toggle */
const pwInput = document.getElementById('password');
const toggleBtn = document.getElementById('togglePw');
toggleBtn.addEventListener('click', () => {
    const isPw = pwInput.type === 'password';
    pwInput.type = isPw ? 'text' : 'password';
    toggleBtn.textContent = isPw ? 'HIDE' : 'SHOW';
});

/* Form validation + fake submit */
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const emailField = document.getElementById('emailField');
const passwordField = document.getElementById('passwordField');
const loginBtn = document.getElementById('loginBtn');
const toast = document.getElementById('toast');

function isValidEmail(v) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    if (!isValidEmail(emailInput.value.trim())) {
        emailField.classList.add('has-error');
        valid = false;
    } else {
        emailField.classList.remove('has-error');
    }

    if (pwInput.value.length < 6) {
        passwordField.classList.add('has-error');
        valid = false;
    } else {
        passwordField.classList.remove('has-error');
    }

    if (!valid) return;

    // Simulated submit — replace with a real fetch() to your /auth/login endpoint
    loginBtn.classList.add('loading');
    loginBtn.disabled = true;

    setTimeout(() => {
        loginBtn.classList.remove('loading');
        loginBtn.disabled = false;
        showToast('Logged in — redirecting…');
    }, 1100);
});

[emailInput, pwInput].forEach(inp => {
    inp.addEventListener('input', () => {
        inp.closest('.field').classList.remove('has-error');
    });
});

document.getElementById('googleBtn').addEventListener('click', () => {
    showToast('Google sign-in not wired up yet.');
});
document.getElementById('toRegister').addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Register page not built yet.');
});